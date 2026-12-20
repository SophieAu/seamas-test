import { z } from 'zod';

export const homeSchema = z.object({
  title: z.string().min(1),
  heroImage: z.string().meta({ widget: 'image' }),
  heroImageAlt: z.string(),
  heroText: z.string().meta({ widget: 'markdown' }),
  featuredPost: z.string().meta({ widget: 'reference', collection: 'posts' }).optional(),
  infoBoxes: z.array(
    z.object({
      img: z.string().meta({ widget: 'image' }),
      imgAlt: z.string(),
      text: z.string().meta({ widget: 'markdown' }),
    }),
  ),
});

export const postSchema = z.object({
  title: z.string().min(1),
  date: z.coerce.date(),
  author: z.array(z.string()),
  category: z.enum(['news', 'release']),
  published: z.boolean().default(true),
  link: z.url().optional(),
});

export const settingsSchema = z.object({
  siteBuilders: z.array(z.string()),
  socialLinks: z.array(z.object({ label: z.string(), url: z.url() })),
});
