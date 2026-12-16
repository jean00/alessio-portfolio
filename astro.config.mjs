// @ts-check

import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const githubPages = process.env.PAGES_BUILD === 'true';

export default defineConfig({
  output: 'static',
  site: githubPages ? 'https://jean00.github.io' : undefined,
  base: githubPages ? '/alessio-portfolio/' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
  // The local CMS writes to disk. Never ship its API in the public build.
  integrations: process.env.NODE_ENV === 'development' ? [react(), keystatic()] : [],
});
