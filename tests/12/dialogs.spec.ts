import { test, expect, Locator } from '@playwright/test';

test("Simple dialog", async({page}) =>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', (dialog) => {
        console.log("Dialog type is ", dialog.type()); //return type 
        expect(dialog.type()).toContain('alert')
        console.log("Dialog message is ", dialog.message()); //return message
        expect(dialog.message()).toContain('I am an alert box!')
        dialog.accept();
    })

    await page.locator("#alertBtn").click();
    await page.waitForTimeout(2000);

})

test("Confirmation dialog", async({page}) =>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', (dialog) => {
        console.log("Dialog type is ", dialog.type()); //return type 
        expect(dialog.type()).toContain('confirm')
        console.log("Dialog message is ", dialog.message()); //return message
        expect(dialog.message()).toContain('Press a button!')
        // dialog.accept();
        dialog.dismiss();
    })

    await page.locator("#confirmBtn").click();

    const text:string = await page.locator("#demo").innerText();
    console.log("Output text is ", text )
    expect(page.locator('#demo')).toHaveText("You pressed Cancel!")
    await page.waitForTimeout(2000);

})

test.only("prompt dialog", async({page}) =>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', (dialog) => {
        console.log("Dialog type is ", dialog.type()); //return type 
        expect(dialog.type()).toContain('prompt')
        console.log("Dialog message is ", dialog.message()); //return message
        expect(dialog.message()).toContain('Please enter your name:')
        expect(dialog.defaultValue()).toContain("Harry Potter")
        dialog.accept("John"); //it will replace old value 
        // dialog.dismiss();
    })

    await page.locator("#promptBtn").click();

    const text:string = await page.locator("#demo").innerText();
    console.log("Output text is ", text )
    expect(page.locator('#demo')).toHaveText("Hello John! How are you today?")
    await page.waitForTimeout(2000);

}) 