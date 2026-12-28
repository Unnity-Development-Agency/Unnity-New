const { chromium } = require('@playwright/test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', message => {
      if (message.type() === 'error' && /hydrat|didn't match|server rendered/i.test(message.text())) errors.push(message.text());
    });
    fs.mkdirSync('node_modules/.cache/solution-preview-qa', { recursive: true });
    const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
    await page.goto(`${base}/Services/website-development#solutions`, { waitUntil: 'domcontentloaded', timeout: 120000 });
    await page.locator('.solution-trigger').waitFor({ timeout: 60000 });
    await page.waitForTimeout(1800);
    await page.locator('.solution-pause').click();
    await page.getByRole('button', { name: 'Play solutions', exact: true }).waitFor();
    console.log('Solutions hydrated and paused');
    let sharedFrame;
    for (let index = 0; index < 6; index++) {
      await page.locator('.solution-trigger').click();
      await page.locator('.solution-menu:not([hidden])').waitFor();
      await page.locator('.solution-menu button').nth(index).click();
      await page.locator('.solution-stage').scrollIntoViewIfNeeded();
      await page.waitForTimeout(800);
      const art = page.locator('.solution-art.is-current');
      assert.equal(await art.count(), 1);
      assert.equal(await art.getAttribute('inert'), null);
      assert(await art.locator('img').evaluateAll(imgs => imgs.every(img => img.complete && img.naturalWidth > 0)));
      if ([0, 1, 2, 4].includes(index)) {
        const frame = await art.locator('.preview-browser').boundingBox();
        if (sharedFrame) {
          assert(Math.abs(frame.width - sharedFrame.width) < 2);
          assert(Math.abs(frame.height - sharedFrame.height) < 2);
        } else sharedFrame = frame;
      }
      if (index === 3) {
        assert.equal(await art.locator('.app-screen img').count(), 3);
        assert.equal(await art.locator('.project-cover').count(), 0);
      }
      await page.locator('.solution-stage').screenshot({ path: `node_modules/.cache/solution-preview-qa/desktop-${index}.png` });
      console.log('Preview verified', index);
    }
    for (const width of [390, 768]) {
      await page.setViewportSize({ width, height: 900 });
      await page.locator('.solution-trigger').click();
      await page.locator('.solution-menu button').nth(3).click();
      await page.locator('.solution-stage').scrollIntoViewIfNeeded();
      await page.waitForTimeout(800);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.locator('.solution-stage').screenshot({ path: `node_modules/.cache/solution-preview-qa/mobile-${width}.png` });
    }
    // Restore scroll into streamed content and reload to exercise hydration.
    await page.locator('.svc-faq').scrollIntoViewIfNeeded();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('.svc-faq h2').waitFor();
    assert.equal(await page.locator('#example-brief, .local-brief').count(), 0);
    await page.locator('.svc-faq').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    assert.equal(await page.locator('[data-section-entered]').count(), 0);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${base}/Services/app-development#solutions`, { waitUntil: 'domcontentloaded' });
    await page.locator('.mobile-app-preview').first().waitFor();
    assert.equal(await page.locator('.solution-art .project-cover').count(), 0);
    assert.deepEqual(errors, []);
    console.log('PASS: six previews, real app images, responsive layout, app route, restored-scroll hydration, no runtime errors');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
