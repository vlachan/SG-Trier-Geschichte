import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const history = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/history" }),
  schema: z.object({
    title: z.string(),
    era: z.string(),
    summary: z.string(),
    publishedAt: z.string().optional(),
    updated: z.string(),
    tags: z.array(z.string()).default([]),
    docType: z
      .enum(["article", "appendix", "research-agenda"])
      .default("article"),
    relatedSlugs: z.array(z.string()).optional(),
    order: z.number().optional(),
  }),
});

export const collections = { history };
