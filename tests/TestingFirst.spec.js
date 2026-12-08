import {test,expect} from "@playwright/test"

test("Testing URL",async({page})=>{
    await page.goto("https://www.google.com")
})