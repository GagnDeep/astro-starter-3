import { z, defineCollection } from 'astro:content';

const libraryCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    tags: z.array(z.string()).optional(),
  }),
});

const taxonomyCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

const glossaryCollection = defineCollection({
  type: 'content',
  schema: z.object({
    term: z.string(),
    definition: z.string(),
  }),
});

const postCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    author: z.string(),
    summary: z.string(),
  }),
});

export const collections = {
  'library': libraryCollection,
  'taxonomy': taxonomyCollection,
  'glossary': glossaryCollection,
  'posts': postCollection,
};
