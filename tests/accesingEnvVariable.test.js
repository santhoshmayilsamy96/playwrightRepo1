import {test} from "@playwright/test"
require("dotenv").config();

test("env variables",async({page})=>{
    const username = process.env.username
    const password = process.env.password
    const URL = process.env.URL

    console.log(username,password)
    console.log(URL)
})