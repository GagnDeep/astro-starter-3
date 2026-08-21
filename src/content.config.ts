import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const supplierSchema = z.object({
  name: z.string(),
  short_name: z.string(),
  tier: z.enum([
    'Tier 1 Prime Contractor',
    'Tier 1 / Tier 2 Systems Integrator',
    'Tier 2 / Subsystem Specialist',
    'Defense & Aerospace Cluster Hub',
    'MRO & Aftermarket Specialist'
  ]),
  emirate: z.enum([
    'Abu Dhabi',
    'Dubai',
    'Sharjah',
    'Ajman',
    'Ras Al Khaimah',
    'Fujairah',
    'Umm Al Quwain'
  ]),
  location: z.string(),
  established: z.number(),
  ownership: z.string(),
  leadership: z.object({
    name: z.string(),
    title: z.string(),
  }),
  summary: z.string(),
  categories: z.array(z.string()),
  capabilities: z.array(z.string()),
  certifications: z.array(z.string()),
  facilities: z.string(),
  key_contracts: z.array(
    z.object({
      year: z.string(),
      program: z.string(),
      partner: z.string(),
      description: z.string(),
      status: z.enum(['Active', 'Completed', 'Ongoing Framework', 'Under Delivery']),
    })
  ),
  gap_notice: z.string().optional(),
  website: z.string(),
  contact_email: z.string().email().optional(),
  featured: z.boolean().default(false),
});

const newsSchema = z.object({
  title: z.string(),
  date: z.string(),
  author: z.string(),
  author_title: z.string(),
  category: z.string(),
  summary: z.string(),
  read_time: z.string(),
  featured: z.boolean().default(false),
  citations: z.array(z.string()),
  related_suppliers: z.array(z.string()).optional(),
});

const categorySchema = z.object({
  name: z.string(),
  code: z.string(),
  description: z.string(),
  key_standards: z.array(z.string()),
  primary_applications: z.array(z.string()),
});

export const collections = {
  suppliers: defineCollection({
    loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/suppliers" }),
    schema: supplierSchema,
  }),
  news: defineCollection({
    loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/news" }),
    schema: newsSchema,
  }),
  categories: defineCollection({
    loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/categories" }),
    schema: categorySchema,
  }),
};
