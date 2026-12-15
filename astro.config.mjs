// @ts-check

import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  // The local CMS writes to disk. Never ship its API in the public build.
  integrations: process.env.NODE_ENV === 'development' ? [react(), keystatic()] : [],
});
