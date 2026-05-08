import {expect, test} from '@playwright/test'

test("Handle new page", async ({context}) => {
    const page = await context.newPage();
    await page.goto("https://testpages.eviltester.com/styled/windows-test.html");
    await expect(page).toHaveTitle("Windows Links Test Page | Test Pages");
    const pagePromise = context.waitForEvent("page");
    await page.locator("id=gobasicajax").click();
    const newPage = await pagePromise;
    await newPage.locator("[name=submitbutton]").click();

})