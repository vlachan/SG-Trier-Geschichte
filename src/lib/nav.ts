import type { CollectionEntry } from "astro:content";
import { CHRONO_READ_ORDER } from "./chrono";

type HistoryEntry = CollectionEntry<"history">;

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

/** Vorheriger/nächster Artikel im chronologischen Lesepfad. */
export function neighborsChrono(all: HistoryEntry[], current: HistoryEntry) {
  const byId = new Map(all.map((e) => [e.id, e]));
  const ordered = CHRONO_READ_ORDER.map((id) => byId.get(id)).filter(Boolean) as HistoryEntry[];

  const chronoSet = new Set<string>([...CHRONO_READ_ORDER]);
  const extras = all.filter((e) => !chronoSet.has(e.id));
  const tail = sortHistoryEntries(extras);
  const sequence = [...ordered, ...tail];

  const idx = sequence.findIndex((e) => e.id === current.id);
  if (idx === -1)
    return { prev: undefined as HistoryEntry | undefined, next: undefined as HistoryEntry | undefined };
  return {
    prev: idx > 0 ? sequence[idx - 1] : undefined,
    next: idx < sequence.length - 1 ? sequence[idx + 1] : undefined,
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
