import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().nullish().transform((value) => value ?? ''),
    date: z.coerce.date(),
    category: z.string(),
    tags: z.array(z.union([z.string(), z.number()]).transform(String)).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
