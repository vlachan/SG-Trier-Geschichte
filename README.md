# SG Trier 1877 — Vereinsgeschichte

Statische Website (**Astro 5**) aus **MDX**-Artikeln, Literaturverzeichnis und **Pagefind**-Suche. Inhalte: `src/content/history/*.mdx` + Frontmatter; Quellen: `src/data/references.json`. **Kein** Browser-CMS, **kein** Node-Server für den öffentlichen Auftritt — bewusst schlank für Archiv und Nachfolge. Doku: [`docs/empfehlung-astro-schlank.md`](docs/empfehlung-astro-schlank.md), **notierte Recherche (Originaltext):** [`docs/notiz-recherche-perplexity-astro-archiv.md`](docs/notiz-recherche-perplexity-astro-archiv.md), Kontext: [`docs/archiv-technik-zusammenfassung.md`](docs/archiv-technik-zusammenfassung.md).

## Aufbau der Website und Artikel-Ordnung

### Schichten

| Schicht | Rolle |
|--------|--------|
| **Content Collection `history`** | Geschichtsartikel als **MDX** unter `src/content/history/`. Der **Dateiname** (ohne `.mdx`) ist die **URL-Slug** (`entry.id`). |
| **Frontmatter** | u. a. `era`, `order`, `title`, `summary`, optional `relatedSlugs`, `tags` — siehe `src/content.config.ts`. |
| **Routen** | Artikel: `src/pages/[slug].astro` → öffentlich `…/<slug>/` relativ zu `SITE_BASE`. Artikelliste: `src/pages/geschichte/index.astro` → `…/geschichte/`. Epochenübersichten: `src/pages/epoche/[era].astro` → `…/epoche/<era>/`. Interne Links nutzen `withBase('/geschichte/…')` in `src/lib/paths.ts` (Doppel-Segment `geschichte` wird gekürzt, wenn `SITE_BASE` bereits auf `…/geschichte/` endet). |

**Aktuelles** (`src/content/aktuell/`) und **Literatur / Traditionsgraph** sind eigene Bereiche, nicht Teil der Epochen-Logik.

### 1. Epochen (`era`)

Jeder Artikel gehört genau **einer Epoche** an. Reihenfolge der Epochen in Navigation und Epochen-Seiten: **`ERA_ORDER`** in `src/lib/eras.ts` (Labels in `ERA_LABELS`).

### 2. Reihenfolge innerhalb einer Epoche (`order`)

In Listen und bei der Sortierung innerhalb derselben `era`: **`sortHistoryEntries`** in `src/lib/nav.ts` — zuerst aufsteigend nach **`order`** (fehlend = ans Ende mit 999), bei Gleichstand alphabetisch **`title`** (de).

### 3. Startseiten-Chronologie (`TIMELINE_EVENTS`)

Unabhängig von Epoche/`order` steuert **`src/data/timeline.ts`** eine **kuratierte Kette** (Stationen mit Jahr, Titel, Link auf `/geschichte/<slug>` ggf. mit **`#anker`**). **Vor/Zurück** am Artikel (`ChronoArticleNav`) folgt **nur** dieser Zeitleiste. Stehen zwei Stationen auf derselben Artikel-URL, wählt **`neighborsChrono`** die passende Station über den **URL-Hash**.

**Merksatz:** **Epoche + `order`** = sachlicher Katalog; **Timeline** = erzählerischer Faden für die Startseite.

### 4. Weitere Vernetzung

- **`relatedSlugs`** im Frontmatter + Heuristik → „Verwandte Artikel“ auf der Artikelseite.
- **`src/data/cross-links.ts`** → manuell kuratierte Querverweise mit Kurzbegründung.

### Diagramm: Epochen-Reihenfolge

```mermaid
flowchart LR
  E1[Vorgeschichte]
  E2[Gründung und frühe Jahre]
  E3[Mosella und Triersche SG]
  E4[Vereinslandschaft 1920er–1930er]
  E5[Fusionen bis heute]
  E6[Personen]
  E7[Orte und Exkurse]
  E8[Stammbaum Kontext RLP]
  E9[Nachkrieg 1945–1972]
  E10[Exkurs Marx]
  E11[Forschung]
  E12[Anhang]
  E1 --> E2 --> E3 --> E4 --> E5 --> E6 --> E7 --> E8 --> E9 --> E10 --> E11 --> E12
```

### Diagramm: Schichten (Routen ↔ Inhalt)

```mermaid
flowchart TB
  subgraph pages["Astro-Seiten"]
    H[Start]
    G["Artikelliste /geschichte/"]
    P["Artikel /slug/"]
    Ep["Epoche /epoche/era/"]
  end
  subgraph content["Inhalt und Steuerung"]
    MDX["history: MDX + Frontmatter"]
    TL["timeline.ts"]
    CL["cross-links.ts"]
  end
  MDX --> G
  MDX --> P
  MDX --> Ep
  MDX -->|"era + order"| G
  MDX -->|"era + order"| Ep
  TL -->|"Vor/Zurück, Hash"| P
  MDX -->|"relatedSlugs"| P
  CL --> P
  H --> TL
```

## Für Nachfolger (kurz)

