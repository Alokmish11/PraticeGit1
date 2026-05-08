import {chromium, test} from '@playwright/test';
test("kickstart with playwright", async({page})=>{

  // if page ficture is not used ,
  // const browser = await chromium.launch();
  // const page = await browser.newPage();

  await page.goto("https://google.com");

})
