import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  headless: true,
  args: ['--disable-gpu'],
});
const page = await browser.newPage();
page.on('console', (m) => console.log('[console]', m.type(), m.text()));
page.on('pageerror', (e) => console.log('[pageerror]', String(e)));
await page.setViewport({ width: 1440, height: 1000 });
await page.goto('http://localhost:4321/', { waitUntil: 'networkidle0' });
await new Promise((r) => setTimeout(r, 800));

const diag = await page.evaluate(() => ({
  coarse: matchMedia('(pointer: coarse)').matches,
  fine: matchMedia('(pointer: fine)').matches,
  reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
  rows: document.querySelectorAll('[data-preview-index]').length,
  panel: !!document.getElementById('work-preview'),
  canvas: !!document.getElementById('work-preview-canvas'),
  section: !!document.getElementById('work'),
  tlAnimationName: getComputedStyle(document.querySelector('.timeline-line')).animationName,
  tlTimeline: (() => { try { return String(document.querySelector('.timeline-line').computedStyleMap?.().get('animation-timeline')) } catch { return 'n/a' } })(),
  supportsView: CSS.supports('animation-timeline: view()'),
}));
console.log(JSON.stringify(diag, null, 2));

// manual pointerenter dispatch
const r = await page.evaluate(() => {
  const row = document.querySelector('[data-preview-index="1"]');
  const panel = document.getElementById('work-preview');
  row.dispatchEvent(new PointerEvent('pointerenter', { clientX: 500, clientY: 400, bubbles: false }));
  return { open: panel.classList.contains('is-open'), name: document.getElementById('work-preview-name').textContent };
});
console.log('after manual enter:', JSON.stringify(r));

// timeline after scroll
await page.evaluate(() => document.getElementById('experience').scrollIntoView());
await new Promise((r2) => setTimeout(r2, 500));
const tl = await page.evaluate(() => ({
  transform: getComputedStyle(document.querySelector('.timeline-line')).transform,
  animationName: getComputedStyle(document.querySelector('.timeline-line')).animationName,
}));
console.log('timeline:', JSON.stringify(tl));
await browser.close();
