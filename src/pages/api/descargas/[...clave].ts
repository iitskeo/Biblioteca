// Descarga del video original desde el panel. Solo con la clave del panel (Authorization: Bearer).
// La biblioteca pública sigue sin poder bajar videos: /media los rechaza fuera de un <video>.
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { autorizado, json, noAutorizado } from '../../../lib/auth';

const VIDEO = /^videos\/[a-z0-9-]+\.(mp4|webm|mov)$/;

export const GET: APIRoute = async ({ request, params }) => {
  if (!(await autorizado(request))) return noAutorizado();
  const clave = params.clave ?? '';
  if (!VIDEO.test(clave)) return json({ error: 'Video no encontrado.' }, 404);

  const objeto = await env.MEDIA.get(clave);
  if (!objeto) return json({ error: 'Video no encontrado.' }, 404);

  const headers = new Headers();
  objeto.writeHttpMetadata(headers);
  headers.set('content-length', String(objeto.size));
  headers.set('content-disposition', `attachment; filename="${clave.split('/')[1]}"`);
  headers.set('cache-control', 'no-store');
  return new Response(objeto.body, { headers });
};
