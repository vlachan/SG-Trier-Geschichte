# Festgehaltene Empfehlung (Astro schlank)

**Stand:** Projektrichtlinie — abgestimmt mit der **notierten Recherche** ([`notiz-recherche-perplexity-astro-archiv.md`](notiz-recherche-perplexity-astro-archiv.md)). **Technisch umgesetzt:** kein Keystatic, kein React, kein Node-Adapter; statischer Astro-Build + Pagefind.

## Abweichungen / Präzisierungen (dieses Repo)

| Recherche-Formulierung | So ist es hier |
|------------------------|----------------|
| `.md` pro Artikel | **`*.mdx`** — Obermenge von Markdown (Fußnoten `<Cite n={…} />`, Remark). Inhalt bleibt **Klartext** im Git; neue Artikel können bei Bedarf später auf reines `.md` umgestellt werden (Loader/Schema anpassen). |
| Ordner `chronik/` | **`src/content/history/`** — gleiche Rolle (Chronik-Artikel). |
| Umgebungsvariable `BASE_URL` | Astro heißt die Option im Code **`base`**; wir lesen **`SITE_BASE`** (+ **`SITE`**) aus der Umgebung in `astro.config.mjs`. |
| `node 20` in `.nvmrc` | **`22.12.0`** — entspricht `package.json` → `"engines": { "node": ">=22.12.0" }` (LTS-Strang; anpassen nur bei bewusstem Engine-Upgrade). |

## Kern

- **Inhalt:** Markdown/MDX mit Frontmatter — das Repo **ist** das Archiv (Klontext = alles).
- **Build:** Astro erzeugt **reines HTML/CSS/JS** — **FTP reicht**, kein PHP, kein laufender App-Server für die öffentliche Site.
- **Suche:** Pagefind nach `npm run build` — im Script `pagefind --site dist`; auf dem Server den Ordner **`pagefind/`** neben die statischen HTML-Dateien legen (siehe README).
- **Versionierung:** Git + Remote (GitHub/Codeberg o. ä.) — Backup und Historie, kein Wiki-Zwang.
- **Redaktion:** Artikel **direkt** in `src/content/history/*.mdx` bearbeiten (oder PR) — weniger Magie, bessere Nachvollziehbarkeit für Nachfolger.

## Minimaler Stack (wie Recherche)

| Baustein | Zweck | Verzichtbar? |
|----------|--------|----------------|
| Astro (statischer Build) | HTML aus Markdown/MDX | Nein |
| Markdown/MDX | Chronik-Inhalte | Nein |
| Pagefind | Volltextsuche ohne Backend | Optional, hier **eingebaut** |
| Git + Remote-Repo | Versionierung, Backup | Sehr empfehlenswert |
| Keystatic / Node-Adapter | Browser-CMS | **Weggelassen** |

## Bewusst weggelassen

| Teil | Grund |
|------|--------|
| **Keystatic** | Auf reinem FTP nicht nutzbar; erhöht Bundle und Wartung. |
| **@astrojs/node** | Nur für SSR/CMS-Routen nötig; reiner Static-Export braucht **keinen** Adapter. |
| **React** | Nur für Keystatic-UI; entfällt mit Keystatic. |

## Nachfolge / Übergabe

1. **`README.md`** — Befehle, neue Artikel, Deploy, `SITE_BASE`/`SITE`.
2. **`.nvmrc`** — Node-Version für reproduzierbare Builds (`nvm use` / fnm / Volta).
3. **`package-lock.json`** — im Repo behalten, damit `npm ci` dieselben Versionen zieht.

## URL / Unterverzeichnis (korrekte Variablennamen)

Öffentlicher Pfad wird beim **Build** festgelegt. Beispiele:

```bash
# Domainwurzel (Beispiel)
SITE=https://example.de SITE_BASE=/ npm run build

# Unterverzeichnis (Beispiel)
SITE=https://example.de SITE_BASE=/chronik/ npm run build
```

In diesem Projekt gelten Defaults in `astro.config.mjs`, solange die Variablen nicht gesetzt sind.

## Hinweis zu fremden Blog-Zitaten

Die **Notiz** verweist auf Dritt-Blogs als Stütze der Recherche. Für die **technische** Entscheidung sind maßgeblich: Astro-Dokumentation, Pagefind-Dokumentation, und die Projektstruktur in diesem Repository.
