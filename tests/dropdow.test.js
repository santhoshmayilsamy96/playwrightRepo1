import {test} from "@playwright/test"

test("dropdown",async({page})=>{
await page.goto("https://letcode.in/dropdowns")
await page.selectOption("#superheros",[{value:"aq"},{index:4},{label:"Daredevil"}])
await page.waitForTimeout(5000)

})