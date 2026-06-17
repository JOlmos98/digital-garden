import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const notes = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/notes',
  }),
  schema: z.object({
    public: z.boolean().default(false),
    lang: z.enum(['es', 'en']),
    title: z.string(),
    slug: z.string(),
    description: z.string().optional(),
    author: z.string().default('Jesus Olmos'),
    created: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    published: z.coerce.date().optional(),
    garden_stage: z.enum(['seed', 'budding', 'evergreen']).default('seed'),
    cover: z.object({
      src: z.string(),
      alt: z.string(),
    }).optional(),
    toc: z.boolean().default(true),
    tags: z.array(z.string()).default([]),
  }),
})

export const collections = {
  notes,
}
