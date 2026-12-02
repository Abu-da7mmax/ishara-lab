import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const base = 'http://127.0.0.1:8000/';
const server = spawn('python', ['-m', 'http.server', '8000', '--bind', '127.0.0.1'], {
  stdio: 'ignore',
});
let browser;

async function assertPlot(page, selector) {
  await page.waitForFunction((id) => {
    const canvas = document.querySelector(id);
    if (!canvas?.width || !canvas.height) return false;
    const pixels = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
    return pixels.some((value, index) => index % 4 === 3 && value > 0);
  }, selector);
  const bounds = await page.locator(selector).boundingBox();
  assert.ok(bounds && bounds.width > 110 && bounds.height > 110 && bounds.x >= -1);
  assert.ok(bounds.x + bounds.width <= 391, selector + ' exceeds mobile viewport');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
}

try {
  let ready = false;
  for (let attempt = 0; attempt < 30; attempt++) {
    if (server.exitCode !== null) throw new Error('Local HTTP server exited');
    if (await fetch(base).then(response => response.ok).catch(() => false)) {
      ready = true;
      break;
    }
    await delay(100);
  }
  assert.ok(ready, 'Local HTTP server did not start');
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base);
  for (const language of ['en', 'ar']) {
    if (language === 'ar') await page.locator('#language').click();
    await page.waitForFunction(lang => document.documentElement.lang === lang, language);
    const detective = page.getByRole('button', { name: /Signal detective|محقق الإشارات/i });
    await detective.waitFor();
    await page.locator('[data-view="lab"]').click();
    await assertPlot(page, '#signal');
    await page.getByRole('button', { name: /BPSK/ }).click();
    await page.locator('button[onclick="runBpsk()"]').click();
    await assertPlot(page, '#berCanvas');
    await detective.click();
    await assertPlot(page, '#detectivePlot');
  }
  assert.deepEqual(errors, []);
} finally {
  try {
    await browser?.close();
  } finally {
    server.kill();
  }
}
