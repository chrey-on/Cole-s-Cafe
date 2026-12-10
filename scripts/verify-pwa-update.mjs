import { chromium } from 'playwright-core';
import { execSync, spawn } from 'node:child_process';
import net from 'node:net';

const PREVIEW_URL = 'http://127.0.0.1:4188';

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

function waitForPort(port, timeoutMs = 15000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const attempt = () => {
      const sock = net.createConnection(port, '127.0.0.1');
      sock.on('connect', () => {
        sock.destroy();
        resolve();
      });
      sock.on('error', () => {
        sock.destroy();
        if (Date.now() - start > timeoutMs) {
          reject(new Error(`Timeout waiting for port ${port}`));
        } else {
          setTimeout(attempt, 200);
        }
      });
    };
    attempt();
  });
}

async function run() {
  const server = spawn(
    process.execPath,
    ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4188', '--strictPort'],
    {
      stdio: ['ignore', 'pipe', 'pipe']
    }
  );

  let browser;
  try {
    await waitForPort(4188);
    browser = await chromium.launch({
      channel: 'msedge',
      headless: true,
      args: ['--autoplay-policy=no-user-gesture-required']
    });

    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      serviceWorkers: 'allow'
    });
    const page = await context.newPage();

    const errors = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });
    page.on('requestfailed', (req) => {
      errors.push(`requestfailed: ${req.url()} (${req.failure()?.errorText})`);
    });
    page.on('response', (res) => {
      if (res.status() >= 400) errors.push(`HTTP ${res.status()}: ${res.url()}`);
    });

    // 1. Seed simulated installed v5 state on static manifest URL (no SW JS race)
    await page.goto(`${PREVIEW_URL}/manifest.webmanifest`, { waitUntil: 'domcontentloaded' });
    await page.evaluate(async () => {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      const oldCache = await caches.open('coles-cafe-v7');
      await oldCache.put('./', new Response('old-v7-html'));
      localStorage.setItem(
        'coles_cafe_save_v1',
        JSON.stringify({
          stars: 7,
          orderCount: 7,
          dog: 'golden',
          hat: 'bow',
          mood: 'cozy',
          keepsakes: [
            {
              id: 'legacy-1',
              dishName: 'Mango Graham',
              dogName: 'Sunny',
              note: 'Old v5 keepsake preserved!',
              isGolden: false,
              starred: true,
              dateLabel: 'Dec 5'
            }
          ]
        })
      );
    });

    // 2. Navigate to app so v6 SW installs, activates, purges v5, and claims clients
    await page.goto(`${PREVIEW_URL}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1400);

    const cachesList = await page.evaluate(async () => {
      const reg = await navigator.serviceWorker.ready;
      return {
        active: Boolean(reg.active),
        controlled: Boolean(navigator.serviceWorker.controller),
        keys: await caches.keys()
      };
    });
    assert(cachesList.active && cachesList.controlled, `Service Worker not controlling page: ${JSON.stringify(cachesList)}`);
    assert(
      cachesList.keys.includes('coles-cafe-v8') && !cachesList.keys.includes('coles-cafe-v7'),
      `Expected only coles-cafe-v8 cache, got: ${JSON.stringify(cachesList.keys)}`
    );

    // Dismiss intro and verify preserved v5 progress + "Say hi to Ian!" prompt pill
    await page.getByTestId('btn-enter-cafe').click();
    await page.waitForTimeout(250);

    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('coles_cafe_save_v1')));
    assert(saved.stars === 7 && saved.dog === 'golden' && saved.keepsakes.length === 1, 'v5 progress was not preserved');
    assert(await page.getByTestId('btn-meet-ian-pill').isVisible(), 'Say hi to Ian! pill not shown for returning v5 user');

    // Click "Say hi to Ian!" -> switches to Ian & plays voice
    await page.getByTestId('btn-meet-ian-pill').click();
    await page.waitForTimeout(200);
    const diagAfterMeet = await page.evaluate(() => window.__COLES_CAFE_DIAG__());
    assert(diagAfterMeet.activeDogId === 'ian' && diagAfterMeet.voice.totalPlays === 1, 'Meet Ian pill did not switch & play voice');

    // 3. Test 100% OFFLINE reload + offline voice playback!
    await context.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.getByTestId('welcome-intro').waitFor({ state: 'visible', timeout: 6000 });
    await page.getByTestId('btn-enter-cafe').click();
    await page.waitForTimeout(300);

    const offlineImgs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img')).filter((i) => !i.complete || i.naturalWidth === 0).length
    );
    assert(offlineImgs === 0, `Found ${offlineImgs} broken images in offline mode`);

    // Tap Ian offline and verify cached voice clip plays
    await page.getByTestId('dog-barista').click();
    await page.waitForTimeout(200);
    const offlineDiag = await page.evaluate(() => window.__COLES_CAFE_DIAG__());
    assert(offlineDiag.voice.totalPlays >= 1, `Offline Ian voice tap failed: ${JSON.stringify(offlineDiag.voice)}`);

    await context.setOffline(false);
    assert(errors.length === 0, `Errors during PWA update/offline test:\n${errors.join('\n')}`);
    console.log('PWA UPDATE & OFFLINE BOOT VERIFICATION PASSED:', {
      caches: cachesList.keys,
      v5ProgressPreserved: true,
      offlineBootOk: true,
      offlineVoicePlayOk: true
    });
  } finally {
    if (browser) await browser.close();
    if (server.pid) {
      try {
        if (process.platform === 'win32') {
          execSync(`taskkill /F /T /PID ${server.pid}`, { stdio: 'ignore' });
        } else {
          server.kill('SIGTERM');
        }
      } catch {}
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
