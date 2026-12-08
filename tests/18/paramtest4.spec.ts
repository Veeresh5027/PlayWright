



//npm install csv-parse         

import { test, expect } from '@playwright/test';
import fs from 'fs';
import { parse } from 'csv-parse/sync';

// Reading data from csv
const csvPath = 'testdata/data.csv';
const fileContent = fs.readFileSync(csvPath, 'utf-8');

const records: Record<string, string>[] = parse(fileContent, {
  columns: true,
  skip_empty_lines: true,
});

for (const data of records) {
  test.describe('Login Data Driven Test', () => {
    test(`Login test for ${data.email} and ${data.password}`, async ({ page }) => {
      await page.goto('https://demowebshop.tricentis.com/login');

      await page.locator('#Email').fill(data.email);
      await page.locator('#Password').fill(data.password);
      await page.locator("input[value='Log in']").click();

      if (data.validity === 'valid') {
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