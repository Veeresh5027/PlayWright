

// npm install --save-dev @types/node      
//First we need to import the required modules

import { test, expect } from '@playwright/test';
import fs from 'fs';

// Reading data from json
const jsonPath = 'testdata/data.json';
const loginTestData = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

for (const { email, password, validity } of loginTestData) {
  test.describe('Login Data Driven Test', () => {
    test(`Login test for ${email} and ${password}`, async ({ page }) => {
      await page.goto('https://demowebshop.tricentis.com/login');

      await page.locator('#Email').fill(email);
      await page.locator('#Password').fill(password);
      await page.locator("input[value='Log in']").click();

      if (validity === 'valid') {
        const logoutLink = page.locator("a[href='/logout']");
        await expect(logoutLink).toBeVisible({ timeout: 3000 });
      } else {
        const errorMessage = page.locator('.validation-summary-errors');
        await expect(errorMessage).toBeVisible({ timeout: 3000 });

        await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
      }
    });
  });
}