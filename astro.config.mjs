import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jichangjingxuan.top',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/search/') &&
        !page.includes('/ranking/')
    })
  ],
  build: {
    format: 'directory'
  }
});
