import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://reyeslopezhj.github.io',
  base: '/LandingPageMuebleriaR',
  vite: {
    plugins: [tailwindcss()],
  },
});
