import { defineCollection } from "astro:content";
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const seoSchema = z
  .object({
    page_description: z.string().nullable().optional(),
    canonical_url: z.string().nullable().optional(),
    featured_image: z.string().nullable().optional(),
    featured_image_alt: z.string().nullable().optional(),
    author_twitter_handle: z.string().nullable().optional(),
    open_graph_type: z.string().nullable().optional(),
    no_index: z.boolean().optional(),
  })
  .optional();

const baseSchema = z.object({
  title: z.string(),
  seo: seoSchema,
});

const blogCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    date: z.string().or(z.date()),
    author: z.string().optional(),
    tags: z.array(z.string()).optional(),
    hero_image: z.string().optional(),
    hero_image_alt: z.string().optional(),
    seo: seoSchema,
  }),
});

const libraryCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/library" }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    last_updated: z.string().or(z.date()),
    seo: seoSchema,
  }),
});

const topicsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/topics" }),
  schema: baseSchema,
});

const glossaryCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/glossary" }),
  schema: z.object({
    title: z.string(),
    short_definition: z.string(),
    seo: seoSchema,
  }),
});

const toolsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/tools" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    seo: seoSchema,
  }),
});

const pagesCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,astro}', base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    seo: seoSchema,
  }),
});

export const collections = {
  blog: blogCollection,
  library: libraryCollection,
  topics: topicsCollection,
  glossary: glossaryCollection,
  tools: toolsCollection,
  pages: pagesCollection,
};
