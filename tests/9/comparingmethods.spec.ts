import { test, expect, Locator } from '@playwright/test';

test("Comparing methods", async({page}) =>{
    await page.goto("https://demowebshop.tricentis.com/");

    const products:Locator = page.locator('.product-title'); //6

    //1. innertext() vs textcontent()
    /* // console.log(await products.nth(1).innerText());
    // console.log(await products.nth(1).textContent());

    const count:number = await products.count();

    for (let i = 0; i<count; i++) {
        // const productName = await products.nth(i).innerText();
        const productName = await products.nth(i).textContent();
        console.log(productName?.trim());   
    } */

    //2. allInnerText() vs allTextContent()
   /*  // const allProducts:string[] = await products.allInnerTexts();
    const allProducts:string[] = await products.allTextContents();
    const trimmedProducts:string[] = allProducts.map(text => text.trim());
    console.log(trimmedProducts); */

    //3. all()
    const allLocators:Locator[] = await products.all();
    console.log(allLocators);
    console.log(await allLocators[1].innerText());

    for(let prodLoc of allLocators){
        console.log(await prodLoc.innerText())
    }

})