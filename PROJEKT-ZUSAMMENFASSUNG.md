# Projektübersicht: SG Trier 1877 — Vereinsgeschichte

Ausführliche Zusammenfassung, **worum es in diesem Repository geht** und **wie die Website schrittweise aufgebaut und weiterentwickelt wurde**. Stand der Beschreibung: ergänzend zur kurzen `README.md`.

---

## 1. Worum es sich handelt

### 1.1 Inhaltlicher Zweck

Dieses Projekt ist eine **statische, quellenbasierte Vereinsgeschichte** für den Schachverein **SG Trier 1877**. Sie dokumentiert die **Schachgeschichte Triers** und des Vereins (Gründung, Epochen, Personen, Fusionen, Parallelvereine, Forschungsdesiderata) in **lesbaren Artikeln** mit:

- **Fußnoten** zu einem zentralen Literatur- und Quellenverzeichnis (`src/data/references.json`, Seite `/quellen`),
- **logischer Navigation** (Epochen, chronologischer Lesepfad zwischen Artikeln, kuratierte Querverweise),
- optional **aktuelle Meldungen** mit eigenem Text und Bildern (`src/content/aktuell/`), ergänzend zur Vereinswebsite.

Die Darstellung ist bewusst **archiv- und forscherfreundlich** (Präzision, Verweise, offene Fragen) und **nicht** als kurzes Marketing-Manifest gedacht.

### 1.2 Technischer Zweck

Es handelt sich um eine **vollständig statisch erzeugbare Website** (kein serverseitiges CMS im Pflichtbetrieb):

- **Astro 5** mit **MDX** für Geschichtsartikel und Aktuelles-Beiträge,
- **Tailwind CSS 4** für Layout und Typografie,
- **Content Collections** (`astro:content`) für validiertes Frontmatter,
- **Pagefind** für die Volltextsuche nach dem Build.

Redaktion erfolgt **direkt im Repository** (MDX/JSON/Bilder); ein späteres Browser-CMS (z. B. Keystatic) wurde im README nur als Option erwähnt, nicht als Voraussetzung.

---

## 2. Repository-Struktur (kurz)


| Bereich           | Pfad / Dateien                        | Rolle                                        |
| ----------------- | ------------------------------------- | -------------------------------------------- |
| Geschichtsartikel | `src/content/history/*.mdx`           | Hauptinhalt „Vereinsgeschichte“              |
| Aktuelles         | `src/content/aktuell/*.mdx`           | Meldungen mit Text, optional Hero-Bild       |
| Schema            | `src/content.config.ts`               | Collections `history`, `aktuell`             |
| Literatur         | `src/data/references.json`            | Fußnoten [1], [2], … mit Kurz- und Vollzitat |
| Chronologie-Daten | `src/data/timeline.ts`                | Ereignisse für die Traditionslinie           |
| Querverweise      | `src/data/cross-links.ts`             | Kuratierte „Siehe auch“-Links                |
| Lesepfad          | `src/lib/nav.ts`, `src/data/timeline.ts` | Chronologie: „vorherige/nächste Station“ nur Hauptlinie |
| Epochen           | `src/lib/eras.ts`                     | Labels und Routen `/geschichte/epoche/…`     |
| Globale Styles    | `src/styles/global.css`               | Farben, `.prose-history`, `.link-accent`, …  |
| Layout            | `src/layouts/BaseLayout.astro`        | Kopf/Fuß, Schriftarten, Hintergrund          |


**Wichtige Routen:**

- `/` — Startseite (Chronologie, Epochen-Kacheln, Zuletzt ergänzt, …)
- `/geschichte`, `/geschichte/[slug]`, `/geschichte/epoche/[era]`
- `/traditionsgraph` — interaktiver Fusionsgraph (SVG)
- `/aktuelles`, `/aktuelles/[slug]`
- `/quellen` — Literaturverzeichnis

---

## 3. Funktionen und Konzepte (im Überblick)

### 3.1 Traditionslinie und Traditionsgraph

- **Traditionslinie in sieben Stationen:** Darstellung als ausklappbare Sektion (`ChronologyTimeline.astro`), Daten aus `timeline.ts`; kann **standardmäßig aufgeklappt** sein (`<details open>`).
- **Traditionsgraph:** SVG mit **anklickbaren Knoten** (Links zu passenden Geschichtsartikeln), ergänzende Erläuterung im Fließtext; eigene Seite `/traditionsgraph`, nicht mehr zwingend auf der Startseite.

### 3.2 Navigation innerhalb der Geschichte

- **Chronologie-Navigation:** „Vorherige Station / Nächste Station“ oben und unten (`ChronoArticleNav.astro`), ausschließlich die **gleiche Hauptlinie** wie die Startseiten-Chronologie (`timeline.ts`); keine weiteren Artikel im Lesepfad.
- **„Siehe auch“:** `CrossLinksSection.astro` liest `cross-links.ts`; verwandte Artikel per Tags schließen dort aus, was schon als Kurzlink genannt wird.

### 3.3 Aktuelles

