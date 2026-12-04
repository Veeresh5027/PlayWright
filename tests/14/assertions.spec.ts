import { test, expect } from '@playwright/test';

test("Auto retrying and non retrying", async({page}) =>{
    await page.goto("https://demowebshop.tricentis.com/");

    //Auto-retrying
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
    await expect(page.locator("text=Welcome to our store")).toBeVisible();


    await page.locator('#small-searchterms').fill('Laptop', {force:true});
    await page.locator('.button-1.search-box-button').click({force:true});


    //Non-retrying
    const title = await page.title();
    expect(title.includes("Demo Web Shop")).toBeTruthy();

    //Negating matchers
    await expect(page).not.toHaveURL("https://demowebshop.tricentis.com/122");    

});