import { chromium } from 'playwright-core';
import { execSync, spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SCREENSHOT_DIR = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\c1c823d5-3758-418a-9f2e-ed9f56bcdd41\\screenshots';
const PREVIEW_URL = 'http://localhost:4188';

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

function rectsOverlap(a, b, pad = 2) {
  return !(
    a.right - pad <= b.left ||
    a.left + pad >= b.right ||
    a.bottom - pad <= b.top ||
    a.top + pad >= b.bottom
  );
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Server did not start at ${url} within ${timeoutMs}ms`);
}

async function run() {
  await fs.mkdir(SCREENSHOT_DIR, { recursive: true });

  const server = spawn('npx', ['vite', 'preview', '--port', '4188', '--strictPort'], {
    stdio: 'pipe',
    shell: true
  });

  let browser;
  try {
    await waitForServer(PREVIEW_URL);
    console.log('Preview server ready at', PREVIEW_URL);

    const manifestRes = await fetch(`${PREVIEW_URL}/manifest.webmanifest`);
    assert(manifestRes.status === 200, `manifest.webmanifest status ${manifestRes.status}`);
    const swRes = await fetch(`${PREVIEW_URL}/sw.js`);
    assert(swRes.status === 200, `sw.js status ${swRes.status}`);

    browser = await chromium.launch({
      channel: 'msedge',
      headless: true,
      args: ['--autoplay-policy=no-user-gesture-required']
    });

    const context = await browser.newContext({
      viewport: { width: 320, height: 550 },
      deviceScaleFactor: 2,
      acceptDownloads: true
    });
    const page = await context.newPage();

    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });
    page.on('pageerror', (err) => {
      errors.push(`pageerror: ${err.message}`);
    });
    page.on('requestfailed', (req) => {
      errors.push(`requestfailed: ${req.url()} (${req.failure()?.errorText})`);
    });
    page.on('response', (res) => {
      if (res.status() >= 400) errors.push(`HTTP ${res.status()}: ${res.url()}`);
    });

    await page.goto(PREVIEW_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);

    // 1. Viewport bounds & Welcome Intro check
    const dims = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      sh: document.documentElement.scrollHeight
    }));
    assert(dims.sw <= 320 && dims.sh <= 550, `Overflow: ${JSON.stringify(dims)}`);

    assert(await page.getByTestId('welcome-intro').isVisible(), 'Welcome intro did not render on initial load');
    const introBrokenImgs = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('[data-testid="welcome-intro"] img'))
        .filter((i) => !i.complete || i.naturalWidth === 0)
        .map((i) => i.getAttribute('src'));
    });
    assert(introBrokenImgs.length === 0, `Broken images in welcome intro: ${introBrokenImgs.join(', ')}`);

    // Verify ZERO-CLICK automatic BGM start right on page load!
    const zeroClickAudio = await page.evaluate(() => window.__COLES_CAFE_DIAG__().audio);
    assert(
      zeroClickAudio.initialized &&
        zeroClickAudio.state === 'running' &&
        zeroClickAudio.bgmRunning &&
        zeroClickAudio.scheduledBeats >= 1,
      `BGM did not auto-start without clicking: ${JSON.stringify(zeroClickAudio)}`
    );

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '16-welcome-intro.png') });

    // Pick mood on intro & click Open Cole's Cafe -> verify instant audio unlock & phone-audible gains
    await page.getByTestId('intro-mood-cozy').click();
    await page.getByTestId('btn-enter-cafe').click();
    await page.waitForTimeout(420);
    assert(!(await page.getByTestId('welcome-intro').isVisible()), 'Welcome intro did not dismiss after entering');

    const audioDiag = await page.evaluate(() => window.__COLES_CAFE_DIAG__().audio);
    assert(audioDiag.initialized && audioDiag.state === 'running', `Audio failed to unlock on enter: ${JSON.stringify(audioDiag)}`);
    assert(audioDiag.bgmRunning && audioDiag.scheduledBeats >= 1, `BGM scheduler did not start immediately: ${JSON.stringify(audioDiag)}`);
    assert(
      audioDiag.effectiveGains.bgm >= 0.35 && audioDiag.effectiveGains.sfx >= 0.6,
      `Effective gains too quiet for phone speakers: ${JSON.stringify(audioDiag.effectiveGains)}`
    );

    // 2. Iterate all 6 menu tabs and verify all 43 dish sprites load cleanly
    const tabIds = ['bakery', 'breads', 'pinoy', 'desserts', 'drinks', 'fruit'];
    let totalDishesSeen = 0;
    for (const tabId of tabIds) {
      await page.getByTestId(`tab-${tabId}`).click();
      await page.waitForTimeout(120);
      const tabReport = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('[data-testid^="dish-btn-"] img'));
        const broken = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src'));
        return { count: imgs.length, broken };
      });
      assert(tabReport.broken.length === 0, `Broken dish sprites in ${tabId}: ${tabReport.broken.join(', ')}`);
      totalDishesSeen += tabReport.count;
    }
    assert(totalDishesSeen === 43, `Expected 43 total dishes across 6 tabs, found ${totalDishesSeen}`);

    // Capture 6-tab expanded menu screenshot on Pinoy tab
    await page.getByTestId('tab-pinoy').click();
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '15-expanded-menu-6tabs.png') });

    // 3. Test Wall Polaroids + Polaroid Zoom Modal
    await page.getByTestId('wall-polaroid-cole-1').click();
    await page.waitForTimeout(200);
    assert(await page.getByTestId('polaroid-modal').isVisible(), 'Polaroid zoom modal did not open');
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '11-polaroid-zoom.png') });
    await page.getByTestId('btn-close-polaroid').click();

    // 4. Test Overthinking -> Worry Pop Clouds (verify bounds, non-overlap, pop & reassurance)
    await page.getByTestId('btn-dogs-mood').click();
    await page.getByTestId('select-mood-overthinking').click();
    await page.getByTestId('btn-close-dogs-drawer').click();
    await page.waitForTimeout(200);

    // Pet dog so speech bubble is also visible simultaneously for pairwise non-overlap check
    await page.getByTestId('dog-barista').click();
    await page.waitForTimeout(180);

    const overlapReport = await page.evaluate(() => {
      const box = (tid) => {
        const el = document.querySelector(`[data-testid="${tid}"]`);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
      };
      return {
        jar: box('star-jar'),
        dish: box('dish-stage'),
        dog: box('dog-barista'),
        polaroids: box('polaroid-wall'),
        clouds: box('worry-clouds-zone'),
        speech: box('dog-speech')
      };
    });

    const pairs = [
      ['jar', 'dish'],
      ['dish', 'dog'],
      ['polaroids', 'clouds'],
      ['polaroids', 'dish'],
      ['polaroids', 'speech'],
      ['clouds', 'speech']
    ];
    for (const [a, b] of pairs) {
      assert(!rectsOverlap(overlapReport[a], overlapReport[b], 1), `Overlap between ${a} and ${b}: ${JSON.stringify(overlapReport)}`);
    }

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '13-overthinking-worry-clouds.png') });

    // Pop first worry cloud and verify speech reassurance appears
    const firstCloud = page.locator('[data-testid^="worry-cloud-"]').first();
    await firstCloud.click({ force: true });
    await page.waitForTimeout(200);
    assert(await page.getByTestId('dog-speech').isVisible(), 'Dog reassurance speech did not appear after popping worry cloud');

    // 5. Seed 8 stars in localStorage and reload to verify Star Jar zero-overlap + real on-dish toppings
    await page.evaluate(() => {
      localStorage.setItem(
        'coles_cafe_save_v1',
        JSON.stringify({
          stars: 8,
          orderCount: 8,
          dog: 'golden',
          hat: 'berry',
          mood: 'sweet',
          keepsakes: []
        })
      );
    });
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    await page.getByTestId('btn-enter-cafe').click();
    await page.waitForTimeout(250);

    const jarBoundsCheck = await page.evaluate(() => {
      const glass = document.querySelector('[data-testid="star-jar-glass"]').getBoundingClientRect();
      const stars = Array.from(document.querySelectorAll('[data-testid="jar-star-item"], [data-testid="jar-star-extra"]'));
      const bad = stars.filter((el) => {
        const r = el.getBoundingClientRect();
        return r.top < glass.top || r.bottom > glass.bottom || r.left < glass.left || r.right > glass.right;
      });
      return { count: stars.length, badCount: bad.length };
    });
    assert(jarBoundsCheck.count >= 7 && jarBoundsCheck.badCount === 0, `Star Jar overflowed glass: ${JSON.stringify(jarBoundsCheck)}`);

    // Make Mango Graham with real illustrated toppings (zero circular emoji badges!)
    await page.getByTestId('tab-pinoy').click();
    await page.getByTestId('dish-btn-graham').click();
    await page.getByTestId('btn-start-making').click();
    await page.getByTestId('btn-tap-25').click();
    await page.getByTestId('btn-tap-25').click();
    await page.getByTestId('topping-mango').click();
    await page.getByTestId('topping-graham').click();
    await page.getByTestId('topping-cream').click();
    await page.getByTestId('topping-chocolates').click();
    await page.waitForTimeout(250);

    const onDishCount = await page.locator('[data-testid^="on-dish-topping-"]').count();
    assert(onDishCount === 4, `Expected 4 real on-dish toppings, got ${onDishCount}`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '14-star-jar-8stars-and-real-toppings.png') });

    // Serve and test PNG download
    await page.getByTestId('btn-serve').click();
    await page.waitForTimeout(250);
    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('btn-save-png').click();
    const download = await downloadPromise;
    const savedPngPath = path.join(SCREENSHOT_DIR, '08-exported-receipt-card.png');
    await download.saveAs(savedPngPath);
    const pngMeta = await sharp(savedPngPath).metadata();
    assert(pngMeta.width === 900 && pngMeta.height === 1200, `Unexpected PNG size: ${pngMeta.width}x${pngMeta.height}`);
    await page.getByTestId('btn-new-treat').click();

    // 6. Keepsake Notebook -> Cole's Polaroids tab
    await page.getByTestId('btn-notebook').click();
    await page.getByTestId('notebook-tab-photos').click();
    await page.waitForTimeout(250);
    const photoImgsBroken = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('[data-testid="drawer-notebook"] img'))
        .filter((i) => !i.complete || i.naturalWidth === 0)
        .map((i) => i.getAttribute('src'));
    });
    assert(photoImgsBroken.length === 0, `Broken Cole photos in Notebook: ${photoImgsBroken.join(', ')}`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '12-notebook-polaroids.png') });
    await page.getByTestId('btn-close-notebook').click();

    assert(errors.length === 0, `Runtime errors detected:\n${errors.join('\n')}`);
    console.log('ALL V2 LIVE PLAYWRIGHT CHECKS PASSED SUCCESSFULLY! (43 dishes, 3 Polaroids, 8-star Jar, Worry Clouds, Real Toppings)');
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
