import {test,expect} from "@playwright/test"

test("Testing URL",async({page})=>{
    await page.goto("https://www.google.com")

    const visibleee=await page.locator("//a[text()='About']").isVisible()
    console.log(visibleee)
    // await page.getByPlaceholder("")
    //  await page.pause()
})