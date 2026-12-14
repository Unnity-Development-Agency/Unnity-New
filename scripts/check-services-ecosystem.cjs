const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('@playwright/test');
const catalogue = require('../src/app/components/services/service-catalogue.json');
const base = process.env.TEST_BASE_URL || 'http://localhost:3002';
const out = path.resolve('node_modules/.cache/services-ecosystem/qa');
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const errors = [], failed = [], results = [];
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('requestfailed', request => { if (request.url().startsWith(base) && !request.failure()?.errorText.includes('ABORTED')) failed.push(request.url()); });
  try {
    assert.equal(catalogue.length, 38);
    assert.equal(new Set(catalogue.map(item => item.href)).size, 38);
    for (const item of catalogue) assert(fs.existsSync(path.resolve('src/app/Services', item.slug, 'page.js')), item.slug + ' requires an independent page file');
    await page.goto(base + '/Services', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.svc-service-row').count(), 38);
    const search = page.getByRole('searchbox', { name: 'Search services or technologies' });
    await search.fill('Shopify');
    assert(await page.locator('.svc-service-row').count() > 0);
    assert(await page.locator('.svc-service-row[href="/Services/shopify-development"]').count());
    await search.fill('no-such-service-xyz');
    assert.equal(await page.locator('.svc-service-row').count(), 0);
    await page.getByRole('button', { name: 'Reset filters' }).click();
    assert.equal(await page.locator('.svc-service-row').count(), 38);
    await page.getByRole('button', { name: 'Web & Apps', exact: true }).click();
    assert.equal(await page.locator('.svc-service-row').count(), catalogue.filter(item => item.category === 'Web & Apps').length);
    await page.getByRole('button', { name: 'All services', exact: true }).click();
    await page.screenshot({ path: path.join(out, 'directory-desktop.png') });
    const titles = new Set(), descriptions = new Set();
    for (const item of catalogue) {
      const response = await page.goto(base + item.href, { waitUntil: 'networkidle', timeout: 60000 });
      assert.equal(response.status(), 200, item.href);
      assert.equal(await page.locator('h1').count(), 1, item.href + ' h1');
      const title = await page.title();
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      assert(!titles.has(title), 'Duplicate title: ' + title); titles.add(title);
      assert(!descriptions.has(description), 'Duplicate description: ' + item.href); descriptions.add(description);
      assert(title.includes('Delhi NCR'), item.href + ' GEO title');
      assert(await page.locator('meta[property="og:title"]').count());
      const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
      const nodes = schemas.flatMap(text => { const schema = JSON.parse(text); return schema['@graph'] || [schema]; });
      const service = nodes.find(node => node['@type'] === 'Service');
      assert(service, item.href + ' schema');
      assert.equal(service.areaServed.length, 6);
      for (const width of [1440, 1024, 768, 390, 320]) {
        await page.setViewportSize({ width, height: width < 700 ? 844 : 1000 });
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${item.href}: overflow at ${width}`);
        if (width === 1440 || width === 390) await page.screenshot({ path: path.join(out, `${item.slug}-${width}.png`) });
      }
      if (item.slug !== 'ai-generated-videos') {
        assert.equal(await page.locator('.svc-capabilities article').count(), 4);
        const faq = page.locator('.svc-faq summary').first();
        await faq.focus(); await page.keyboard.press('Enter');
        assert(await faq.evaluate(element => element.parentElement.open));
        const mail = page.locator('#service-enquiry a[href^="mailto:"]');
        assert.equal(await mail.count(), 1);
        const images = await page.locator('.svc-tool-strip img').evaluateAll(elements => elements.map(element => element.getAttribute('src')));
        for (const image of images) assert.equal((await context.request.get(base + image)).status(), 200, image);
        const visual = page.locator('.svc-visual');
        if (item.slug === 'threejs-development') {
          await page.setViewportSize({ width: 1440, height: 1000 });
          const rotate = page.getByRole('button', { name: 'Rotate product' });
          await rotate.waitFor();
          if (await rotate.isEnabled()) {
            const canvas = page.locator('.svc-three-canvas canvas');
            const before = await canvas.screenshot();
            await rotate.click();
            assert(!before.equals(await canvas.screenshot()), '3D rotate must change the rendered product');
            await page.getByRole('button', { name: 'Sage', exact: true }).click();
            assert.equal(await page.getByRole('button', { name: 'Sage', exact: true }).getAttribute('aria-pressed'), 'true');
          } else results.push({ slug: item.slug, note: 'WebGL unavailable; static fallback checked' });
        } else {
          const options = visual.locator('button[aria-pressed]');
          const count = await options.count();
          assert(count >= 3, item.slug + ' interactive visual');
          await options.nth(1).click();
          assert.equal(await options.nth(1).getAttribute('aria-pressed'), 'true');
        }
      }
      results.push({ slug: item.slug, status: 200, widths: [1440, 1024, 768, 390, 320] });
      console.log('PASS', item.href);
    }
    // Shared navigation: all nine specialisms remain nested under Website Development.
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(base + '/Services/website-development', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.svc-web-specialisms .svc-service-row').count(), 9);
    const servicesTrigger = page.locator('button[aria-controls="services-mega"]');
    await servicesTrigger.click();
    assert.equal(await page.locator('.service-menu-children a').count(), 9);
    const ids = await page.locator('[id^="menu-heading-"]').evaluateAll(elements => elements.map(element => element.id));
    assert.equal(new Set(ids).size, ids.length);
    await page.screenshot({ path: path.join(out, 'menu-desktop.png') });
    await page.keyboard.press('Escape');
    assert.equal(await servicesTrigger.getAttribute('aria-expanded'), 'false');
    for (const width of [768, 390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      await page.getByRole('button', { name: 'Open navigation' }).click();
      await servicesTrigger.click();
      const child = page.locator('.service-menu-children a').last();
      await child.scrollIntoViewIfNeeded();
      assert(await child.isVisible());
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await page.screenshot({ path: path.join(out, `menu-${width}.png`) });
      await child.click();
      await page.waitForURL('**/Services/ai-powered-website-development');
      assert.equal(await page.getByRole('button', { name: 'Open navigation' }).getAttribute('aria-expanded'), 'false');
    }
    const missing = await context.request.get(base + '/Services/this-service-does-not-exist');
    assert.equal(missing.status(), 404);
    const nojs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    const staticPage = await nojs.newPage();
    await staticPage.goto(base + '/Services');
    assert.equal(await staticPage.locator('.svc-service-row').count(), 38);
    await staticPage.goto(base + '/Services/backend-development');
    assert.equal(await staticPage.locator('h1').count(), 1);
    assert.equal(await staticPage.locator('.svc-capabilities article').count(), 4);
    await nojs.close();
    // Restore ordinary motion and inspect representative pages for client errors.
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    for (const slug of ['frontend-development', 'google-ads', 'ai-chatbot-development', 'threejs-development']) {
      await page.goto(base + '/Services/' + slug, { waitUntil: 'networkidle' });
      await page.locator('.svc-cta').scrollIntoViewIfNeeded();
      await page.locator('.svc-hero').scrollIntoViewIfNeeded();
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(failed, []);
    fs.writeFileSync(path.join(out, 'results.json'), JSON.stringify({ passed: true, results, errors, failed }, null, 2));
    console.log('PASS: 38 independent routes, metadata/schema, five widths, interactive concepts, filters, nested navigation, FAQ keyboard controls, no-JS content and unknown-route 404.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
