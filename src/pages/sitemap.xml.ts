import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../data/site';
import { BRANDS } from '../data/brands';
import { RANKING_CATEGORIES } from '../data/rankings';
import { KNOWLEDGE_CATEGORIES } from '../content.config';

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async () => {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, '');
  const defaultLastmod = SITE_CONFIG.updatedAt;
  const posts = await getCollection('knowledge');

  const entries: SitemapEntry[] = [
    { loc: `${baseUrl}/`, lastmod: defaultLastmod, changefreq: 'daily', priority: '1.0' },
    { loc: `${baseUrl}/tizi-recommend/`, lastmod: defaultLastmod, changefreq: 'weekly', priority: '0.95' },
    { loc: `${baseUrl}/ranking/`, lastmod: defaultLastmod, changefreq: 'weekly', priority: '0.90' },
    ...RANKING_CATEGORIES.map((cat) => ({
      loc: `${baseUrl}/ranking/${cat.slug}/`,
      lastmod: defaultLastmod,
      changefreq: 'weekly',
      priority: '0.85',
    })),
    { loc: `${baseUrl}/brands/`, lastmod: defaultLastmod, changefreq: 'weekly', priority: '0.90' },
    ...BRANDS.map((brand) => ({
      loc: `${baseUrl}/brands/${brand.slug}/`,
      lastmod: brand.verifiedDate || defaultLastmod,
      changefreq: 'weekly',
      priority: brand.featured ? '0.90' : '0.85',
    })),
    { loc: `${baseUrl}/plans/`, lastmod: defaultLastmod, changefreq: 'weekly', priority: '0.85' },
    { loc: `${baseUrl}/clients/`, lastmod: defaultLastmod, changefreq: 'monthly', priority: '0.80' },
    { loc: `${baseUrl}/lines/`, lastmod: defaultLastmod, changefreq: 'monthly', priority: '0.80' },
    { loc: `${baseUrl}/scenarios/`, lastmod: defaultLastmod, changefreq: 'monthly', priority: '0.80' },
    { loc: `${baseUrl}/troubleshooting/`, lastmod: defaultLastmod, changefreq: 'monthly', priority: '0.80' },
    { loc: `${baseUrl}/faq/`, lastmod: defaultLastmod, changefreq: 'monthly', priority: '0.80' },
    { loc: `${baseUrl}/about/`, lastmod: defaultLastmod, changefreq: 'monthly', priority: '0.60' },
    { loc: `${baseUrl}/knowledge/`, lastmod: defaultLastmod, changefreq: 'weekly', priority: '0.85' },
    ...KNOWLEDGE_CATEGORIES.map((cat) => ({
      loc: `${baseUrl}/knowledge/${cat.slug}/`,
      lastmod: defaultLastmod,
      changefreq: 'weekly',
      priority: '0.80',
    })),
    ...posts.map((post) => {
      const slug = post.id.split('/').pop();
      return {
        loc: `${baseUrl}/knowledge/${post.data.category}/${slug}/`,
        lastmod: post.data.updatedAt || defaultLastmod,
        changefreq: 'monthly',
        priority: '0.75',
      };
    }),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (item) => `  <url>
    <loc>${escapeXml(item.loc)}</loc>
    <lastmod>${escapeXml(item.lastmod)}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
