import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('C:/Users/Administrator/.gemini/antigravity/brain/964d0196-26cb-44c0-9137-9372e6872e27/screenshots');
fs.mkdirSync(outDir, { recursive: true });

const baseUrl = 'http://localhost:4321';

const browser = await chromium.launch({
  channel: 'msedge',
  headless: true,
});

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  // 1 & 2 & 3: Homepage Hero, Nav, Brand Cards
  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(outDir, '01-homepage-hero.png'), fullPage: false });

  const headerEl = page.locator('header.site-header');
  await headerEl.screenshot({ path: path.join(outDir, '02-navigation.png') });

  const heroCardsEl = page.locator('.hero-brand-strip');
  await heroCardsEl.screenshot({ path: path.join(outDir, '03-brand-recommendation.png') });

  // 4: Quick Decision Area
  const decisionEl = page.locator('#quick-decision .decision-box');
  await decisionEl.scrollIntoViewIfNeeded();
  await decisionEl.screenshot({ path: path.join(outDir, '04-quick-decision.png') });

  // 5: 12 Brand Logos Showcase
  const brandsOverview = page.locator('#brands-overview');
  await brandsOverview.scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(outDir, '05-12-brand-logos.png'), fullPage: false });

  // 6: Brand Database Page
  await page.goto(`${baseUrl}/brands/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(outDir, '06-brand-database.png'), fullPage: false });

  // 7: EdgeNova Detail Page
  await page.goto(`${baseUrl}/brands/bianyuanjiedian/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(outDir, '07-bianyuanjiedian-detail.png'), fullPage: false });

  // 8: Other Brand Detail Page (jilianyun)
  await page.goto(`${baseUrl}/brands/jilianyun/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(outDir, '08-other-brand-detail.png'), fullPage: false });

  // 9: Mobile View + Overflow Audit across breakpoints
  const widths = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
  const overflowResults = [];
  for (const w of widths) {
    await page.setViewportSize({ width: w, height: 844 });
    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
    }));
    overflowResults.push({ width: w, ...overflow });
    if (w === 390) {
      await page.screenshot({ path: path.join(outDir, '09-mobile-view.png'), fullPage: false });
    }
  }

  console.log('Overflow check:', JSON.stringify(overflowResults));
  const anyOverflow = overflowResults.some((r) => r.hasOverflow);
  if (anyOverflow) {
    console.error('MOBILE OVERFLOW DETECTED!');
    process.exitCode = 1;
  } else {
    console.log('All 10 viewports passed with 0 horizontal overflow!');
  }
} finally {
  await browser.close();
}
