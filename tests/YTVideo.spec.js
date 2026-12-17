import {test,expect} from "@playwright/test"

test("YT test",async({page})=>{
    await page.goto("https://www.youtube.com/watch?v=TUyatqNvu6Q");
    const text=await page.locator("//h1[@class='style-scope ytd-watch-metadata']").textContent() 
    await expect(text).toContain("UPSC")
})