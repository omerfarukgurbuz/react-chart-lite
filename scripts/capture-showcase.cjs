const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async () => {
  const target = path.resolve(__dirname, '../docs/showcase');
  fs.mkdirSync(target, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1240, height: 1000 }, deviceScaleFactor: 2 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto(process.env.SHOWCASE_URL || 'http://localhost:5173/showcase.html', { waitUntil: 'networkidle' });
    if (!response?.ok()) throw new Error('Showcase HTTP ' + response?.status());
    await page.locator('[data-chart="vertical"] svg circle').first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    if (errors.length) throw new Error(errors.join('\n'));
    await page.locator('.showcase').screenshot({ path: path.join(target, 'overview.png'), animations: 'disabled' });
    for (const name of ['vertical', 'horizontal', 'pie', 'radar']) {
      await page.locator('[data-chart="' + name + '"]').screenshot({ path: path.join(target, name + '.png'), animations: 'disabled' });
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
