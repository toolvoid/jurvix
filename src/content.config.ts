import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories, toSlug } from './lib/topics';

const articleDate = z.union([z.date(), z.string().trim().min(1)]).pipe(z.coerce.date());

const news = defineCollection({
  loader: glob({
    base: './src/content/news',
    pattern: '*.md',
    generateId: ({ entry }) => toSlug(entry.replace(/\.md$/i, '')),
  }),
  schema: z.object({
    title: z.string().trim().min(1),
    date: articleDate,
    summary: z.string().trim().min(1),
    category: z.enum(categories),
    tags: z.array(z.string().trim().min(1)).optional(),
    image: z.string().trim().min(1).optional(),
    imageAlt: z.string().trim().optional(),
    source: z.url({ protocol: /^https?$/ }).optional(),
    sourceName: z.string().trim().min(1).optional(),
    updated: articleDate.optional(),
    sponsored: z.boolean().default(false),
    sponsor: z.string().trim().min(1).optional(),
    draft: z.boolean().default(false),
  }).refine(({ image, imageAlt }) => image === undefined || Boolean(imageAlt), {
    path: ['imageAlt'],
    message: 'imageAlt is required when image is set',
  }),
});

export const collections = { news };