- Eigener Menüpunkt **„Aktuelles“**.
- Beiträge als **MDX** mit Frontmatter (u. a. `title`, `date`, `sortDate`, `year`, `summary`, `heroImage`, optional `originalUrl`).
- **Volltext und Bilder** auf der Site; Verweis auf eine Originalmeldung auf der Vereinswebsite möglich.
- Bilder unter `public/images/aktuell/` ablegen.

### 3.4 Zitierweise „Geschichte Schach Mittelrhein“

Die zentrale Vereinschronik **Thomas Bohn: Geschichte des SV 03/25 Koblenz e.V. und des Schachspiels am Mittelrhein (1800–2025)** (Chronik-PDF, Stand November 2025) wird im Fließtext durchgängig kurz als

***Geschichte Schach Mittelrhein* (1800–2025)**

mit Fußnote **[8]** geführt. Der frühere Umgangsname „Koblenz-Buch“ wurde **bewusst entfernt**; der vollständige Titel steht in `references.json` und auf `/quellen`.

### 3.5 Design und Lesbarkeit

- Erhöhte **Sichtbarkeit von Links** (u. a. `.link-accent`, `.link-subtle`), **warme Farbpalette**, sanfte Verläufe.
- **Aktuelles-Übersicht:** Kartenlayout mit Bild + Text; technisch u. a. `min-w-0` / `flex-1`, damit Überschriften nicht unter dem Bild verschwinden.
- **Graph:** Layout-Anpassungen (mehr Höhe, mehrzeilige Fußnoten-Labels), um **Überschneidungen** im SVG zu vermeiden.

---

## 4. Wie vorgegangen wurde (Entwicklungsablauf)

Der Aufbau erfolgte **iterativ** — typischer Ablauf bei diesem Projekt:

1. **Grundgerüst:** Astro + Tailwind + MDX, Content Collection `history`, Basislayouts, Routen für Epochen und Einzelartikel.
2. **Inhalt:** Artikel als MDX, Literatur in `references.json`, Fußnotenkomponente `Cite.astro`.
3. **Nutzerorientierte Anpassungen:** Startseite (Chronologie im Mittelpunkt, „Zuletzt ergänzt“ nach unten), **klappbare Traditionslinie**, **breiterer Block** für die Stationen.
4. **Navigation:** Chronologischer Vor/Zurück-Pfad; **Cross-Links** (inkl. thematischer Verknüpfungen, z. B. zu Personen/Otto Josef Hunger).
5. **Traditionsgraph:** von der Startseite auf **eigene Seite** mit Menüpunkt; Graph **verlinkt** und **inhaltlich erweitert**; Überlappungen in der SVG später bereinigt.
6. **Aktuelles:** von reinen Links zu **MDX-Artikeln** mit Bildern; Bilder teils von der Vereinswebsite bezogen und unter `public/images/aktuell/` abgelegt; Listenlayout für Karten nach Nutzerfeedback korrigiert.
7. **Zitation:** einheitliche Kurzform für die Koblenz-Chronik; anschließend **Entfernung** des Spitznamens „Koblenz-Buch“ aus Fließtext und Literaturkurztext.
8. **Qualitätssicherung:** wiederholte `**npm run build`** inkl. Pagefind-Index; Anpassungen an `global.css`, Header, Komponenten.

Das entspricht dem Muster: **Anforderung → Umsetzung im Code → Build prüfen → bei Bedarf Nachziehen** (Texte, Zitate, Layout).

---

## 5. Typische Arbeitsabläufe für Bearbeiter

- **Neuer Geschichtsartikel:** MDX in `src/content/history/`, Frontmatter gemäß `content.config.ts`, bei Bedarf Eintrag in `cross-links.ts`.
- **Neue Quelle:** ID in `references.json`; im Text `<Cite n={…} />` (mit `import Cite …` in MDX).
- **Neue Aktuelles-Meldung:** MDX in `src/content/aktuell/`, Bilder nach `public/images/aktuell/`.
- **Suche testen:** `npm run build && npm run preview` (Index liegt unter `dist/pagefind`).

---

## 6. Bekannte bewusste Entscheidungen

- **Kein Pflicht-CMS:** einfache Git-basierte Redaktion; README erwähnt optionales Keystatic später.
- **Graph ist schematisch:** Fußnote im Graph verweist darauf, dass Detail und Quellen in den Artikeln liegen.
- **Externe Original-URLs** bei Aktuelles bleiben optional (Nachvollziehbarkeit zur Vereinswebsite).

---

## 7. Datei dieser Zusammenfassung

Diese Datei `**PROJEKT-ZUSAMMENFASSUNG.md`** liegt im **Projektroot** und dient als **ausführliche Einsteigs- und Kontextdokumentation**. Die `**README.md`** bleibt die kompakte Anleitung zu Befehlen und Minimal-Workflow.

Bei Abweichungen zwischen diesem Dokument und dem aktuellen Code gilt der **Code und die `README.md`** als maßgeblich; diese Zusammenfassung bei größeren Umbauten aktualisieren.