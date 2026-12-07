import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../site.config';

const ROUTES = [
  '/',
  '/install/',
  '/quickstart/',
  '/connect/',
  '/how-it-works/',
  '/privacy/',
  '/status/',
  '/troubleshooting/',
];

export const GET: APIRoute = () => {
  const urls = ROUTES.map((route) => {
    const loc = new URL(route, SITE_CONFIG.SITE_URL).toString();
    return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
  }).join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
