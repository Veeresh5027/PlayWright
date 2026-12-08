//npm install xlsx

import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';

//reading excel
//file -> workbook -> sheet -> row & column

const excelPath = "testdata/data.xlsx"
const workbook = XLSX.readFile(excelPath);
const sheetNames = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetNames];


//converting sheet to json
const loginData:any = XLSX.utils.sheet_to_json(worksheet);

for (const { email, password, validity } of loginData) {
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