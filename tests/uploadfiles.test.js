import {test} from "@playwright/test"

test("file upload",async({page})=>{

    await page.goto("https://letcode.in/file")
    page.on("filechooser",async (filechooser)=>{
        await filechooser.setFiles("C:\\Users\\santhosh\\Desktop\\playwright_santhosh\\files\\Internal_Support_DOP_Flex 07-Sep-2025 10_19.xlsx")
    })
    await page.click("(//label[@class='file-label'])[1]")
    await page.waitForTimeout(5000)

})