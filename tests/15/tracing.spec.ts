
/* 
3 ways for tracing
1. confiig.ts
2. npx playwright test myprogram.spec.ts --trace on
3. programmatically and then npx playwright show-trace trace.zip
*/

import { test, expect } from '@playwright/test';

test('test with trace', async ({ context }) => {
  await context.tracing.start({
    screenshots: true,
    snapshots: true,
    sources: true,
  });

  const page = await context.newPage();

  try {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page.getByRole('img', { name: 'company-branding' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  } finally {
    await context.tracing.stop({ path: 'trace.zip' });
  }
});

//npx playwright show-trace trace.zip