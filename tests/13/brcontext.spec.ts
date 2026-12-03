import { test, expect, chromium, firefox, webkit} from "@playwright/test";

test("Browser Context", async () => {
    const browser = await chromium.launch();
    // const browser = await firefox.launch();
    // const browser = await webkit.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(2000);
    await context.close();
});

test("Creating 2 pages from one context", async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page1 = await context.newPage();
    const page2 = await context.newPage();
    console.log("No of pages in context: " + context.pages().length);
    await page1.goto("https://playwright.dev/");
    await page2.goto("https://www.selenium.dev/");
    await page1.waitForTimeout(2000);
    await page2.waitForTimeout(2000);
    await context.close();
});