import {locator} from "../locators/locator"
export class FormFill{
    /**@param {import("@playwright/test").Page} page */
    constructor(page){
        this.page=page
    }
    async enterFirstName(Fname){
        await this.page.locator(locator.firstName).fill(Fname)
    }
    async enterLastName(Lname){
        await this.page.locator(locator.lastName).fill(Lname)
    }
    async enterEmail(email){
        await this.page.locator(locator.email).fill(email)
    }
    async phoneNumber(number){
        await this.page.locator(locator.phoneNumber).fill(number)
    }
    async addressLine1(addressline1){
        await this.page.locator(locator.addressLine1).fill(addressline1)
    }
    async addressLine2(addressLine2){
        await this.page.locator(locator.addressLine2).fill(addressLine2)
    }
    async state(State){
        await this.page.locator(locator.state).fill(State)
    }
    async postalCode(postalcode){
        await this.page.locator(locator.postalCode).fill(postalcode)
    }
}
