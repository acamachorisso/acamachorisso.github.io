// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import videoParts from './src/lib/video-parts-integration.ts';

// La dirección de la web se configura solo acá.
// Si algún día cambia (un dominio propio, por ejemplo), se toca solo esto y BASE en scripts/check-links.mjs.
const SITE = 'https://acamachorisso.github.io';
const BASE = '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({ filter: (page) => !['/contacto/gracias/', '/achicar/', '/achicar-video/', '/subir/', '/ordenar/'].some((path) => page.includes(path)) }),
    // Une los videos que /subir/ guarda en partes y frena si la web pasa 1 GB (ver src/lib/video-parts.ts).
    videoParts(),
  ],
});
