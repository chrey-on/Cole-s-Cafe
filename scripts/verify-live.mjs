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
    const swText = await swRes.text();
    assert(swText.includes('coles-cafe-v7'), 'sw.js missing coles-cafe-v7');
    assert(swText.includes('01-miss-you.mp3'), 'sw.js missing voice assets');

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
    await page.waitForTimeout(450);

    // 1. Viewport bounds (320x550) & Welcome Intro check
    const dims320 = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      sh: document.documentElement.scrollHeight
    }));
    assert(dims320.sw <= 320 && dims320.sh <= 550, `Overflow at 320x550: ${JSON.stringify(dims320)}`);

    assert(await page.getByTestId('welcome-intro').isVisible(), 'Welcome intro did not render');
    const introBrokenImgs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('[data-testid="welcome-intro"] img'))
        .filter((i) => !i.complete || i.naturalWidth === 0)
        .map((i) => i.getAttribute('src'))
    );
    assert(introBrokenImgs.length === 0, `Broken intro images: ${introBrokenImgs.join(', ')}`);

    // Zero "mahal" in visible UI
    const introText = await page.getByTestId('welcome-intro').innerText();
    assert(!/mahal/i.test(introText), `Found 'mahal' in WelcomeIntro: ${introText}`);

    // Zero-click BGM check
    const zeroClickAudio = await page.evaluate(() => window.__COLES_CAFE_DIAG__().audio);
    assert(
      zeroClickAudio.initialized &&
        zeroClickAudio.state === 'running' &&
        zeroClickAudio.bgmRunning &&
        zeroClickAudio.scheduledBeats >= 1,
      `BGM did not auto-start: ${JSON.stringify(zeroClickAudio)}`
    );

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'v6-01-welcome-intro.png') });

    // Enter Cafe
    await page.getByTestId('intro-mood-cozy').click();
    await page.getByTestId('btn-enter-cafe').click();
    await page.waitForTimeout(400);
    assert(!(await page.getByTestId('welcome-intro').isVisible()), 'Welcome intro did not dismiss');

    // Verify TopHud fits inside 320px without horizontal overflow
    const hudCheck = await page.evaluate(() => {
      const hud = document.querySelector('[data-testid="top-hud"]');
      const r = hud.getBoundingClientRect();
      return { w: r.width, sw: hud.scrollWidth };
    });
    assert(hudCheck.sw <= 321, `TopHud overflowed 320px: ${JSON.stringify(hudCheck)}`);

    // 2. Test Ian default barista: 9 taps -> 8 unique clips + 1 loop + random actions + ducking
    const playedIds = [];
    const actionsSeen = new Set();
    for (let i = 0; i < 9; i++) {
      await page.getByTestId('dog-barista').click();
      await page.waitForTimeout(160);
      const d = await page.evaluate(() => window.__COLES_CAFE_DIAG__());
      assert(d.activeDogId === 'ian', `Expected default barista ian, got ${d.activeDogId}`);
      assert(d.voice.lastClipId, `No voice clip played on tap ${i + 1}`);
      assert(d.voice.totalPlays === i + 1, `Expected totalPlays=${i + 1}, got ${d.voice.totalPlays}`);
      assert(d.voice.ducking === true, `Expected BGM voice ducking active during playback on tap ${i + 1}`);
      assert(d.audio.voiceDucked === true, 'soundEngine voiceDucked should be true while Ian speaks');
      playedIds.push(d.voice.lastClipId);
      if (d.ianAction) actionsSeen.add(d.ianAction);
    }
    const first8Unique = new Set(playedIds.slice(0, 8));
    assert(first8Unique.size === 8, `First 8 taps did not play all 8 distinct clips: ${JSON.stringify(playedIds)}`);
    assert(actionsSeen.size >= 2, `Expected multiple Ian actions across 9 taps, got ${Array.from(actionsSeen).join(',')}`);
    assert(await page.getByTestId('dog-speech').isVisible(), 'Ian speech quote should be visible');

    // Switch to 390x844 modern phone viewport and verify zero overflow + clean layout
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    const dims390 = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      sh: document.documentElement.scrollHeight,
      frameW: document.querySelector('[data-testid="app-frame"]').getBoundingClientRect().width,
      frameH: document.querySelector('[data-testid="app-frame"]').getBoundingClientRect().height
    }));
    assert(
      dims390.sw <= 390 && dims390.sh <= 844 && dims390.frameW === 390 && dims390.frameH === 844,
      `390x844 full-screen check failed: ${JSON.stringify(dims390)}`
    );

    // 3. Iterate all 8 menu tabs and verify all 59 dish sprites load cleanly
    const tabIds = ['bakery', 'breads', 'pinoy', 'ulam', 'street', 'desserts', 'drinks', 'fruit'];
    let totalDishesSeen = 0;
    for (const tabId of tabIds) {
      await page.getByTestId(`tab-${tabId}`).click();
      await page.waitForTimeout(100);
      const tabReport = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('[data-testid^="dish-btn-"] img'));
        const broken = imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src'));
        return { count: imgs.length, broken };
      });
      assert(tabReport.broken.length === 0, `Broken dish sprites in ${tabId}: ${tabReport.broken.join(', ')}`);
      totalDishesSeen += tabReport.count;
    }
    assert(totalDishesSeen === 59, `Expected 59 total dishes across 8 tabs, found ${totalDishesSeen}`);

    await page.getByTestId('tab-ulam').click();
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'v6-02-pinoy-ulam-390.png') });

    await page.getByTestId('tab-street').click();
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'v6-03-street-food-390.png') });

    // 4. Test Surprise Me + Craving jump & +2 star bonus
    await page.getByTestId('btn-surprise').click();
    await page.waitForTimeout(120);
    await page.getByTestId('btn-craving-chip').click();
    await page.waitForTimeout(120);
    const cravingDiag = await page.evaluate(() => window.__COLES_CAFE_DIAG__().craving);
    await page.getByTestId('btn-start-making').click();
    await page.getByTestId('btn-tap-25').click();
    await page.getByTestId('btn-tap-25').click();
    await page.getByTestId(`topping-${cravingDiag.toppingId}`).click();
    await page.getByTestId('btn-swirl').click();
    await page.getByTestId('btn-serve').click();
    await page.waitForTimeout(250);

    const starsEarnedText = await page.getByTestId('receipt-stars-earned').innerText();
    assert(starsEarnedText.includes('+2'), `Expected +2★ craving bonus, got ${starsEarnedText}`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'v6-04-receipt-craving-bonus.png') });

    // Test PNG export
    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('btn-save-png').click();
    const download = await downloadPromise;
    const savedPngPath = path.join(SCREENSHOT_DIR, 'v6-exported-receipt.png');
    await download.saveAs(savedPngPath);
    const pngMeta = await sharp(savedPngPath).metadata();
    assert(pngMeta.width === 900 && pngMeta.height === 1200, `Unexpected PNG dims: ${pngMeta.width}x${pngMeta.height}`);
    await page.getByTestId('btn-new-treat').click();
    await page.waitForTimeout(150);

    // Verify Dish Checklist badge incremented to 1/59
    const collectedText = await page.getByTestId('dish-collected-count').innerText();
    assert(collectedText.startsWith('1/59'), `Expected 1/59 collected, got ${collectedText}`);

    // 5. Guided Breathing modal
    await page.getByTestId('btn-breathing').click();
    await page.waitForTimeout(200);
    assert(await page.getByTestId('breathing-modal').isVisible(), 'Breathing modal did not open');
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'v6-05-breathing-modal.png') });
    await page.getByTestId('btn-close-breathing').click();

    // 6. Audio Drawer: Rain mode + Fireplace crackle
    await page.getByTestId('btn-audio').click();
    await page.getByTestId('btn-rain-mode').click(); // auto -> on
    await page.getByTestId('btn-toggle-fireplace').click(); // off -> on
    await page.waitForTimeout(150);
    const audioAfterMix = await page.evaluate(() => window.__COLES_CAFE_DIAG__().audio);
    assert(
      audioAfterMix.rainMode === 'on' && audioAfterMix.fireplaceEnabled === true,
      `Audio mixer failed: ${JSON.stringify(audioAfterMix)}`
    );
    await page.getByTestId('btn-close-audio-drawer').click();

    // 7. Notebook -> Ian's Voice tab + Starred filter
    await page.getByTestId('btn-notebook').click();
    await page.getByTestId('notebook-tab-voice').click();
    await page.waitForTimeout(200);
    await page.getByTestId('play-voice-03-kain-ka-na').click();
    await page.waitForTimeout(150);
    const voiceTabDiag = await page.evaluate(() => window.__COLES_CAFE_DIAG__().voice);
    assert(voiceTabDiag.playingClipId === '03-kain-ka-na', `Notebook voice clip did not start: ${JSON.stringify(voiceTabDiag)}`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'v6-06-notebook-voice.png') });
    await page.getByTestId('play-voice-03-kain-ka-na').click(); // stop
    await page.getByTestId('btn-close-notebook').click();

    // 8. Seed 14 stars to unlock all 8 Hats + all 4 Cafe Decor items, switch to Nailong, and verify zero overlaps
    await page.evaluate(() => {
      localStorage.setItem(
        'coles_cafe_save_v1',
        JSON.stringify({
          stars: 14,
          orderCount: 14,
          dog: 'ian',
          hat: 'crown',
          mood: 'overthinking',
          keepsakes: [],
          cookedDishIds: ['cinnamon', 'adobo', 'kwekkwek'],
          disabledDecor: [],
          seenIanPrompt: true
        })
      );
    });
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    await page.getByTestId('btn-enter-cafe').click();
    await page.waitForTimeout(250);

    // Check all 4 Cafe Decor elements visible (note: plushie hides when active barista IS nailong, so check while Ian is active first!)
    for (const dId of ['fairyLights', 'hangingPlant', 'plushie', 'neonHeart']) {
      assert(await page.getByTestId(`decor-${dId}`).isVisible(), `Decor ${dId} not visible at 14 stars`);
    }

    // Add a custom worry cloud and pop it
    await page.getByTestId('btn-add-worry').click();
    await page.getByTestId('input-custom-worry').fill('Exam stress');
    await page.getByTestId('btn-submit-worry').click();
    await page.waitForTimeout(150);
    await page.locator('[data-testid^="worry-cloud-"]').first().click({ force: true });
    await page.waitForTimeout(180);
    assert(await page.getByTestId('dog-speech').isVisible(), 'Speech reassurance missing after custom worry pop');

    // Pairwise non-overlap check with all decor + clouds + speech visible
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
        speech: box('dog-speech'),
        plushie: box('decor-plushie')
      };
    });
    const pairs = [
      ['jar', 'dish'],
      ['dish', 'dog'],
      ['polaroids', 'clouds'],
      ['polaroids', 'dish'],
      ['polaroids', 'speech'],
      ['clouds', 'speech'],
      ['plushie', 'dish'],
      ['plushie', 'polaroids']
    ];
    for (const [a, b] of pairs) {
      assert(!rectsOverlap(overlapReport[a], overlapReport[b], 1), `Overlap between ${a} and ${b}: ${JSON.stringify(overlapReport)}`);
    }
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'v6-07-ian-decor-clouds-390.png') });

    // Switch to Nailong barista and verify Dinosaur label + sprite + hat
    await page.getByTestId('btn-dogs-mood').click();
    const nailongCardText = await page.getByTestId('select-dog-nailong').innerText();
    assert(
      nailongCardText.includes('Dinosaur') && !/milk|dragon/i.test(nailongCardText),
      `Expected Nailong card to say Dinosaur, got: ${nailongCardText}`
    );
    await page.getByTestId('select-dog-nailong').click();
    await page.getByTestId('btn-close-dogs-drawer').click();
    await page.waitForTimeout(200);
    await page.getByTestId('dog-barista').click();
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'v6-08-nailong-barista-390.png') });

    assert(errors.length === 0, `Runtime errors detected:\n${errors.join('\n')}`);
    console.log('ALL V6 LIVE PLAYWRIGHT CHECKS PASSED SUCCESSFULLY!', {
      dishesVerified: totalDishesSeen,
      ianClipsPlayedInCycle: first8Unique.size,
      ianActionsSeen: Array.from(actionsSeen),
      dims320,
      dims390: { w: dims390.frameW, h: dims390.frameH }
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
