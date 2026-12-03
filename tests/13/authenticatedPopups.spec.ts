import { test, expect} from "@playwright/test";

test("Handle popups", async ({browser}) => {
    const context = await browser.newContext({httpCredentials: {username:'admin', password:'admin'}});
    const page = await context.newPage();

    await page.goto("https://the-internet.herokuapp.com/basic_auth");

    await page.waitForLoadState();

    await expect(page.locator('text=Congratulations')).toBeVisible();

    await page.waitForTimeout(5000);

   
})