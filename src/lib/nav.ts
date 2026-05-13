import type { CollectionEntry } from "astro:content";
import { TIMELINE_EVENTS } from "../data/timeline";
import { withBase } from "./paths";

type HistoryEntry = CollectionEntry<"history">;

/** Ein Schritt der Startseiten-Chronologie (7 Stationen), mit optionalem Hash auf derselben Artikelseite. */
export type ChronoNavNeighbor = {
  entry: HistoryEntry;
  /** Vollständiger Link inkl. `#anker` falls die Station einen Abschnitt meint */
  href: string;
  year: string;
  stationTitle: string;
};

function parseTimelineHref(href: string): { slug: string; hash: string } {
  const pathEnd = href.indexOf("#");
  if (pathEnd === -1) {
    return { slug: href.replace(/^\/geschichte\//, ""), hash: "" };
  }
  return {
    slug: href.slice(0, pathEnd).replace(/^\/geschichte\//, ""),
    hash: href.slice(pathEnd + 1),
  };
}

function neighborAtStationIndex(all: HistoryEntry[], stationIndex: number): ChronoNavNeighbor | undefined {
  if (stationIndex < 0 || stationIndex >= TIMELINE_EVENTS.length) return undefined;
  const ev = TIMELINE_EVENTS[stationIndex];
  if (!ev) return undefined;
  const { slug, hash } = parseTimelineHref(ev.href);
  const entry = all.find((e) => e.id === slug);
  if (!entry) return undefined;
  const href = withBase(hash ? `/geschichte/${slug}#${hash}` : `/geschichte/${slug}`);
  return { entry, href, year: ev.year, stationTitle: ev.title };
}

/**
 * Vorherige/nächste Station — exakt die 7 Einträge von `TIMELINE_EVENTS` (Startseite).
 * Bei zwei Stationen auf derselben Artikelseite steuert der URL-Hash (`#…`), welche Station gemeint ist.
 */
export function neighborsChrono(
  all: HistoryEntry[],
  current: HistoryEntry,
  urlHash = "",
): { prev?: ChronoNavNeighbor; next?: ChronoNavNeighbor } {
  const normalizedHash = urlHash.replace(/^#/, "");

  const matchIndices: number[] = [];
  for (let i = 0; i < TIMELINE_EVENTS.length; i++) {
    const { slug } = parseTimelineHref(TIMELINE_EVENTS[i].href);
    if (slug === current.id) matchIndices.push(i);
  }
  if (matchIndices.length === 0) return {};

  let stationIdx: number;
  if (matchIndices.length === 1) {
    stationIdx = matchIndices[0]!;
  } else {
    const byHash = matchIndices.find((i) => parseTimelineHref(TIMELINE_EVENTS[i].href).hash === normalizedHash);
    stationIdx = byHash !== undefined ? byHash : matchIndices[0]!;
  }

  return {
    prev: neighborAtStationIndex(all, stationIdx - 1),
    next: neighborAtStationIndex(all, stationIdx + 1),
  };
}

export function sortHistoryEntries(entries: HistoryEntry[]): HistoryEntry[] {
  return [...entries].sort((a, b) => {
    const oa = a.data.order ?? 999;
    const ob = b.data.order ?? 999;
    if (oa !== ob) return oa - ob;
    return a.data.title.localeCompare(b.data.title, "de");
  });
}

export function neighborsInEra(all: HistoryEntry[], current: HistoryEntry) {
  const same = sortHistoryEntries(all.filter((e) => e.data.era === current.data.era));
  const idx = same.findIndex((e) => e.id === current.id);
  if (idx === -1) return { prev: undefined as HistoryEntry | undefined, next: undefined as HistoryEntry | undefined };
  return {
    prev: idx > 0 ? same[idx - 1] : undefined,
    next: idx < same.length - 1 ? same[idx + 1] : undefined,
  };
}

export function relatedEntries(all: HistoryEntry[], current: HistoryEntry): HistoryEntry[] {
  const manual = current.data.relatedSlugs?.length
    ? all.filter((e) => current.data.relatedSlugs?.includes(e.id))
    : [];

  const tags = new Set(current.data.tags);
  const byTags =
    tags.size === 0
      ? []
      : all.filter(
          (e) =>
            e.id !== current.id &&
            e.data.tags.some((t) => tags.has(t)),
        );

  const merged = [...manual, ...byTags];
  const seen = new Set<string>();
  const out: HistoryEntry[] = [];
  for (const e of merged) {
    if (!seen.has(e.id)) {
      seen.add(e.id);
      out.push(e);
    }
    if (out.length >= 4) break;
  }
  return out;
}

/** `true`, wenn diese Artikelseite mehrere Chronologie-Stationen belegt (Hash steuert die aktive Station). */
export function chronoUsesHashForSlug(slug: string): boolean {
  let n = 0;
  for (const ev of TIMELINE_EVENTS) {
    if (parseTimelineHref(ev.href).slug === slug) n++;
  }
  return n > 1;
}
