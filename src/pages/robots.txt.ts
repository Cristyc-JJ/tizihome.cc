import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../data/site';

export const GET: APIRoute = () => {
  const body = SITE_CONFIG.indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_CONFIG.url}/sitemap-index.xml\n`
    : `# Local / Staging mode (noindex)\nUser-agent: *\nDisallow: /\n\nSitemap: ${SITE_CONFIG.url}/sitemap-index.xml\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
