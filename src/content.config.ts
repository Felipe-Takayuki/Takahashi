import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    role: z.string(),
    category: z.enum(['Sistemas & CLI', 'AgTech & IA', 'Mobile & Desktop', 'Web & Dados']),
    visibility: z.enum(['public', 'private']),
    status: z.enum(['active', 'maintained', 'completed']).default('active'),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    year: z.number(),
    stack: z.array(z.string()),
    repos: z.array(z.string()).default([]),
    links: z
      .object({
        github: z.url().optional(),
        demo: z.url().optional(),
        release: z.url().optional(),
      })
      .optional(),
  }),
});

export const collections = { blog, projects };
