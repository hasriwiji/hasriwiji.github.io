// @ts-check
import { defineConfig } from 'astro/config';

import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Alamat situs di GitHub Pages (repo hasriwiji/hasriwiji.github.io)
  site: 'https://hasriwiji.github.io',
  integrations: [svelte()],

  vite: {
    plugins: [tailwindcss()]
  }
});