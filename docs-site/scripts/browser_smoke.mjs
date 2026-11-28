// Tests the built site with a system Chrome; no browser download is required.
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const executablePath = process.env.CHROME_PATH;
if (!executablePath) throw new Error('Set CHROME_PATH to an installed Chrome/Chromium executable.');
const origin = 'http://127.0.0.1:4356';
const base = process.env.DOCS_BASE ? '/' + process.env.DOCS_BASE.replace(/^\/+|\/+$/g, '') + '/' : '/';
const server = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'preview', '--host', '127.0.0.1', '--port', '4356'], {
  stdio: 'ignore', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
});
let browser;
try {
  let ready = false;
  for (let i = 0; i < 100 && !ready; i++) {
    if (server.exitCode !== null) throw new Error(`Preview exited: ${server.exitCode}`);
    try { ready = (await fetch(origin + base)).ok; } catch { /* server not ready */ }
    if (!ready) await new Promise(resolve => setTimeout(resolve, 100));
  }
  assert(ready, 'Preview did not start');
  browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(origin + base, { waitUntil: 'networkidle' });
  assert.match(await page.title(), /Tiny11/i);
  assert.equal(await page.locator('html').getAttribute('lang'), 'vi');
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  await page.getByRole('button', { name: 'Tìm kiếm' }).first().click();
  const dialog = page.getByRole('dialog', { name: 'Tìm kiếm' });
  await dialog.locator('.pagefind-ui__search-input').fill('Standard');
  await dialog.locator('.pagefind-ui__result-link').first().waitFor({ state: 'visible', timeout: 20000 });
  await page.keyboard.press('Escape');
  await page.getByRole('link', { name: 'Bắt đầu tại đây' }).click();
  assert.match(page.url(), /\/bat-dau\/tong-quan\//);
  assert.equal(errors.length, 0, `Browser errors: ${errors.join('; ')}`);
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await mobile.goto(`${origin}${base}bat-dau/tong-quan/`, { waitUntil: 'networkidle' });
  await mobile.locator('button.sl-menu-button').click();
  await mobile.locator('#starlight__sidebar a[href$="/bat-dau/chon-profile/"]').first().waitFor({ state: 'visible' });
  const dimensions = await mobile.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
  assert(dimensions.scroll <= dimensions.width + 1, `Mobile horizontal overflow: ${JSON.stringify(dimensions)}`);
  console.log('Desktop navigation, Vietnamese search, dark theme and mobile menu: passed.');
} finally {
  if (browser) await browser.close();
  server.kill('SIGTERM');
}
