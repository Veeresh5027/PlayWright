import { test, expect, Locator, Page} from '@playwright/test';

/* test("Jquery datepicker", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const dateInput:Locator = page.locator("#datepicker");
    expect(dateInput).toBeVisible();

    //Approch 1: fill method
    // dateInput.fill("09/21/1997");

    //Approch 2: using date picker
    await dateInput.click();

    //select target range
    const year = '2027'
    const month = 'September'
    const date = '21';

    while(true){
       const currentmonth = await page.locator(".ui-datepicker-month").textContent();
       const currentyear = await page.locator(".ui-datepicker-year").textContent();

       if(currentmonth === month && currentyear === year){
        break;
       }

       //future
       await page.locator(".ui-datepicker-next").click();
    }

    const allDates = await page.locator(".ui-datepicker-calendar td").all();

    for(let dt of allDates){
        const dateText = await dt.innerText();
        if(dateText === date){
            await dt.click();
            break;
        }
    }

    await page.waitForTimeout(5000);
})  */



async function selectDate(
    page: Page,
    targetDate: string,
    targetMonth: string,
    targetYear: string,
    isFuture: boolean
) {
    const monthLocator = page.locator(".ui-datepicker-month");
    const yearLocator = page.locator(".ui-datepicker-year");
    const navButton = isFuture
        ? page.locator(".ui-datepicker-next")
        : page.locator(".ui-datepicker-prev");

    for (let i = 0; i < 240; i++) {
        const currentMonth = (await monthLocator.textContent())?.trim();
        const currentYear = (await yearLocator.textContent())?.trim();

        if (currentMonth === targetMonth && currentYear === targetYear) {
            break;
        }

        await expect(navButton).toBeEnabled();
        await navButton.click();
    }

    await page
        .locator(".ui-datepicker-calendar td a")
        .getByText(targetDate, { exact: true })
        .click();
}

test("Jquery datepicker", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const dateInput: Locator = page.locator("#datepicker");
    await expect(dateInput).toBeVisible();
    await dateInput.click();

    await selectDate(page, '21', 'September', '2027', true);
    await expect(dateInput).toHaveValue("09/21/2027");
});
