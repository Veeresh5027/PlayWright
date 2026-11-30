import { test, expect, Locator } from '@playwright/test';

test("Static web table", async({page}) => {

   await page.goto("https://testautomationpractice.blogspot.com/")

   const table:Locator = page.locator("table[name='BookTable'] tbody")
   await expect(table).toBeVisible();

   //1. count no of rows in a table.
   const rows:Locator = table.locator("tr");
   await expect(rows).toHaveCount(7); //7  //approch 1

   const rowCount:number = await rows.count();
   console.log("No of rows are : ", rowCount);

   expect(rowCount).toBe(7); //approch 2

   //2. count the no of columns
    const columns:Locator = table.locator("tr th");
    await expect(columns).toHaveCount(4); //4  //approch 1

    const columnCount:number = await columns.count();
   console.log("No of rows are : ", columnCount);

   expect(columnCount).toBe(4); //approch 2

   //3. Read all the data from 2nd row
   const secondRowCells:Locator = rows.nth(2).locator("td");
   const secondRowTexts:string[] = await secondRowCells.allInnerTexts();
   console.log("2nd row data : " ,secondRowTexts);
   await expect(secondRowCells).toHaveText([ 'Learn Java', 'Mukesh', 'Java', '500' ]);

   //4. Read all the data  from table(Excluding header)

   console.log("Printing all the data...")

   const allRowData = rows.all();

   console.log("Bookname    Author    Subject    Price")

   for(let row of (await allRowData).slice(1)){
    const cols = await row.locator("td").allInnerTexts();
    console.log(cols)
   }

   //5. Books written by Mukhesh
    const mukeshBooks:string[] = [];

 for(let row of (await allRowData).slice(1)){
    const cells = await row.locator("td").allInnerTexts();
    const author = cells[1];
    const books = cells[0];

    if(author === "Mukesh"){
        console.log(`${author} \t ${books}`)
        mukeshBooks.push(books)
    }
 }
 expect(mukeshBooks).toHaveLength(2);

 //6. Total price  of all the books
    let totalprice:number = 0
    for(let row of (await allRowData).slice(1)){
        const cells = await row.locator("td").allInnerTexts();
        const price = cells[3]
        totalprice = totalprice + parseInt(price)
    }

    console.log("Total price of all books are :", totalprice);
    expect(totalprice).toBe(7100);
})