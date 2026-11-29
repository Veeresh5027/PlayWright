import { test, expect, Locator } from '@playwright/test';

test('Autosuggest Dropdown', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');

  const searchBox = page.getByPlaceholder('Search for Products, Brands and More').first();
  await searchBox.fill('mobiles');

  await page.waitForTimeout(5000);

  const options: Locator = page.locator('ul>li');

  const count = await options.count();
  console.log('No of options are :', count);

  const texts = await options.allTextContents();
  console.log('Suggestion texts:', texts);

  console.log("5th option is : ", await options.nth(5).innerText());

  //select/click option..
  for(let i = 0; i<count;i++){
    const text = await options.nth(i).textContent();
    if(text === 'smartphone'){
        options.nth(i).click();
        break;
    }
  }
});