// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import { remarkCiteToLink } from './plugins/remark-cite-to-link.mjs';
import { remarkInternalLinksBase } from './plugins/remark-internal-links-base.mjs';

/**
 * Basis-URL-Pfad auf dem Server (mit / am Ende), z. B. `/ohrmannneu/geschichte/`.
 * Domainwurzel: `SITE_BASE=/` oder weglassen (Default unten).
 * Beim Ortswechsel: neu bauen mit anderer Variable — kein Code-Edit nötig.
 * Beispiel: `SITE_BASE=/projekt/astro-site/ npm run build`
 * @param {string | undefined} raw
 */
function normalizeSiteBase(raw) {
  const s = (raw ?? "").trim();
  if (!s || s === "/") return "/";
  const withSlash = s.startsWith("/") ? s : `/${s}`;
  return withSlash.endsWith("/") ? withSlash : `${withSlash}/`;
}

const SITE_BASE = normalizeSiteBase(process.env.SITE_BASE ?? "/ohrmannneu/geschichte/");
const SITE = (process.env.SITE ?? "https://brigitte-ohrmann.de").trim() || "https://brigitte-ohrmann.de";

// https://astro.build/config
export default defineConfig({
  site: SITE,
  base: SITE_BASE,
  output: 'static',

  vite: {
    // @ts-expect-error — Tailwind-Vite-Plugin-Typen weichen leicht von Astros gebündeltem Vite ab.
    plugins: [tailwindcss()],
  },

  integrations: [
    mdx({
      remarkPlugins: [
        [remarkCiteToLink, { base: SITE_BASE }],
        [remarkInternalLinksBase, { base: SITE_BASE }],
      ],
    }),
  ],
});