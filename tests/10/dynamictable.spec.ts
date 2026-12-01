import { test, expect, Locator } from '@playwright/test';

test("Verify dynamic table", async({page}) => {
    await page.goto("https://practice.expandtesting.com/dynamic-table");
    const table:Locator = page.locator("table.table tbody");

    //select all the rows and find the no of rows
    const rows:Locator[] =await  table.locator("tr").all();
    console.log("No of rows in table : ", rows);
    expect(rows).toHaveLength(4);

    //Step 1: For chrome process get the value of cpu load 
    //Read all the rows to check the chrome presence
    let cpuLoad = '';
    for(const row of rows){
        const processName:string = await row.locator("td").nth(0).innerText();
        if(processName === 'Chrome'){
            cpuLoad = await row.locator("td",{hasText:'%'}).innerText();
            console.log("CPU Load of chrome is ", cpuLoad);
            break;
        }
    }

    //compare it with yellow box label
    const yellowboxtext:string = await page.locator("#chrome-cpu").innerText();
    console.log("CPU load from yellow box : ", yellowboxtext);

    expect(yellowboxtext).toContain(cpuLoad);

    await page.waitForTimeout(2000);
})