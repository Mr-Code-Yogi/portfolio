// @ts-check
import { readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The Lab index is noindex until real experiment records exist, so keep it out of the sitemap too.
const hasLabRecords = readdirSync(new URL('./src/content/experiments/', import.meta.url)).some((f) => f.endsWith('.md'));

// Static site served from GitHub Pages at the custom domain in public/CNAME.
export default defineConfig({
  site: 'https://mrcodeyogi.in',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && (hasLabRecords || !page.endsWith('/lab/')),
    }),
  ],
});
