import { test, expect, chromium, Browser, Page } from '@playwright/test';

const APP_URL = 'https://opensource-demo.orangehrmlive.com/';
const USERNAME = 'Admin';
const PASSWORD = 'admin123';

let browser: Browser;
let page: Page;

async function login(targetPage: Page) {
  await targetPage.goto(APP_URL);
  await targetPage.getByPlaceholder('Username').fill(USERNAME);
  await targetPage.getByPlaceholder('Password').fill(PASSWORD);
  await targetPage.getByRole('button', { name: 'Login' }).click();
  await expect(targetPage.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
}

async function logout(targetPage: Page) {
  await targetPage.locator('.oxd-userdropdown-tab').click();
  await targetPage.getByRole('menuitem', { name: 'Logout' }).click();
  await expect(targetPage.getByRole('button', { name: 'Login' })).toBeVisible();
}

test.beforeAll(async () => {
  console.log('[BEFORE ALL] Opening OrangeHRM app...');
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  page = await context.newPage();
  await page.goto(APP_URL);
});

test.afterAll(async () => {
  console.log('[AFTER ALL] Closing OrangeHRM app...');
  await browser?.close();
});

test.beforeEach(async () => {
  console.log('[BEFORE EACH] Logging into OrangeHRM...');
  await login(page);
});

test.afterEach(async () => {
  console.log('[AFTER EACH] Logging out of OrangeHRM...');
  await logout(page);
});

test.describe('OrangeHRM Navigation Group', () => {
  test('verify PIM employee list loads', async () => {
    console.log('[TEST 1] Navigating to PIM and checking employee list...');
    await page.getByRole('link', { name: 'PIM' }).click();
    await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();
    await expect(page.locator('.oxd-table-body')).toBeVisible();
  });

  test('verify Leave list page loads', async () => {
    console.log('[TEST 2] Navigating to Leave and checking leave list...');
    await page.getByRole('link', { name: 'Leave' }).click();
    await expect(page.getByRole('heading', { name: 'Leave', exact: true })).toBeVisible();
    await expect(page.locator('.oxd-table')).toBeVisible();
  });
});