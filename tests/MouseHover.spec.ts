import{test} from "@playwright/test"
test("Mouse hover test", async ({page}) =>{
    await page.goto("https://the-internet.herokuapp.com/hovers");
    await page.locator('.figure').first().hover();

})