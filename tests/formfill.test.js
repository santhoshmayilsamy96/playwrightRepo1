import {expect, test} from "@playwright/test"
import {FormFill} from "../pages/form.page"

test.describe("simle form fill action",()=>{

    test.only("form f(ill actions",async({page})=>{
        const form = new FormFill(page)
        await page.goto("https://letcode.in/forms")
        await form.enterFirstName("santhosh")
        await form.enterLastName("mayilsamy")
        await form.enterEmail("abc.gmail.com")
        await form.phoneNumber("1234567890")
        await form.addressLine1("ashcahbcb")
        await form.addressLine2("hsvjhvsaf")
        await form.state("TamilNadu")
        await form.postalCode("654324")
        await page.waitForTimeout(5000)

        page.getByRole()
        await expect(page,"sample arresrtion").toHaveTitle("sample")
        page.hover("")
    })
})
