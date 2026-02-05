// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// One build serves www, careers, newsroom and trust. Each host has its own CloudFront
// distribution whose origin path points at its section of dist/ (see README).
export default defineConfig({
  site: 'https://www.daymoor.com',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    assetsPrefix: 'https://cdn.daymoor.com',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/drafts/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
