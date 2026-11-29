import { test, expect, Locator } from '@playwright/test';

// Raises the total timeout for this test to 90 seconds
test('Hidden bootstrap dropdown', async ({ page }) => {
  test.setTimeout(90000);

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', {
    waitUntil: 'domcontentloaded',
    timeout: 90000,
  });

  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: /login/i }).click();

  //assert
  await expect(page).toHaveURL(/dashboard/, { timeout: 25000 });

  //click on PIM
  await page.getByText("PIM").click();

   await page.waitForTimeout(5000);

  //Click on particular dropdown
  await page.locator("form i").nth(2).click();

  //make emulate focus in DOM and find the options
  const options:Locator = page.locator("div[role='listbox'] span");
  const count:number = await options.count();

  console.log("No of Options in dropdowns are", count);


  console.log("Print all the options.....");
  for(let i =0; i<count;i++){
    console.log(await options.nth(i).innerText());
    // console.log(await options.nth(i).textContent());
  }

  //click on particular option
  for(let i =0; i<count;i++){
    const text = await options.nth(i).innerText();
    if(text === 'HR Manager'){
        await options.nth(i).click();
        break;
    }
  }
});
