/* The rules every case study file must follow. If a field is missing or the
   wrong type, `npm run build` stops and says which file and which field. */
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const work = defineCollection({
  // files starting with "_" (like _template.md) are ignored
  loader: glob({ pattern: '[!_]*.md', base: './src/content/work' }),
  schema: z
    .object({
      order: z.number().int().positive(),
      number: z.string().regex(/^\d{2}$/, 'two digits, e.g. "05"'),
      label: z.string().min(1),
      colour: z.enum(['fs', 'au', 'sv', 'hm']).or(z.string().min(1)),
      cardTitle: z.string().min(1),
      summary: z.string().min(1),
      meta: z
        .array(z.tuple([z.string(), z.string()]))
        .min(1)
        .max(4),
      thumbnails: z.array(z.string().startsWith('/')).max(2).optional(),
      thumbnailTemplate: z.string().optional(),
      pageTitle: z.string().min(1),
      description: z.string().min(50).max(200)
    })
    .refine(d => d.thumbnails?.length || d.thumbnailTemplate, { message: 'add "thumbnails" or "thumbnailTemplate" for the card picture' })
});

export const collections = { work };
