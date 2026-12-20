// @ts-check

import netlify from '@astrojs/netlify';
import svelte from '@astrojs/svelte';
import { defineConfig } from 'astro/config';
import { seamas } from 'seamas';

export default defineConfig({
  site: 'https://example.com',
  adapter: netlify(),
  integrations: [svelte(), seamas()],
});
