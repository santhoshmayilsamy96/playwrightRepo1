import {test} from "@playwright/test"

test("find multiple elements",async({page})=>{
    await page.goto("https://letcode.in/edit")
    const elements =  page.locator(".content ol>li")
    const allElements = await elements.allTextContents()
    console.log(allElements)
})