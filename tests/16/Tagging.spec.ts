

/*
 * 1. Run tests belonging to @sanity:
 *    npx playwright test --grep "@sanity"
 *
 * 2. Run tests belonging to @regression:
 *    npx playwright test --grep "@regression"
 *
 * 3. Run tests belonging to BOTH @sanity AND @regression:
 *    npx playwright test --grep "(?=.*@sanity)(?=.*@regression)"
 *
 * 4. Run tests belonging to @sanity OR @regression:
 *    npx playwright test --grep "@sanity|@regression"
 *
 * 5. Run tests belonging to @sanity but NOT @regression:
 *    npx playwright test --grep "@sanity" --grep-invert "@regression"
 */


import { test, expect } from '@playwright/test';

// 1. SANITY TEST: Focused check on search input and instant search trigger
test('sanity check on search input and clear button', { tag: '@sanity' }, async ({ page }) => {
  await page.goto('https://www.google.com');

  const searchBox = page.getByRole('combobox', { name: /search/i });
  await expect(searchBox).toBeVisible();

  await searchBox.fill('Playwright testing');
  await expect(searchBox).toHaveValue('Playwright testing');

  // Clear button appears when text is entered
  const clearButton = page.getByRole('button', { name: /clear/i });
  if (await clearButton.isVisible()) {
    await clearButton.click();
    await expect(searchBox).toHaveValue('');
  }
});

// 2. REGRESSION TEST #1: Navigation links & page title integrity
test('regression check on header links and page title', { tag: '@regression' }, async ({ page }) => {
  await page.goto('https://www.google.com');

  await expect(page).toHaveTitle(/Google/i);

  const imagesLink = page.getByRole('link', { name: /^images$/i });
  await expect(imagesLink).toBeVisible();
  await imagesLink.click();

  await expect(page).toHaveURL(/imghp|images/i);
});

// 3. REGRESSION TEST #2: Search submission via "Google Search" button and results page load
test('regression check on search button submission and results', { tag: '@regression' }, async ({ page }) => {
  await page.goto('https://www.google.com');

  const searchBox = page.getByRole('combobox', { name: /search/i });
  await searchBox.fill('open source test automation');
  await searchBox.press('Escape'); // Dismiss autocomplete dropdown if open so button is unobstructed

  const searchButton = page.getByRole('button', { name: /google search/i }).first();
  await searchButton.click();

  await expect(page).toHaveURL(/search\?/i);
  await expect(page.locator('#search')).toBeVisible();
});

// 4. BOTH SANITY & REGRESSION: "I'm Feeling Lucky" / footer or app launcher interaction
test(
  'sanity and regression check on google apps launcher and page readiness',
  { tag: ['@sanity', '@regression'] },
  async ({ page }) => {
    await page.goto('https://www.google.com');

    const appsButton = page.getByRole('button', { name: /google apps/i });
    await expect(appsButton).toBeVisible();
    await appsButton.click();

    // Verify the apps menu/frame opens and responds to Escape
    await page.keyboard.press('Escape');
    await expect(appsButton).toBeEnabled();
  }
);