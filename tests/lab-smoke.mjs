import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const base = process.env.ISHARA_BASE_URL || 'http://127.0.0.1:8000/';
const server = process.env.ISHARA_BASE_URL ? null : spawn('python', ['-m', 'http.server', '8000', '--bind', '127.0.0.1'], {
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
    if (server && server.exitCode !== null) throw new Error('Local HTTP server exited');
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
  page.on('pageerror', error => {errors.push(error.message);console.error('Browser error:',error.message)});
  await page.goto(base);
  for (const language of ['en', 'ar']) {
    if (language === 'ar') await page.locator('#language').click();
    await page.waitForFunction(lang => document.documentElement.lang === lang, language);
    const detective = page.getByRole('button', { name: /Signal detective|محقق الإشارات/i });
    await detective.waitFor();
    console.log('Testing language:',language);
    await page.locator('[data-view="lab"]').click();
    await page.locator('button[onclick="labMode=\'signal\';renderLab()"]').click();
    await assertPlot(page, '#signal');
    await page.locator('#f').evaluate(el=>{el.value=8;el.dispatchEvent(new Event('input'))});
    await page.locator('#fs').evaluate(el=>{el.value=10;el.dispatchEvent(new Event('input'))});
    assert.match(await page.locator('#signalReadout').textContent(),/2\.0 Hz/);
    await page.locator('#duration').evaluate(el=>{el.value=2;el.dispatchEvent(new Event('input'))});
    await page.locator('#refToggle').uncheck();
    await page.locator('button[onclick="params=defaultSignalParams();renderLab()"]').click();
    assert.equal(await page.locator('#duration').inputValue(),'1');
    assert.equal(await page.locator('#refToggle').isChecked(),true);
    await page.getByRole('button', { name: /BPSK/ }).click();
    await page.locator('#eb').evaluate(el=>{el.value=4;el.dispatchEvent(new Event('input'))});
    await page.locator('button[onclick="runBpsk()"]').click();
    await assertPlot(page, '#berCanvas');
    await page.locator('#eb').evaluate(el=>{el.value=10;el.dispatchEvent(new Event('input'))});
    assert.equal(await page.locator('#bpskStatus').isVisible(),true);
    assert.match(await page.locator('#bpskRunSettings').textContent(),/4 dB/);
    await page.locator('button[onclick="runBpsk()"]').click();
    assert.equal(await page.locator('#bpskStatus').isVisible(),false);
    await page.getByRole('button',{name:'OFDM',exact:true}).click();
    await page.locator('#ofdmReset').click();
    await page.locator('#ofdmRun').click();
    await assertPlot(page,'#ofdmTime');await assertPlot(page,'#ofdmConstellation');
    const numerical=await page.evaluate(()=>({good:ofdmSimulate({N:16,cp:4,delay:3,echo:.5,snr:null}),bad:ofdmSimulate({N:16,cp:0,delay:6,echo:.75,snr:null})}));
    assert.equal(numerical.good.errors,0);assert.ok(numerical.good.evm<1e-10);assert.ok(numerical.bad.evm>.01);
    await page.locator('#ofdm-cp').selectOption('2');assert.equal(await page.locator('#ofdmStatus').isVisible(),true);
    await detective.click();
    await assertPlot(page, '#detectivePlot');
    await page.locator('[data-case="1"]').click();await page.locator('[data-answer="0"]').click();
    await page.locator('[data-answer="1"]').click();assert.match(await page.locator('[data-case="1"]').textContent(),/✓/);
    await page.locator('[data-view="learn"]').click();
    await page.locator('#jump').selectOption('16');
    assert.equal(await page.locator('#quizForm fieldset').count(),4);
    await page.locator('#note').fill('QA bilingual OFDM note');
    await page.evaluate(()=>{for(let i=0;i<lessons[current].quiz.length;i++){const q=lessons[current].quiz[i];document.querySelector('input[name="q'+i+'"][value="'+q[2]+'"]').click()}});
    await page.locator('#quizForm button[type="submit"]').click();
    assert.match(await page.locator('#feedback h3').textContent(),/4 \/ 4/);
    assert.match(await page.locator('#lessonList .lesson-item').nth(16).textContent(),/✓/);
    await page.locator('#theme').click();
    await page.locator('[data-view="dashboard"]').click();assert.match(await page.locator('.experiment-table').textContent(),/OFDM/);
    const downloadPromise=page.waitForEvent('download');
    await page.locator('button[onclick*="ishara-backup.json"]').click();
    const downloaded=await downloadPromise;
    const stream=await downloaded.createReadStream();const chunks=[];for await(const chunk of stream)chunks.push(chunk);
    const backup=Buffer.concat(chunks).toString('utf8');
    assert.ok(JSON.parse(backup).detective.includes(1));
    page.once('dialog',dialog=>dialog.accept());
    await page.locator('#importFile').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:Buffer.from(backup)});
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem('ishara-progress-v1')).notes[16]==='QA bilingual OFDM note');
    await page.locator('[data-view="learn"]').click();assert.equal(await page.locator('#note').inputValue(),'QA bilingual OFDM note');
    await page.locator('[data-view="lab"]').click();await page.getByRole('button',{name:'OFDM',exact:true}).click();await page.locator('#ofdm-cp').selectOption('2');
    await page.locator('#language').click();await page.waitForFunction(lang=>document.documentElement.lang===lang,language==='en'?'ar':'en');
    await page.locator('#ofdm-cp').waitFor();assert.equal(await page.locator('#ofdm-cp').inputValue(),'2');
    await page.locator('#language').click();await page.waitForFunction(lang=>document.documentElement.lang===lang,language);
    await page.locator('#ofdm-cp').waitFor();
    assert.equal(await page.locator('#ofdm-cp').inputValue(),'2');
    console.log('Passed language:',language);
  }
  assert.deepEqual(errors, []);
} finally {
  try {
    await browser?.close();
  } finally {
    server?.kill();
  }
}