1. **Node:** Version in **`.nvmrc`** (z. B. `nvm use` / [fnm](https://github.com/Schniz/fnm)).
2. **Install & Build:** `npm ci` → `npm run build` (erzeugt alles unter **`dist/`**: HTML, **`_astro/`**, Assets, **`pagefind/`**).
3. **Deploy (FTP):** Den **gesamten Inhalt** von **`dist/`** (alle Dateien und Unterordner) in das Verzeichnis auf dem Server legen, das unter der gebauten **`SITE_BASE`** erreichbar ist — siehe Abschnitt „Deploy auf Webspace“ unten. Pfade im HTML folgen **`SITE`** / **`SITE_BASE`** beim Build.
4. **Neuer Artikel:** Datei unter `src/content/history/` anlegen, Frontmatter wie bestehende Artikel (`slug`, `title`, `era`, `summary`, `updated`, … siehe `src/content.config.ts`).
5. **Neuer öffentlicher URL-Pfad:** Build mit angepassten Umgebungsvariablen **`SITE`** und **`SITE_BASE`** (siehe `astro.config.mjs`), nicht alle Links von Hand ändern.
6. **Git:** Remote-Repo ist Backup; `package-lock.json` bitte **mitcommitten**, damit `npm ci` reproduzierbar bleibt.

## Befehle

```bash
npm install          # oder: npm ci (wenn lockfile passt)
npm run dev          # Entwicklung — http://localhost:4321
npm run build        # Statik + Pagefind-Index (dist/)
npm run preview      # Vorschau inkl. Suche testen
```

**Suche:** Pagefind-Index entsteht beim Build. Im Dev-Modus ist die Suche ohne Index eingeschränkt; testen mit `npm run build && npm run preview`.

## Inhalt erweitern

1. Neue Datei `src/content/history/mein-artikel.mdx` anlegen.
2. Frontmatter siehe `src/content.config.ts` (u. a. `slug`, `title`, `era`, `summary`, `updated`; optional `tags`, `relatedSlugs`, `order`).
3. **Fußnoten:** im Fließtext `<Cite n={8} />` — wird beim Build per Remark in Links nach `/quellen#ref-8` umgewandelt (**kein** `import` nötig).
4. Neue Literaturkürzel in `src/data/references.json` ergänzen (IDs fortlaufend).

## Konfiguration Build / URL

In `astro.config.mjs` werden **`SITE`** und **`SITE_BASE`** aus der Umgebung gelesen (Defaults für den aktuellen Auftritt). Beispiel:

```bash
SITE=https://example.de SITE_BASE=/pfad/zur-site/ npm run build
```

## Deploy auf Webspace (FTP / statischer Speicher)

1. **Lokal mit Produktions-URLs bauen** — `SITE` (kanonische Domain, mit `https://`) und **`SITE_BASE`** (Pfad auf dem Server, **mit** führendem `/` und **mit** abschließendem `/`, z. B. `/ohrmannneu/geschichte/`) müssen **exakt** dem entsprechen, was Besucher später im Browser sehen. Sonst stimmen interne Links, Sitemap/Canonical (falls genutzt) und die **Pagefind**-Pfade nicht.

2. **Hochladen:** Nur den **Inhalt** von **`dist/`** (nicht den Ordner `dist` als zusätzliche Ebene, wenn der Hoster das Webroot schon festlegt). Wichtige Elemente:
   - **`index.html`** und alle Unterordner (`geschichte/`, `epoche/`, Artikel-Ordner, `aktuelles/`, …),
   - **`_astro/`** (gebündeltes CSS/JS — ohne diesen Ordner fehlen Styles),
   - **`pagefind/`** (Suchindex und UI — **immer vollständig** mit hochladen, sonst bricht die Suche),
   - **`images/`**, **`favicon.svg`** und andere statische Assets aus `public/`.

3. **Zielverzeichnis auf dem Server:** Der hochgeladene Baum muss unter der URL **`SITE` + `SITE_BASE`** liegen. Beispiel: Wenn die Seite unter `https://brigitte-ohrmann.de/ohrmannneu/geschichte/` erreichbar sein soll, muss `index.html` dort landen — also typisch per FTP nach `…/ohrmannneu/geschichte/` (Struktur je nach Provider).

4. **Kein Node.js auf dem Server nötig** — reine statische Dateien. PHP/MySQL sind **nicht** erforderlich.

5. **Groß-/Kleinschreibung:** Viele Webspaces laufen unter **Linux**; Pfade sind **case-sensitiv** (`Pagefind` vs. `pagefind` — im Projekt klein `pagefind/`).

6. **Alte Dateien:** Nach größeren Umbauten ggf. veraltete **`_astro/*`-Dateien** auf dem Server entfernen oder kompletten Ordner ersetzen, damit keine kaputten Referenzen aus früheren Builds bleiben.

7. **Vorher testen:** `npm run build && npm run preview` lokal mit denselben `SITE` / `SITE_BASE`-Werten; im Browser Startseite, einen Artikel, **Literatur**, **Suche** und **Traditionsgraph** prüfen.

## Rechtliches

Transkription und Faksimile-Hinweise im Anhang an die dort genannten Quellen halten; Impressum/Datenschutz für einen öffentlichen Auftritt separat ergänzen.
