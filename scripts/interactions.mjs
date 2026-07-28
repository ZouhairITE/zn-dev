// Interaction verification: char-dodge, marquee, magnetic, work preview, timeline.
import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  headless: true,
  args: ['--disable-gpu', '--hide-scrollbars'],
});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
await page.setViewport({ width: 1440, height: 1000 });
await page.goto('http://localhost:4321/', { waitUntil: 'networkidle0' });
await new Promise((r) => setTimeout(r, 1500));
const out = {};

// 1. Char dodge: move pointer over the name, expect transforms on chars
const nameBox = await (await page.$('#hero-name')).boundingBox();
await page.mouse.move(nameBox.x + nameBox.width * 0.3, nameBox.y + 60, { steps: 8 });
await new Promise((r) => setTimeout(r, 500));
out.charDodge = await page.evaluate(
  () => [...document.querySelectorAll('.hero-char')].filter((c) => c.style.transform).length,
);

// 2. Magnetic: hover near the CTA's edge, expect a pull transform
const cta = await page.$('[data-magnetic]');
const ctaBox = await cta.boundingBox();
await page.mouse.move(ctaBox.x + 8, ctaBox.y + ctaBox.height / 2, { steps: 5 });
await new Promise((r) => setTimeout(r, 400));
out.magnetic = await page.evaluate(
  () => document.querySelector('[data-magnetic]').style.transform || 'none',
);

// 3. Marquee: track transform should change over time
const m1 = await page.evaluate(() => document.querySelector('[data-marquee-track]').style.transform);
await new Promise((r) => setTimeout(r, 700));
const m2 = await page.evaluate(() => document.querySelector('[data-marquee-track]').style.transform);
out.marqueeMoves = m1 !== m2;

// 4. Work preview: scroll work into view, hover a row, expect is-open
await page.evaluate(() => document.getElementById('work').scrollIntoView({ block: 'start' }));
await new Promise((r) => setTimeout(r, 400));
const row = await page.$('[data-preview-index="1"]');
const rowBox = await row.boundingBox();
await page.mouse.move(rowBox.x + 300, rowBox.y + 40, { steps: 6 });
await new Promise((r) => setTimeout(r, 600));
out.previewOpen = await page.evaluate(() =>
  document.getElementById('work-preview').classList.contains('is-open'),
);
await page.screenshot({ path: '.shots/it-preview.png' });

// 5. Timeline: scroll experience into view, check line is partially drawn
await page.evaluate(() => document.getElementById('experience').scrollIntoView({ block: 'start' }));
await new Promise((r) => setTimeout(r, 300));
out.timelineTransform = await page.evaluate(
  () => document.querySelector('.timeline-line').style.transform || 'none',
);

// 6. Scramble: hover nav link mid-animation
await page.hover('nav [data-scramble]');
await new Promise((r) => setTimeout(r, 120));
out.scrambleMid = await page.evaluate(() => document.querySelector('nav [data-scramble]').textContent);
await new Promise((r) => setTimeout(r, 600));
out.scrambleDone = await page.evaluate(() => document.querySelector('nav [data-scramble]').textContent);

out.pageErrors = errors;
console.log(JSON.stringify(out, null, 2));
await browser.close();
