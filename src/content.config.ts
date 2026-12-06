import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    category: z.enum(['research', 'robotics', 'vision', 'collaboration', 'development']),
    maturity: z.enum(['Completed', 'Prototype', 'Ongoing']),
    visibility: z.enum(['listed', 'local-review', 'draft']).default('draft'),
    featured: z.boolean().default(false),
    selected: z.boolean().default(false),
    order: z.number().int().nonnegative(),
    context: z.string(),
    domains: z.array(z.string()),
    technologies: z.array(z.string()),
    preview: z.string().optional(),
    repository: z.url().optional(),
    references: z.array(z.object({ title: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { projects };
