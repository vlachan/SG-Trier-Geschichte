# Notiz: Recherche-Empfehlung (Archiv, Astro, Markdown)

**Herkunft:** Externe Recherche / Perplexity-Antwort, **unverändert inhaltlich** festgehalten (Stand User-Input). **Technische Abweichungen** zu diesem Repo sind im Anhang der [`empfehlung-astro-schlank.md`](empfehlung-astro-schlank.md) dokumentiert (z. B. `SITE_BASE` statt `BASE_URL`, Ordner `history/` statt `chronik/`, Dateityp `.mdx`).

---

## Empfehlung: Astro (vereinfacht) als Kernsystem

Dein Zielbild — Vereinsgeschichte langzeitlesbar, ohne Spezialsoftware, im Web gut nutzbar — trifft sich am besten mit einem **schlanken Astro-Projekt auf reiner Markdown-Basis**, ohne den CMS-Layer (kein Keystatic, kein Node-Adapter).

---

## Die Kernentscheidung: Inhalt in Markdown

Markdown-Dateien sind das Herzstück jeder nachhaltigen Archivlösung. Sie sind reiner Text, seit über 50 Jahren in Computern lesbar, mit jedem Editor öffenbar und ohne Spezialwerkzeug verständlich. Eine deutschsprachige Bibel als Markdown-Datei ist kleiner als 5 MB — Vereinschroniken passen problemlos hinein. Das bedeutet konkret: [devontechnologies](https://www.devontechnologies.com/de/blog/20231024-using-markdown)

- Jeder Artikel zur Vereinsgeschichte = eine `.md`-Datei mit Frontmatter (`title`, `date`, `era`, `tags`)
- Bilder liegen daneben im gleichen Ordner oder in `public/`
- Das Git-Repo **ist** das Archiv — wer es klont, hat alles, auch ohne Webserver

---

## Astro: Was du brauchst — und was nicht

Astro ist für neue Content-Projekte 2026 die klarste Empfehlung unter den Static-Site-Generatoren. Es unterstützt Markdown/MDX nativ mit Frontmatter-Validierung und TypeScript-Typsicherheit. Der Build erzeugt reines HTML/CSS — kein Server, kein PHP, per FTP deployen reicht vollständig. [blog.nevercodealone](https://blog.nevercodealone.de/astro-framework-ein-leitfaden-zum-beliebten-static-site-generator/)

**Was du brauchst (minimaler Stack):**

| Baustein | Zweck | Verzichtbar? |
|---|---|---|
| Astro (statischer Build) | HTML aus Markdown generieren | Nein |
| Markdown/MDX | Inhalte der Chronik | Nein |
| Pagefind | Volltextsuche ohne Backend | Optional, aber sehr empfehlenswert |
| Git + Remote-Repo | Versionierung, Backup | Sehr empfehlenswert |
| Keystatic / Node-Adapter | Browser-CMS-Oberfläche | **Weglassen** |

**Keystatic / Node-Adapter weglassen:** Diese Komponenten bringen auf reinem FTP-Hosting nichts, erhöhen aber die Komplexität erheblich. Dein Nachfolger braucht dann Node.js-Kenntnisse, wo sonst ein Texteditor reicht. Wenn du Inhalte pflegst, tust du das direkt in `.md`-Dateien — das ist für einen technisch versierten Vereinsverantwortlichen der einfachere, robustere Weg.

---

## Pagefind: Suche ohne Server

Pagefind ist eine in Rust geschriebene, WebAssembly-basierte Suchbibliothek, die nach dem Build läuft und rein statische Index-Dateien erzeugt. Sie braucht weder PHP noch eine Datenbank. Der Aufruf `npx pagefind --site dist` nach dem Astro-Build reicht; das Ergebnis ist ein `pagefind/`-Ordner, der einfach mit hochgeladen wird. Für eine Chronik mit Dutzenden bis Hunderten von Artikeln bleibt das Gesamt-Netzwerk-Payload unter 300 kB. [werner.hoernerfranzracing](https://werner.hoernerfranzracing.de/blog/2025-pagefind/)

---

## URL-Pfad / Unterverzeichnis

Statische Sites kennen ihren Basispfad beim Build. Astro löst das sauber über die Umgebungsvariablen `SITE` und `BASE_PATH` in der `astro.config.mjs` — einmal konfiguriert, passen sich alle internen Links automatisch an, ohne Quellcode anzufassen. Das bedeutet: [blog.nevercodealone](https://blog.nevercodealone.de/astro-framework-ein-leitfaden-zum-beliebten-static-site-generator/)

```bash
# Lokaler Build für Wurzelpfad
SITE=https://sg-trier.de npx astro build

# Build für Unterverzeichnis /chronik
SITE=https://sg-trier.de BASE_URL=/chronik npx astro build
```

---

## Git: Versionen statt Wiki

Ein Git-Remote-Repository (z. B. auf GitHub oder Codeberg) ist kein Wiki-Ersatz, aber der ideale Backup-Layer. Jede Änderung an einem Artikel ist dauerhaft protokolliert, rückgängig machbar, und das Repo ist selbst ein vollständiges Archiv, das ohne Webserver lesbar ist. Für einen Verein mit wenigen Redakteuren ist das ausreichend — ein Wiki wie DokuWiki bringt Browser-Bearbeitung für viele Nutzer, benötigt aber PHP und Webserver-Administration, die auf FTP-Hosting schlicht nicht funktioniert.

---

## Nachfolge: Das Wichtigste

Das größte Risiko bei Vereinsprojekten ist nicht die falsche Technologie, sondern der fehlende Übergabe-Kontext. Drei konkrete Maßnahmen: [nheer](https://nheer.com/posts/2025/11/2025-11-29_hello-astro/)

1. **README.md im Root**: Erklärt in 10 Sätzen, wie ein neuer Artikel angelegt wird, wie der Build läuft, wie er deployed wird
2. **`.nvmrc`-Datei**: Fixiert die Node-Version (`node 20`), damit der Stack in 5 Jahren noch baubar ist
3. **`package-lock.json` einchecken**: Sichert exakte Abhängigkeitsversionen — ein Nachfolger klont und baut, ohne Versionsrätsel zu lösen [nheer](https://nheer.com/posts/2025/11/2025-11-29_hello-astro/)

---

## Gesamtbild auf einen Blick

```
sg-trier-chronik/
├── README.md          ← Übergabe-Anleitung
├── .nvmrc             ← Node-Version fixiert
├── astro.config.mjs   ← SITE + BASE_URL konfiguriert
├── src/
│   └── content/
│       └── chronik/
│           ├── 1877-gruendung.md
│           ├── 1920-nachkriegszeit.md
│           └── ...
└── public/
    └── bilder/        ← Fotos, Dokumente
```

Der Build produziert statisches HTML, Pagefind indiziert es, das Ganze landet per FTP auf dem Server. Keine Datenbank, kein PHP, kein laufender Server — und in 20 Jahren kann jeder Nachfolger die `.md`-Dateien im Texteditor öffnen. [pagefind](https://pagefind.app)
