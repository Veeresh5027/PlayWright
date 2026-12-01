import { test, expect } from '@playwright/test';

test('Booking datepicker', async({page}) => {
    await page.goto("https://www.booking.com/");

    //close sign-in / register pop-up if it appears
    const dismissBtn = page.locator('button[aria-label="Dismiss sign-in info."]');
    try {
        await dismissBtn.waitFor({ state: 'visible', timeout: 5000 });
        await dismissBtn.click();
    } catch {
        // pop-up did not appear
    }

    //click on datepicker field to open calendar
    const datesField = page.getByTestId('searchbox-dates-container').or(page.getByTestId('searchbox-date-container'));
    await datesField.first().click();

    const calendar = page.getByTestId('searchbox-datepicker-calendar');
    await expect(calendar).toBeVisible();

    //checkin date selection
    let checkinYear:string = '2027'
    let checkinMonth:string = 'June'
    let checkinDay:string = '20'

    //navigate through calendar to find the specific checkin month and year
    while(true){
        const checkInMonthYear = await calendar.locator("h3").nth(0).innerText();
        const currentMonth = checkInMonthYear.split(" ")[0];
        const currentYear = checkInMonthYear.split(" ")[1];

        if(currentMonth === checkinMonth && currentYear === checkinYear){
            break;
        }
        else{
            await page.locator('button[aria-label="Next month"]').click();
        }
    }

    //Select specific checkin date
    let allCheckinDates = await calendar.locator("table tbody td").all();
    let checkInDateSelected = false;

    for(let date of allCheckinDates){
        const dateText = (await date.innerText()).trim();
        if(dateText === checkinDay){
            await date.click();
            checkInDateSelected = true;
            break;
        }
    }

    expect(checkInDateSelected).toBeTruthy();

    //checkout date selection
    let checkoutYear:string = '2027'
    let checkoutMonth:string = 'July'
    let checkoutDay:string = '25'

    //navigate through calendar to find the specific checkout month and year
    while(true){
        const checkOutMonthYear = await calendar.locator("h3").nth(0).innerText();
        const currentMonth = checkOutMonthYear.split(" ")[0];
        const currentYear = checkOutMonthYear.split(" ")[1];

        if(currentMonth === checkoutMonth && currentYear === checkoutYear){
            break;
        }
        else{
            await page.locator('button[aria-label="Next month"]').click();
        }
    }

    //Select specific checkout date
    let allCheckoutDates = await calendar.locator("table tbody td").all();
    let checkOutDateSelected = false;

    for(let date of allCheckoutDates){
        const dateText = (await date.innerText()).trim();
        if(dateText === checkoutDay){
            await date.click();
            checkOutDateSelected = true;
            break;
        }
    }

    //Assertion to confirm both dates selected..
    expect(checkOutDateSelected).toBeTruthy();
})