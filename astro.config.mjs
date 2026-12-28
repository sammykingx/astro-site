// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // site: "domain name e.g https://example.com"
  vite: {
    plugins: [tailwindcss()]
  }
});