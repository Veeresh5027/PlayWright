import { test, expect, Locator } from '@playwright/test';

test("Verify Frames", async({page}) =>{
 await page.goto("https://ui.vision/demo/webtest/frames/");
 const frames =  page.frames();
 console.log("No of frames available : ", frames.length);


 //Approch 1 : using frame object
  /* const frame =  page.frame({url: "https://ui.vision/demo/webtest/frames/frame_1"})

  if(frame){
    //await frame.locator("[name='mytext1']").fill("Hello");
    await frame.fill("[name='mytext1']", "Hello")
  } else{
    console.log("Frame is not available");
  }

  await page.waitForTimeout(2000); */

    //Approch 2 : using frame locator
   await page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']").fill("John");
    await page.waitForTimeout(2000);
})

test.only("Inner Frames", async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/");

    const frame3 = page.frame({
        url: /frame_3/
    });

    if (frame3) {

        await frame3.locator("[name='mytext3']").fill("Welcome");

        const childFrames = frame3.childFrames();

        console.log(
            "Frame 3 Child frames numbers:",
            childFrames.length
        );

        const radioButton = childFrames[0].getByRole("radio", {
            name: "I am a human"
        });

        // JavaScript DOM click using TypeScript
        await radioButton.evaluate((element: HTMLElement) => {
            element.click();
        });

        await expect(radioButton).toHaveAttribute(
            "aria-checked",
            "true"
        );

        console.log("Radio button selected successfully");

    } else {
        console.log("Frame 3 not found");
    }

    await page.waitForTimeout(2000);
});
