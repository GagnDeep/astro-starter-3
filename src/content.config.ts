import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const seoSchema = z
  .object({
    page_description: z.string().nullable().optional(),
    canonical_url: z.string().nullable().optional(),
    featured_image: z.string().nullable().optional(),
    featured_image_alt: z.string().nullable().optional(),
    no_index: z.boolean().default(false),
  })
  .optional();

const primarySourceSchema = z.object({
  name: z.string(),
  url: z.string(),
  date: z.string(),
});

const devicesCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/devices" }),
  schema: z.object({
    title: z.string(),
    brand: z.string(),
    model: z.string(),
    price_range: z.string(),
    soc: z.string(),
    security_chip: z.string(),
    os_support: z.string(),
    hardware_attestation: z.string(),
    verified_boot_custom_keys: z.boolean(),
    mte_support: z.boolean(),
    guaranteed_patch_end: z.string(),
    rating: z.number().min(1).max(10),
    recommendation_status: z.enum([
      "Top Pick",
      "Recommended",
      "Supported",
      "Legacy / Extended",
      "Caution / Unrecommended",
    ]),
    summary: z.string(),
    downsides: z.array(z.string()),
    anti_recommendation_who: z.string(),
    primary_source: primarySourceSchema,
    affiliate_link: z.string().optional(),
    seo: seoSchema,
  }),
});

const conceptsCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/concepts" }),
  schema: z.object({
    title: z.string(),
    threat_level: z.enum(["Foundational", "Medium", "High", "Critical"]),
    category: z.string(),
    summary: z.string(),
    primary_sources: z.array(primarySourceSchema),
    seo: seoSchema,
  }),
});

const guidesCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(),
    target_os: z.string(),
    difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
    time_minutes: z.number(),
    summary: z.string(),
    prerequisites: z.array(z.string()),
    primary_sources: z.array(primarySourceSchema),
    seo: seoSchema,
  }),
});

const postsCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    reading_time_min: z.number(),
    author: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    related_devices: z.array(z.string()).optional(),
    related_concepts: z.array(z.string()).optional(),
    seo: seoSchema,
  }),
});

const comparisonsCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/comparisons" }),
  schema: z.object({
    title: z.string(),
    item_a: z.string(),
    item_b: z.string(),
    verdict: z.string(),
    summary: z.string(),
    seo: seoSchema,
  }),
});

export const collections = {
  devices: devicesCollection,
  concepts: conceptsCollection,
  guides: guidesCollection,
  posts: postsCollection,
  comparisons: comparisonsCollection,
};
