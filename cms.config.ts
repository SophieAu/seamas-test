import { defineConfig } from 'seamas/config';
import { homeSchema, postSchema, settingsSchema } from './src/schemas';
import { homeProps, postProps } from './src/views/props';

export default defineConfig({
  name: 'Seamas test site',
  mediaDir: 'public/images',
  publicPath: '/images',
  github: { repo: 'SophieAu/seamas-test-site', branch: 'main' },
  collections: {
    home: {
      kind: 'singleton',
      label: 'Home page',
      schema: homeSchema,
      file: 'content/home.md',
      preview: { component: 'src/views/HomeView.astro', props: homeProps },
    },
    posts: {
      kind: 'list',
      label: 'Posts',
      schema: postSchema,
      folder: 'content/posts',
      create: true,
      delete: true,
      slug: '{{date}}-{{slug(title)}}',
      body: true,
      preview: { component: 'src/views/PostView.astro', props: postProps },
    },
    settings: {
      kind: 'singleton',
      label: 'General',
      schema: settingsSchema,
      file: 'content/settings.md',
      settings: true,
    },
  },
});
