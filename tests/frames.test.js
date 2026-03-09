import {test} from "@playwright/test"

test("handling with frames",async({page})=>{
    await page.goto("")
    const frame = await page.frameLocator("css selector")
    await frame.locator("").fill()

    // another way to find the child frames'

   const childFrame= await page.frameLocator("parent").frameLocator("child")
   await childFrame.locator("").click()

   // we can use ID,Name,src to find the Iframes

   const frames =await page.frame({url:""})
   const childFrames = frames.childFrames()
   await childFrames[1].locator().click()
})