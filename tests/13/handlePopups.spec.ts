import { test, expect} from "@playwright/test";

test("Handle popups", async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");

    //handle multiple popups
    await Promise.all([page.waitForEvent('popup'), page.locator("#PopUp").click()])

    const allPopUpWindows = context.pages();
    console.log("No of pages/windows", allPopUpWindows.length);

    console.log(allPopUpWindows[0].url());
    console.log(allPopUpWindows[1].url());

    for(let pw of allPopUpWindows){
        const title = await pw.title()
        if(title === 'Selenium'){
            pw.locator("a:has-text('Get started')").click();
            await pw.waitForTimeout(2000);
            await pw.close();
        }
    }
})