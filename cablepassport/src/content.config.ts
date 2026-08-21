import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const referenceCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/reference" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    dateUpdated: z.date(),
    tags: z.array(z.string()).optional(),
  })
});

const taxonomyCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/taxonomy" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
  })
});

const glossaryCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/glossary" }),
  schema: z.object({
    term: z.string(),
    definition: z.string(),
    synonyms: z.array(z.string()).optional(),
  })
});

const postCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    datePublished: z.date(),
    author: z.string(),
  })
});

const competitorCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/competitors" }),
  schema: z.object({
    name: z.string(),
    pros: z.array(z.string()),
    cons: z.array(z.string()),
    verdict: z.string(),
  })
});

export const collections = {
  'reference': referenceCollection,
  'taxonomy': taxonomyCollection,
  'glossary': glossaryCollection,
  'posts': postCollection,
  'competitors': competitorCollection,
};
