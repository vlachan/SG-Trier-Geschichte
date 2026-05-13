import { defineCollection, z } from "astro:content";
import { file, glob } from "astro/loaders";

const history = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/history" }),
  schema: z.object({
    /** Muss dem Dateinamen (ohne .mdx) entsprechen — für Keystatic `slugField`. */
    slug: z.string(),
    title: z.string(),
    era: z.string(),
    summary: z.string(),
    publishedAt: z.string().optional(),
    updated: z.string(),
    lastReviewed: z.string().optional(),
    tags: z.array(z.string()).default([]),
    docType: z
      .enum(["article", "appendix", "research-agenda", "data-table"])
      .default("article"),
    relatedSlugs: z.array(z.string()).optional(),
    order: z.number().optional(),
  }),
});

const references = defineCollection({
  loader: file("src/data/references.json"),
  schema: z.object({
    id: z.number(),
    shortLabel: z.string(),
    fullCitation: z.string(),
    url: z
      .string()
      .optional()
      .transform((s) => (s === "" || s == null ? undefined : s)),
    note: z.string().optional(),
  }),
});

const aktuell = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/aktuell" }),
  schema: z.object({
    title: z.string(),
    /** ISO oder deutsch kurz, für Sortierung wird `sortDate` bevorzugt */
    date: z.string(),
    /** z. B. 2026-04-19 — für zuverlässige Sortierung */
    sortDate: z.string().optional(),
    year: z.number(),
    summary: z.string(),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    /** Ursprungsartikel (z. B. Vereinswebsite) */
    originalUrl: z.string().optional(),
    /** Reihenfolge innerhalb eines Jahres (höher = weiter oben) */
    order: z.number().default(0),
  }),
});

export const collections = { history, aktuell, references };
