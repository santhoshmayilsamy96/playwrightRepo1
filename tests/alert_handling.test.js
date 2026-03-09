import {test} from "@playwright/test"
import { TIMEOUT } from "node:dns"

test.only("handling the alert",async ({page})=>{
    await page.goto("https://letcode.in/alert")
     page.on("dialog",async (dialog)=>{
        await dialog.accept("santhosh")
        const val = dialog.message()
        const defaultval = dialog.defaultValue()
        console.log(val)
        console.log(defaultval)

    })
    await page.click("#prompt")
    await page.waitForTimeout(5000)
})