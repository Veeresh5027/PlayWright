import { test, expect } from '@playwright/test';

test('slow test - open google', async ({ page }) => {
  test.slow();
  console.log('[SLOW] Opening Google with 3x timeout');
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle(/Google/);
});

test.skip('skip test - open google', async ({ page }) => {
  console.log('[SKIP] This will not run');
  await page.goto('https://www.google.com');
});

test.fail('fail test - wrong google title expected to fail', async ({ page }) => {
  console.log('[FAIL] Running test expecting failure');
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle('Wrong Google Title');
});

test.fixme('fixme test - broken locator on google', async ({ page }) => {
  console.log('[FIXME] Needs fixing, skipped');
  await page.goto('https://www.google.com');
  await page.locator('#non-existent-box').click();
});

//can use only here
test('only test - open google', async ({ page }) => {
  console.log('[ONLY] Running only this test');
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle(/Google/);
});