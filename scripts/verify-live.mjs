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

    // Check PWA endpoints
    const manifestRes = await fetch(`${PREVIEW_URL}/manifest.webmanifest`);
    assert(manifestRes.status === 200, `manifest.webmanifest status ${manifestRes.status}`);
    const swRes = await fetch(`${PREVIEW_URL}/sw.js`);
    assert(swRes.status === 200, `sw.js status ${swRes.status}`);

    browser = await chromium.launch({
      channel: 'msedge',
      headless: true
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

    // 1. Check viewport & scroll bounds
    const dims = await page.evaluate(() => {
      const offenders = Array.from(document.querySelectorAll('*'))
        .map((el) => ({ tag: el.tagName, cls: el.className, r: el.getBoundingClientRect() }))
        .filter((x) => x.r.right > 320.5 || x.r.bottom > 550.5)
        .slice(0, 10);
      return {
        sw: document.documentElement.scrollWidth,
        sh: document.documentElement.scrollHeight,
        offenders
      };
    });
    assert(dims.sw <= 320, `Horizontal overflow: scrollWidth=${dims.sw} offenders=${JSON.stringify(dims.offenders)}`);
    assert(dims.sh <= 550, `Vertical overflow: scrollHeight=${dims.sh} offenders=${JSON.stringify(dims.offenders)}`);

    // 2. Check all images loaded cleanly
    const brokenImgs = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img'))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'));
    });
    assert(brokenImgs.length === 0, `Broken images: ${brokenImgs.join(', ')}`);

    // 3. Check bounding boxes & non-overlap on CafeScene
    const boxes = await page.evaluate(() => {
      const getBox = (tid) => {
        const el = document.querySelector(`[data-testid="${tid}"]`);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
      };
      return {
        hud: getBox('top-hud'),
        jar: getBox('star-jar'),
        dish: getBox('dish-stage'),
        dog: getBox('dog-barista'),
        hat: getBox('dog-hat'),
        tray: getBox('game-tray')
      };
    });

    assert(boxes.hud && boxes.jar && boxes.dish && boxes.dog && boxes.hat && boxes.tray, 'Missing core layout elements');
    assert(!rectsOverlap(boxes.jar, boxes.dish), `Star Jar overlaps Dish: ${JSON.stringify(boxes)}`);
    assert(!rectsOverlap(boxes.dish, boxes.dog), `Dish overlaps Dog: ${JSON.stringify(boxes)}`);
    assert(boxes.dog.right <= 320, `Dog clipped on right: ${boxes.dog.right}`);
    assert(boxes.tray.bottom <= 550, `Tray clipped on bottom: ${boxes.tray.bottom}`);

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '01-menu-bakery.png') });

    // 4. Test all 4 menu tabs & select Mango Graham in Chilled
    await page.getByTestId('tab-chilled').click();
    await page.getByTestId('dish-btn-graham').click();
    await page.getByTestId('tab-drinks').click();
    await page.getByTestId('dish-btn-matcha').click();
    await page.getByTestId('tab-fruit').click();
    await page.getByTestId('dish-btn-fruitbowl').click();

    // Switch back to Chilled -> Mango Graham for Make loop
    await page.getByTestId('tab-chilled').click();
    await page.getByTestId('dish-btn-graham').click();

    // Pet dog & verify speech bubble is within 320px
    await page.getByTestId('dog-barista').click();
    await page.waitForTimeout(180);
    const speechBox = await page.evaluate(() => {
      const el = document.querySelector('[data-testid="dog-speech"]');
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    });
    assert(speechBox && speechBox.left >= 0 && speechBox.right <= 320, `Speech bubble out of bounds: ${JSON.stringify(speechBox)}`);

    // Start Making
    await page.getByTestId('btn-start-making').click();

    // Hold to Pour/Layer and capture active VFX screenshot
    const holdBtn = page.getByTestId('btn-hold-action');
    const holdBox = await holdBtn.boundingBox();
    await page.mouse.move(holdBox.x + holdBox.width / 2, holdBox.y + holdBox.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(750);

    // Check VFX canvas has rendered non-empty pixels
    const vfxHasPixels = await page.evaluate(() => {
      const canvas = document.querySelector('[data-testid="cafe-scene"] canvas');
      if (!canvas) return false;
      const ctx = canvas.getContext('2d');
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      for (let i = 3; i < data.length; i += 4) {
        if (data[i] > 10) return true;
      }
      return false;
    });
    assert(vfxHasPixels, 'VFX Canvas rendered zero visible pixels during active pour');

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '02-make-pour-vfx.png') });
    await page.mouse.up();

    // Add toppings & swirl
    await page.getByTestId('topping-mango').click();
    await page.getByTestId('topping-graham').click();
    await page.getByTestId('btn-tap-25').click();
    await page.getByTestId('btn-swirl').click();
    await page.waitForTimeout(200);

    // Serve Order #1 -> Golden Ticket + Star #1 + Berry Beret unlocked
    await page.getByTestId('btn-serve').click();
    await page.waitForTimeout(300);

    const badgeText = await page.getByTestId('receipt-badge').textContent();
    assert(badgeText && badgeText.includes('GOLDEN TICKET'), `Expected GOLDEN TICKET on Order #1, got: ${badgeText}`);
    const unlockBanner = await page.getByTestId('hat-unlock-banner').textContent();
    assert(unlockBanner && unlockBanner.includes('Berry Beret'), `Expected Berry Beret unlock, got: ${unlockBanner}`);

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '05-golden-ticket-receipt.png') });

    // Test PNG Download & inspect dimensions
    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('btn-save-png').click();
    const download = await downloadPromise;
    const savedPngPath = path.join(SCREENSHOT_DIR, '08-exported-receipt-card.png');
    await download.saveAs(savedPngPath);
    const pngMeta = await sharp(savedPngPath).metadata();
    assert(pngMeta.width === 900 && pngMeta.height === 1200, `Unexpected PNG size: ${pngMeta.width}x${pngMeta.height}`);

    // Close receipt -> New Treat
    await page.getByTestId('btn-new-treat').click();

    // Open Dogs & Mood Drawer -> switch to Mochi + Berry Beret + Overthinking mood
    await page.getByTestId('btn-dogs-mood').click();
    await page.waitForTimeout(200);
    await page.getByTestId('select-dog-pom').click();
    await page.getByTestId('select-hat-berry').click();
    await page.getByTestId('select-mood-overthinking').click();
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '06-dogs-mood-drawer.png') });
    await page.getByTestId('btn-close-dogs-drawer').click();

    // Cycle ambience until Rainy Night (or test Overthinking breathing first)
    await page.getByTestId('tab-drinks').click();
    await page.getByTestId('dish-btn-matcha').click();
    await page.getByTestId('btn-start-making').click();

    const holdBox2 = await page.getByTestId('btn-hold-action').boundingBox();
    await page.mouse.move(holdBox2.x + holdBox2.width / 2, holdBox2.y + holdBox2.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(600);
    const breathVisible = await page.getByTestId('breathing-cue').isVisible();
    assert(breathVisible, 'Overthinking breathing cue did not appear');
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '03-overthinking-breathing.png') });
    await page.mouse.up();

    // Cycle ambience to Rainy Night and verify
    for (let i = 0; i < 3; i++) {
      const title = await page.getByTestId('btn-ambience').getAttribute('title');
      if (title && title.includes('Rainy Night')) break;
      await page.getByTestId('btn-ambience').click();
    }
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '04-rainy-night-mochi-hat.png') });

    // Audio Drawer check, toggles & Web Audio state
    await page.getByTestId('btn-audio').click();
    await page.waitForTimeout(180);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '10-audio-drawer.png') });
    await page.getByTestId('btn-toggle-bgm').click();
    await page.getByTestId('btn-toggle-bgm').click();
    await page.getByTestId('btn-toggle-sfx').click();
    await page.getByTestId('btn-toggle-sfx').click();
    const diag = await page.evaluate(() => window.__COLES_CAFE_DIAG__());
    assert(diag.audio.initialized, 'Web Audio engine was not initialized after user interactions');
    await page.getByTestId('btn-close-audio-drawer').click();

    // Keepsake Notebook check
    await page.getByTestId('btn-notebook').click();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '07-keepsake-notebook.png') });
    await page.getByTestId('drawer-notebook').getByRole('button', { name: 'Back to Cafe' }).click();

    // Test Morning ambience + Bruno + Chef Hat + Comfort Fruit Bowl (all 7 fruits fit inside 320x550)
    await page.getByTestId('btn-dogs-mood').click();
    await page.waitForTimeout(150);
    await page.getByTestId('select-dog-bully').click();
    await page.getByTestId('select-hat-chef').click();
    await page.getByTestId('select-mood-sweet').click();
    await page.getByTestId('btn-close-dogs-drawer').click();

    for (let i = 0; i < 3; i++) {
      const title = await page.getByTestId('btn-ambience').getAttribute('title');
      if (title && title.includes('Morning')) break;
      await page.getByTestId('btn-ambience').click();
    }

    // Reload to return cleanly to Step 1 Menu with persisted Bruno + Chef Hat + Star 1
    await page.reload({ waitUntil: 'networkidle' });
    const starsText = await page.getByTestId('hud-stars').textContent();
    assert(starsText && starsText.includes('1'), `Stars did not persist after reload: ${starsText}`);

    for (let i = 0; i < 3; i++) {
      const title = await page.getByTestId('btn-ambience').getAttribute('title');
      if (title && title.includes('Morning')) break;
      await page.getByTestId('btn-ambience').click();
    }

    await page.getByTestId('tab-fruit').click();
    await page.getByTestId('dish-btn-fruitbowl').click();
    await page.getByTestId('btn-start-making').click();

    const fruitIds = ['mango', 'lychee', 'blueberry', 'banana', 'orange', 'honeydew', 'apple'];
    for (const fid of fruitIds) {
      const btn = page.getByTestId(`topping-${fid}`);
      assert(await btn.isVisible(), `Fruit topping ${fid} not visible`);
      await btn.click();
    }
    const fruitDims = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      sh: document.documentElement.scrollHeight
    }));
    assert(fruitDims.sw <= 320 && fruitDims.sh <= 550, `Fruit bowl overflowed 320x550: ${JSON.stringify(fruitDims)}`);
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '09-bruno-morning-fruitbowl.png') });

    // Rapid interaction stress check & latency check
    const t0 = performance.now();
    await page.getByTestId('dog-barista').click();
    await page.getByTestId('dog-barista').click();
    await page.getByTestId('btn-ambience').click();
    await page.getByTestId('btn-ambience').click();
    const elapsed = performance.now() - t0;
    assert(elapsed < 1000, `Rapid interactions unexpectedly slow: ${elapsed.toFixed(1)}ms`);

    assert(errors.length === 0, `Runtime errors detected:\n${errors.join('\n')}`);
    console.log(`ALL LIVE PLAYWRIGHT CHECKS PASSED SUCCESSFULLY! (rapid burst: ${elapsed.toFixed(1)}ms)`);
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
