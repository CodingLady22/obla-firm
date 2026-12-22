import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// The content files use their own `slug` field as the page address.
const files = (folder: string) =>
  glob({ pattern: "**/*.md", base: `./content/${folder}` });

const about = defineCollection({
  loader: glob({ pattern: "about.md", base: "./content" }),
  schema: z.object({ title: z.string(), tagline: z.string() }),
});

const practiceAreas = defineCollection({
  loader: files("practice-areas"),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string(),
    hasDetail: z.boolean(),
  }),
});

const team = defineCollection({
  loader: files("team"),
  schema: z.object({
    name: z.string(),
    postnominals: z.string(),
    role: z.string(),
    order: z.number(),
    photo: z.string().nullable(), // e.g. "/images/team/mary-agaba.jpg"
  }),
});

const news = defineCollection({
  loader: files("news"),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    author: z.string(),
    image: z.string().optional(),
  }),
});

export const collections = { about, practiceAreas, team, news };
