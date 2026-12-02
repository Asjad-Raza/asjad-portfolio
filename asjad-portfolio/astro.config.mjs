// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` once the real address is known (custom domain later).
export default defineConfig({
  site: 'https://asjad-raza.pages.dev',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
