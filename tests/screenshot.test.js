import {test,expect} from "@playwright/test"

test("taking screenshot",async({page})=>{

    await test.step("Navigating to the URL",async()=>{
        await page.goto("https://letcode.in/")
    })
    await test.step("Going to the workspace",async()=>{
        await page.getByRole("link").filter({hasText:"Work-Space"}).click();
        await page.locator("(//a[@class='card-footer-item'])[3]").click()
    })
    await test.step("taking the screen shot",async()=>{
        await page.getByText(/Button Hold!/i).click([{ delay: 2000 },{button:"right"}]);
        const locat = await page.locator("(//button[@id='isDisabled'])[2]");
        await locat.screenshot({path:"Button.png"})
    })
    await test.step("asserting the text",async()=>{
        try{
           await expect(page.locator("(//button[@id='isDisabled'])[2]"),"checking the button has been long pressed or not").toHaveText(/Button has been long pressed/i)
        }
        catch(error){
            throw new Error (`error message is ${error}`)
        }
    })
})