// Screenshot/debug harness: drives local Edge via puppeteer-core.
// Usage: node scripts/shots.mjs [url]
import puppeteer from 'puppeteer-core';

const url = process.argv[2] ?? 'http://localhost:4321/';
const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  headless: true,
  args: ['--disable-gpu', '--hide-scrollbars'],
});

const page = await browser.newPage();
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));

await page.setViewport({ width: 1440, height: 1000 });
await page.goto(url, { waitUntil: 'networkidle0' });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await new Promise((r) => setTimeout(r, 1200));
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 400));

const stats = await page.evaluate(() => ({
  reveals: document.querySelectorAll('.reveal').length,
  visible: document.querySelectorAll('.reveal.is-visible').length,
  sections: [...document.querySelectorAll('section')].map((s) => s.id),
  bodyHeight: document.body.scrollHeight,
}));
console.log('stats:', JSON.stringify(stats));
console.log('console errors:', errors.length ? errors : 'none');

await page.screenshot({ path: '.shots/pptr-full.png', fullPage: true });
await page.setViewport({ width: 390, height: 844 });
await page.screenshot({ path: '.shots/pptr-mobile.png' });
await browser.close();
console.log('shots saved');
