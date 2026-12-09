// @ts-check
import { defineConfig } from 'astro/config';

import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Alamat situs di GitHub Pages (repo hasriwiji/hasriwiji.github.io)
  site: 'https://hasriwiji.github.io',
  integrations: [svelte()],
  // CSP lewat <meta> (GitHub Pages tidak bisa kirim header); hash script/style dibuat otomatis saat build.
  // style-src-attr 'unsafe-inline': atribut style="" dipakai Svelte/Tailwind untuk ukuran dan warna ubin
  security: {
    csp: {
      directives: ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'none'"],
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },

  vite: {
    plugins: [tailwindcss()]
  }
});