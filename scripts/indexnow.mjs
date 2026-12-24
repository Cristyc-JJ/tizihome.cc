import fs from 'node:fs';
import path from 'node:path';

const HOST = 'tizihome.cc';
const KEY = '45a668041c594fa5aa2fca9d7d679ba6';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const SITEMAP_PATH = path.resolve('dist/sitemap.xml');

function extractUrls(xml) {
  const urls = new Set();
  for (const match of xml.matchAll(/<loc>\s*(https?:\/\/[^<\s]+)\s*<\/loc>/gi)) {
    urls.add(match[1]);
  }
  return [...urls];
}

async function verifyKeyLocation() {
  const res = await fetch(KEY_LOCATION, {
    headers: { 'User-Agent': 'tizihome-indexnow/1.0' },
  });
  const text = (await res.text()).trim();
  if (!res.ok) {
    throw new Error(`Key verification URL returned HTTP ${res.status}: ${KEY_LOCATION}`);
  }
  if (text !== KEY) {
    throw new Error(`Key mismatch at ${KEY_LOCATION}: expected "${KEY}", got "${text}"`);
  }
  console.log(`[OK] Verified key file: ${KEY_LOCATION} (HTTP ${res.status})`);
}

async function main() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    throw new Error(`Missing ${SITEMAP_PATH}. Run "npm run build" first.`);
  }

  const xml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
  const urlList = extractUrls(xml);
  if (urlList.length === 0) {
    throw new Error('No URLs found in dist/sitemap.xml');
  }

  await verifyKeyLocation();

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`Submitting ${urlList.length} URL(s) to ${ENDPOINT} ...`);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const body = await res.text();
  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
  if (body) console.log(`Response body: ${body}`);

  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow submission failed with HTTP ${res.status}`);
  }

  console.log(`[SUCCESS] Submitted ${urlList.length} URL(s) via IndexNow.`);
}

main().catch((err) => {
  console.error('[ERROR]', err.message);
  process.exit(1);
});
