# SG Trier 1877 — Vereinsgeschichte

Statische Website (Astro 5) mit MDX-Artikeln, Literaturverzeichnis und Pagefind-Suche. Inhalte liegen unter `src/content/history/` als `.mdx`-Dateien mit Frontmatter.

## Befehle

```bash
npm install
npm run dev          # Entwicklung — http://localhost:4321
npm run build        # Produktion + Pagefind-Index in dist/pagefind
npm run preview      # Vorschau des Builds (Suche testen)
```

**Suche:** Der Pagefind-Index wird erst nach `npm run build` erzeugt. Im Dev-Server ist die Suche ohne Index eingeschränkt; zum Testen `npm run build && npm run preview`.

## Inhalt erweitern

1. Neue Datei `src/content/history/mein-artikel.mdx` anlegen.
2. Frontmatter: `title`, `era` (siehe `src/lib/eras.ts`), `summary`, `updated`, optional `tags`, `relatedSlugs`, `order`.
3. Fußnoten im Text mit der Komponente `<Cite n={8} />` (Import oben in der MDX-Datei: `import Cite from "../../components/Cite.astro"`).
4. Neue Literaturkürzel in `src/data/references.json` ergänzen.

## Keystatic / CMS

Für browserbasierte Bearbeitung war **Keystatic** vorgesehen; das Paket ist als Dependency installiert, die Integration ist hier noch nicht verdrahtet (kompatibel mit Astro 5 bei Bedarf nachziehen). Bis dahin: MDX direkt im Editor oder über Pull Requests pflegen.

## Rechtliches

Transkription und Faksimile-Hinweise im Anhang an die dort genannten Quellen halten; Impressum/Datenschutz für einen öffentlichen Auftritt separat ergänzen.
