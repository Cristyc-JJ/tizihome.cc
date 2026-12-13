import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../data/site';

export const GET: APIRoute = () => {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, '');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${baseUrl}/sitemap.xml</loc>
    <lastmod>${SITE_CONFIG.updatedAt}</lastmod>
  </sitemap>
</sitemapindex>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
