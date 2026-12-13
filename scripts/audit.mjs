import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const kbDir = path.resolve('src/content/knowledge');

function walk(dir, ext) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, ext));
    else if (entry.name.endsWith(ext)) out.push(full);
  }
  return out;
}

let errors = 0;
function fail(msg) {
  console.error('[FAIL]', msg);
  errors++;
}

// 1. Check required build artifacts
for (const reqFile of ['robots.txt', 'rss.xml', 'sitemap.xml', 'sitemap-index.xml', 'sitemap.xsl', '404.html', 'pagefind/pagefind.js']) {
  if (!fs.existsSync(path.join(distDir, reqFile))) {
    fail(`Missing build artifact: dist/${reqFile}`);
  }
}

// 2. Check all HTML pages
const htmlFiles = walk(distDir, '.html').filter((f) => !f.includes(`${path.sep}pagefind${path.sep}`));
const titles = new Map();
const descriptions = new Map();

for (const file of htmlFiles) {
  const rel = '/' + path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf-8');

  const titleM = html.match(/<title>(.*?)<\/title>/is);
  if (!titleM || !titleM[1].trim()) fail(`Missing <title> in ${rel}`);
  else {
    const t = titleM[1].trim();
    if (titles.has(t)) fail(`Duplicate <title> "${t}" in ${rel} and ${titles.get(t)}`);
    titles.set(t, rel);
  }

  const descM = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descM || !descM[1].trim()) fail(`Missing meta description in ${rel}`);
  else {
    const d = descM[1].trim();
    if (descriptions.has(d) && !rel.endsWith('/404.html')) {
      fail(`Duplicate meta description in ${rel} and ${descriptions.get(d)}`);
    }
    descriptions.set(d, rel);
  }

  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) fail(`Expected exactly 1 <h1> in ${rel}, found ${h1Matches.length}`);

  if (!/<link\s+rel="canonical"\s+href="https:\/\/tizihome\.cc/i.test(html)) {
    fail(`Missing or invalid canonical in ${rel}`);
  }

  if (/好梯子|nicetizi\.mom/i.test(html)) {
    fail(`Legacy brand/domain reference found in ${rel}`);
  }

  if (!rel.endsWith('/404.html') && !/<meta\s+name="robots"\s+content="index,\s*follow"/i.test(html)) {
    fail(`Expected index, follow meta robots in ${rel}`);
  }

  // Validate JSON-LD
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      fail(`Invalid JSON-LD in ${rel}: ${e.message}`);
    }
  }

  // Check internal links
  if (!rel.endsWith('/404.html')) {
    const hrefs = [...html.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]);
    for (const h of hrefs) {
      if (h === '/' || h.startsWith('/pagefind/')) continue;
      const clean = h.replace(/^\//, '');
      const candidate1 = path.join(distDir, clean);
      const candidate2 = path.join(distDir, clean, 'index.html');
      if (!fs.existsSync(candidate1) && !fs.existsSync(candidate2)) {
        fail(`Broken internal link "${h}" in ${rel}`);
      }
    }
  }
}

// 3. Check 12 brands & logos
const brandSlugs = [
  'bianyuanjiedian', 'jilianyun', 'guangnianti', 'sujie', 'kuaili', 'kexinyun',
  'yunjiexian', 'dalaoyun', 'huanqiuti', 'shandianshu', 'liulianyun', 'shenxingjiasu',
];
for (const slug of brandSlugs) {
  const p = path.join(distDir, 'brands', slug, 'index.html');
  if (!fs.existsSync(p)) fail(`Missing brand page: /brands/${slug}/`);
  const logo = path.join(distDir, 'images', 'brands', `${slug}.webp`);
  if (!fs.existsSync(logo) || fs.statSync(logo).size === 0) {
    fail(`Missing or empty brand logo: /images/brands/${slug}.webp`);
  }
}

// 4. Check knowledge base CJK character count >= 3000
const mdFiles = walk(kbDir, '.md');
let shortArticles = [];
for (const md of mdFiles) {
  const raw = fs.readFileSync(md, 'utf-8');
  const body = raw.replace(/^---[\s\S]*?---/, '');
  const cjk = (body.match(/[\u4e00-\u9fff]/g) || []).length;
  if (cjk < 3000) {
    shortArticles.push({ file: path.relative(kbDir, md), cjk });
    fail(`Article under 3000 CJK chars (${cjk}): ${path.relative(kbDir, md)}`);
  }
}

console.log(`Checked ${htmlFiles.length} HTML pages, ${brandSlugs.length} brands, ${mdFiles.length} knowledge articles.`);

// 5. Check robots.txt & sitemap.xml
const robotsTxt = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf-8');
if (!robotsTxt.includes('Allow: /') || !robotsTxt.includes('Sitemap: https://tizihome.cc/sitemap.xml')) {
  fail('robots.txt does not allow crawling or has wrong Sitemap URL');
}
const sitemapXml = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf-8');
if (sitemapXml.includes('/404')) {
  fail('sitemap.xml must not include 404');
}
if (!sitemapXml.includes('/sitemap.xsl')) {
  fail('sitemap.xml missing XSL stylesheet');
}

// 6. Check orphan pages (every indexable route has >= 1 incoming internal link)
const inbound = new Set(['/']);
for (const file of htmlFiles) {
  const rel = '/' + path.relative(distDir, file).replace(/\\/g, '/');
  if (rel.endsWith('/404.html')) continue;
  const route = rel === '/index.html' ? '/' : rel.replace(/\/index\.html$/, '/');
  const html = fs.readFileSync(file, 'utf-8');
  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]);
  for (const h of hrefs) {
    const norm = h === '/' || h.endsWith('/') || h.includes('.') ? h : `${h}/`;
    if (norm !== route) inbound.add(norm);
  }
}
let orphanCount = 0;
for (const file of htmlFiles) {
  const rel = '/' + path.relative(distDir, file).replace(/\\/g, '/');
  if (rel.endsWith('/404.html')) continue;
  const route = rel === '/index.html' ? '/' : rel.replace(/\/index\.html$/, '/');
  if (!inbound.has(route)) {
    orphanCount++;
    fail(`Orphan page with 0 inbound links: ${route}`);
  }
}
console.log(`Orphan pages: ${orphanCount}`);

if (errors > 0) {
  console.error(`Audit FAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log('Audit PASSED with 0 errors!');
