const { chromium, expect } = require('@playwright/test');
const fs = require('fs');
(async () => {
  fs.mkdirSync('node_modules/.cache/particle-hero', { recursive: true });
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(process.env.HERO_PREVIEW_URL || 'http://localhost:3000', { waitUntil: 'domcontentloaded', timeout: 60000 });
  const canvas = page.locator('.ph-canvas');
  await expect(canvas).toHaveAttribute('data-ready', 'true', { timeout:30000 });
  expect(await page.locator('.particle-hero').evaluate(e => Math.abs(e.getBoundingClientRect().top))).toBeLessThan(2);
  expect(await page.locator('.particle-hero').evaluate(e => getComputedStyle(e).backgroundColor)).toBe('rgb(14, 14, 16)');
  await page.mouse.move(700, 45);
  await page.waitForTimeout(300);
  expect(await page.locator('.ph-primary').evaluate(e => getComputedStyle(e).backgroundColor)).toBe('rgb(23, 12, 55)');
  await page.screenshot({ path: 'node_modules/.cache/particle-hero/header-light.png' });
  await page.mouse.move(700, 350);
  await expect(page.locator('.ph-cursor')).toHaveCSS('opacity', '1');
  await page.waitForTimeout(1800);
  await page.screenshot({ path: 'node_modules/.cache/particle-hero/desktop.png' });
  const hero = page.locator('.particle-hero');
  await page.locator('#particle-hero-heading').click();
  expect(await page.locator('.ph-click-effects').count()).toBe(0);
  expect(await hero.getAttribute('data-bursts')).toBeNull();
  expect(await hero.evaluate(e => getComputedStyle(e).backgroundImage)).toBe('none');
  expect(await page.locator('.ph-sculpture').count()).toBe(0);
  const firstWord = await canvas.getAttribute('data-word');
  await expect(canvas).not.toHaveAttribute('data-word', firstWord, { timeout: 12000 });
  await page.waitForFunction(() => document.querySelector('.ph-canvas')?.dataset.phase === 'scattered', { }, { polling: 'raf', timeout: 15000 });
  await page.mouse.move(20, 90);
  await page.screenshot({ path: 'node_modules/.cache/particle-hero/scattered.png' });
  await expect(canvas).toHaveAttribute('data-phase', 'formed', { timeout: 12000 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'node_modules/.cache/particle-hero/reassembled.png' });
  await page.getByRole('button', { name: 'drift', exact: true }).click();
  await expect(page.getByRole('button', { name: 'drift', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.waitForTimeout(2200);
  await page.screenshot({ path: 'node_modules/.cache/particle-hero/drift-desktop.png' });
  const driftFrame = await canvas.screenshot();
  await page.waitForTimeout(500);
  expect(driftFrame.equals(await canvas.screenshot())).toBe(false);
  await page.getByRole('button', { name: 'form', exact: true }).click();
  await canvas.click({ position: { x: 180, y: 100 } });
  await page.mouse.move(20, 90);
  expect(await page.locator('.metro-journey').count()).toBe(0);
  expect(await page.locator('.ph-aside, .ph-wordbar, .ph-footer').count()).toBe(0);
  for (const [width, height] of [[1366, 768], [1280, 720], [1280, 600], [820, 1180], [390, 844], [320, 740]]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(800);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator('#particle-hero-heading')).toBeVisible();
    if (width > 900) {
      const bottom = await page.locator('.ph-actions').evaluate(e => e.getBoundingClientRect().bottom);
      expect(bottom).toBeLessThanOrEqual(height);
      const controls = await page.locator('.ph-behaviour').evaluate(e => e.getBoundingClientRect().bottom);
      expect(controls).toBeLessThanOrEqual(height);
    }
    await page.screenshot({ path: `node_modules/.cache/particle-hero/${width}.png` });
    if (width === 390) {
      await page.getByRole('button', { name: 'drift', exact: true }).click();
      await page.waitForTimeout(2200);
      await page.screenshot({ path: 'node_modules/.cache/particle-hero/drift-mobile.png' });
      await page.getByRole('button', { name: 'form', exact: true }).click();
    }
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(100);
  const staticFrame = await canvas.screenshot();
  await page.waitForTimeout(400);
  expect(staticFrame.equals(await canvas.screenshot())).toBe(true);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.evaluate(() => window.scrollTo(0, 1600));
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'node_modules/.cache/particle-hero/scroll.png' });
  expect(errors).toEqual([]);
  console.log('PASS: word cycling, simplified content, header light, 4 viewport layouts, reduced motion, scroll, browser errors.');
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });

