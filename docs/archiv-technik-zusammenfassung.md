# Zusammenfassung: Archiv, Technik, Wiki, Nachfolge

Stand der Überlegungen (Vereinsgeschichte SG Trier 1877 — Kontext Web, FTP, Langzeit).

## 1. Ziele (was „wichtig“ war)

- **Archiv / Generationen:** Inhalte sollen **ohne Spezialsoftware lesbar** bleiben (Klartext, nachvollziehbare Struktur).
- **Web:** **gut lesbar**, **bedienbar**, **barrierefreundlich** wo möglich.
- **Pflege:** **Mittelfristig nur eine Person** — trotzdem soll es für **Nachfolger** **aufbau- und weiterverwendbar** sein.
- **Hosting:** u. a. **FTP / statischer Webspace** diskutiert; teilweise **Unterverzeichnis** (`/ohrmannneu/geschichte/`).

## 2. Aktuelles Projekt (Astro)

- **Stärken:** MDX/Markdown unter `src/content/`, **statischer Build** (HTML), **Pagefind** ohne eigenen Such-Server, **Git** für Versionen.
- **Ehemaliger Ballast (entfernt):** Keystatic, React und Node-Adapter — auf **reinem FTP** ohnehin nicht nutzbar; der Stack ist **auf Astro + MDX + Pagefind** reduziert (siehe `docs/empfehlung-astro-schlank.md`).
- **Unterpfad:** `base` / `SITE_BASE` bleibt **Build-Zeit** — neuer öffentlicher Pfad → **neu bauen** (per `SITE_BASE` / `SITE` in der Shell, ohne alle URLs im Quellcode zu ändern).
- **Nachfolge:** `README.md`, **`.nvmrc`**, **`package-lock.json`** im Repo; Build- und Deploy-Schritte dort beschrieben.

## 3. „Ort wechselt“ — muss immer neu gebaut werden?

- **Statischer Export:** Pfade werden beim **Build** gesetzt — **ja**, bei **anderer öffentlicher URL** neu bauen (oder Build mit anderem `SITE_BASE`).
- **Ohne Neu-Build bei URL-Wechsel:** praktisch nur, wenn die Site **unter fester öffentlicher URL** läuft (Wurzel oder Subdomain) oder ein **Reverse Proxy** den Pfad intern ausgleicht.

## 4. Git (Rolle)

- **Versionsgeschichte**, **Zurückholen**, **Zusammenarbeit**, **Backup** (Remote-Repo).
- **Kein Ersatz** für Wiki oder Hosting; ergänzt **textbasierte** Workflows.

## 5. Wiki allgemein

- **Vorteil:** Browser-Editing, starke **Verlinkung**, für **viele Bearbeiter** oft ideal.
- **Nachteil für 1 Maintainer + Langzeit:** oft **mehr Betrieb** (PHP/DB, Updates) als eine **reine Statik-Site**.
- **Hybrid-Idee:** Statik **öffentlich**, Wiki **intern** — möglich, aber bewusst **zwei Systeme**.

## 6. DokuWiki (Technik-Kurzinfo)

- **Braucht:** Webserver + **PHP** (Version je nach Release; aktuell üblich **PHP 8.x**), **keine Pflicht-Datenbank** (Dateien unter `data/`).
- **Braucht nicht:** Node für den **Betrieb**.
- **FTP-only ohne PHP:** **geht nicht** für DokuWiki selbst (außer getrennter PHP-Host).

## 7. Alternativen zu Astro (nur eingeordnet)

- **„Noch einfacher“:** reines HTML oder anderer **Static Site Generator** (z. B. Hugo, Eleventy) — Gewinn vor allem bei **weniger npm-Abhängigkeit**, Umstieg = **Migrationsaufwand**.
- **Langzeit-Archiv zusätzlich:** **PDF/A**, **EPUB**, ggf. **WARC** — ergänzend zur Website, nicht Ersatz.

## 8. Empfehlung aus der Diskussion (kompakt)

| Situation | Richtung |
|-----------|----------|
| **Ein Maintainer, FTP, Fokus Archiv** | **Statische Site + Git + README** bleibt stimmig; Stack **verschlanken** hilft Nachfolgern. |
| **Viele browserbasierte Redakteure** | **DokuWiki** (oder ähnlich) sinnvoll — dann **PHP-Host** und **Backup/Export** einplanen. |
| **Generationen-Zugang** | Entscheidend: **Formate + Doku + Backups**, nicht primär „welches JS-Framework“. |

## 9. Aktuelle Projektentscheidung

Es bleibt bei **Astro (schlank)**: **kein** Keystatic, **kein** Node-Adapter für die öffentliche Site, Inhalte in **MDX/Markdown** im Repo. Details: [`docs/empfehlung-astro-schlank.md`](empfehlung-astro-schlank.md). **Originalnotiz** der Recherche: [`docs/notiz-recherche-perplexity-astro-archiv.md`](notiz-recherche-perplexity-astro-archiv.md).
