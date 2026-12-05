import { test, expect } from '@playwright/test';

test('Screenshots', async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    const timestamp = Date.now();

    // Take a screenshot
    // await page.screenshot({path: 'screenshots/'+'homepage'+timestamp+'.png'})

    //Full page
    // await page.screenshot({path: 'screenshots/'+'fullpage'+timestamp+'.png', fullPage:true}); 

    //element screenshot
    await page.locator("img[alt='Tricentis Demo Web Shop']").screenshot({path: 'screenshots/'+'logo'+timestamp+'.png'})
})