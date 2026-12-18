// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  // Dominio público. Se usa para las vistas previas al compartir (og:image).
  // Dominio propio: biblioteca.itskeo.com (se conecta en Cloudflare, Workers & Pages → biblioteca → Settings → Domains).
  site: process.env.SITE_URL || 'https://biblioteca.itskeo.com',
  // Las páginas leen los prompts de D1 en cada visita: lo que subes en /panel aparece al instante.
  output: 'server',
  adapter: cloudflare({ imageService: 'passthrough' }),
  session: false,
  devToolbar: { enabled: false },
});
