import { test, expect, chromium} from "@playwright/test";

test("Handle tabs", async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const parentPage = await context.newPage();

    await parentPage.goto("https://testautomationpractice.blogspot.com/");

    const [childPage] = await Promise.all([context.waitForEvent('page'), parentPage.locator(
        "button:has-text('New tab')").click()]
    )

    //Approch 1 : Switch between tabs(using context)

    const pages = context.pages();
    console.log("No of pages created : ",  pages.length);

    console.log("Title of the parent page : ",  await pages[0].title());
    console.log("Title of the child page : ", await pages[1].title());

    //Approch 2 : alternate
    console.log("Title of the parent page : ",  await parentPage.title());
    console.log("Title of the child page : ", await childPage.title());

});