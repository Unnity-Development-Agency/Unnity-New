const { chromium } = require('@playwright/test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error' && /hydrat|didn't match/i.test(m.text())) errors.push(m.text()); });
    fs.mkdirSync('node_modules/.cache/country-navigation-qa', { recursive: true });
    const response = await page.goto(`${base}/countries/united-states`, { waitUntil: 'domcontentloaded', timeout: 120000 });
    assert.equal(response.status(), 404);
    await page.locator('.not-found-page').waitFor();
    await page.waitForTimeout(1200);
    assert.equal(await page.locator('h1').count(), 1);
    await page.screenshot({ path: 'node_modules/.cache/country-navigation-qa/404-desktop.png' });
    const trigger = page.getByRole('button', { name: 'Served Country', exact: true });
    await trigger.click();
    await page.locator('#countries-navigation').waitFor();
    const routes = await page.locator('#countries-navigation a').evaluateAll(links => links.map(link => link.getAttribute('href')));
    assert.equal(routes.length, 5);
    assert.equal(await page.locator('#countries-navigation img').count(), 5);
    await page.screenshot({ path: 'node_modules/.cache/country-navigation-qa/dropdown-desktop.png' });
    await page.keyboard.press('Escape');
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
    await page.getByRole('button', { name: 'See our work', exact: true }).focus();
    await page.keyboard.press('Enter');
    await page.locator('#work-navigation').waitFor();
    assert.equal(await page.locator('#countries-navigation').count(), 0);
    await page.keyboard.press('Escape');
    for (const route of routes) {
      const result = await page.request.get(base + route);
      assert.equal(result.status(), 404, route);
      assert((await result.text()).includes('not-found-page'));
    }
    await page.setViewportSize({ width: 1100, height: 900 });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const navBounds = await page.locator('#primary-navigation').boundingBox();
    assert(navBounds.x >= 0 && navBounds.x + navBounds.width <= 1100);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
    await trigger.click();
    await page.locator('#countries-navigation').waitFor();
    await page.screenshot({ path: 'node_modules/.cache/country-navigation-qa/dropdown-mobile.png' });
    await page.locator('#countries-navigation a').filter({ hasText: 'Australia' }).click();
    await page.waitForURL('**/countries/australia');
    await page.getByRole('button', { name: 'Open navigation', exact: true }).waitFor();
    await page.screenshot({ path: 'node_modules/.cache/country-navigation-qa/404-mobile.png' });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await page.locator('.lost-globe').evaluate(e => getComputedStyle(e).animationName), 'none');
    await page.goto(`${base}/Services/website-development`, { waitUntil: 'domcontentloaded' });
    const logo = page.locator('.stack-track li').first();
    await logo.waitFor({ state: 'attached' });
    assert.equal(await logo.evaluate(e => getComputedStyle(e).backgroundColor), 'rgba(0, 0, 0, 0)');
    assert.equal(await logo.evaluate(e => getComputedStyle(e).boxShadow), 'none');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    assert.match(await page.locator('.stack-ribbons').evaluate(e => getComputedStyle(e).maskImage), /10px/);
    assert.deepEqual(errors, []);
    console.log('PASS: five country routes, custom 404, desktop/mobile navigation, Escape, reduced motion, unboxed logos and 10px edge fade');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
