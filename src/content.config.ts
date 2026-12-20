import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { homeSchema, postSchema, settingsSchema } from './schemas';

export const collections = {
  home: defineCollection({
    loader: glob({ pattern: 'home.md', base: './content' }),
    schema: homeSchema,
  }),
  posts: defineCollection({
    loader: glob({ pattern: '*.md', base: './content/posts' }),
    schema: postSchema,
  }),
  settings: defineCollection({
    loader: glob({ pattern: 'settings.md', base: './content' }),
    schema: settingsSchema,
  }),
};
