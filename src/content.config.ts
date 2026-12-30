import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(8),
      // Shorter <title> for search results when `title` runs past ~60 characters.
      seoTitle: z.string().min(8).max(60).optional(),
      description: z.string().min(30).max(180),
      language: z.enum(['en', 'ru', 'pl']),
      translationKey: z.string().min(3),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string().default('Pavel Smolin'),
      category: z.string(),
      tags: z.array(z.string()).min(1),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      heroImage: image().optional(),
      heroImageAlt: z.string().optional(),
      socialImageFit: z.enum(['cover', 'contain']).optional(),
      // The YouTube video embedded in the post, described for search engines.
      video: z
        .object({
          youtubeId: z.string().length(11),
          name: z.string(),
          description: z.string(),
          uploadDate: z.coerce.date(),
          duration: z.string().regex(/^PT(\d+H)?(\d+M)?(\d+S)?$/),
        })
        .optional(),
      cardImagePosition: z.enum(['center', 'top', 'bottom', 'left', 'right']).optional(),
    }),
});

export const collections = { blog };
