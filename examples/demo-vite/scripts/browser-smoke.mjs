import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const url = process.env.DEMO_URL ?? 'http://127.0.0.1:4173/';
const browser = await chromium.launch({ headless: true });
try {
  for (const width of [1280, 430]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (let attempt = 0; ; attempt++) {
      try { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 5000 }); break; }
      catch (error) { if (attempt === 19) throw error; await new Promise(resolve => setTimeout(resolve, 500)); }
    }
    const card = name => page.locator('article.demo-card').filter({ has: page.getByRole('heading', { name, exact: true }) });
    const revenue = card('Revenue overview');
    await revenue.locator('svg circle').first().waitFor();
    const alignment = await revenue.evaluate(root => {
      const groups = [...root.querySelectorAll('button[data-tooltip]')].map(button => button.parentElement);
      const unique = [...new Set(groups)];
      const points = [...root.querySelectorAll('svg circle')];
      return unique.map((group, index) => {
        const bounds = group.getBoundingClientRect();
        const point = points[index].getBoundingClientRect();
        return Math.abs(bounds.x + bounds.width / 2 - point.x - point.width / 2);
      });
    });
    assert.equal(alignment.length, 6);
    assert.ok(alignment.every(delta => delta < 2), 'Bar and line centers differ: ' + alignment);
    const bar = revenue.locator('button[data-tooltip]').first();
    await bar.focus();
    const tooltip = revenue.getByRole('status');
    await tooltip.waitFor({ state: 'visible' });
    assert.match(await tooltip.textContent(), /Jan.*Revenue.*120/);
    const tooltipBounds = await tooltip.boundingBox();
    const parentBounds = await tooltip.evaluate(el => {
      const r = el.parentElement.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height };
    });
    assert.ok(tooltipBounds.x >= parentBounds.x - 1 && tooltipBounds.x + tooltipBounds.width <= parentBounds.x + parentBounds.width + 1, 'Tooltip exceeds horizontal plot bounds');
    await bar.evaluate(el => el.blur());
    await tooltip.waitFor({ state: 'hidden' });

    const pie = card('Traffic distribution');
    const slice = pie.locator('svg path[tabindex="0"]').first();
    await slice.focus();
    await pie.getByRole('status').waitFor({ state: 'visible' });
    assert.match(await pie.getByRole('status').textContent(), /Search: 45%/);
    const focus = await slice.evaluate(el => {
      const css = getComputedStyle(el);
      return { outline: css.outlineStyle, strokeWidth: parseFloat(css.strokeWidth) };
    });
    assert.equal(focus.outline, 'none');
    assert.ok(focus.strokeWidth >= 3, 'Pie focus must follow its SVG path');

    const horizontal = card('Acquisition channels');
    await horizontal.locator('button[data-tooltip]').first().focus();
    await horizontal.getByRole('status').waitFor({ state: 'visible' });
    assert.match(await horizontal.getByRole('status').textContent(), /Search.*78/);
    const radar = card('Product scorecard');
    await radar.locator('svg circle[tabindex="0"]').first().focus();
    await radar.getByRole('status').waitFor({ state: 'visible' });
    assert.match(await radar.getByRole('status').textContent(), /Current.*Speed.*8/);
    const search = page.getByRole('searchbox', { name: 'Search examples' });
    await search.fill('Net cash flow');
    assert.equal(await page.locator('article.demo-card').count(), 1);
    assert.equal(await card('Net cash flow').locator('button[data-tooltip]').count(), 6);
    await search.fill('no-example-match');
    await page.getByText('No matching examples').waitFor();
    await page.getByRole('button', { name: 'Reset filters' }).click();
    assert.equal(await page.locator('article.demo-card').count(), 22);
    await page.getByRole('button', { name: /^Pie & donut/ }).click();
    assert.equal(await page.locator('article.demo-card').count(), 6);
    assert.equal(await card('Small segments').locator('svg path[tabindex="0"]').count(), 4);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'Gallery must not overflow horizontally');
    assert.deepEqual(errors, [], 'Unexpected browser runtime errors');
    console.log('Demo smoke test passed at ' + width + 'px');
    await page.close();
  }
} finally {
  await browser.close();
}
