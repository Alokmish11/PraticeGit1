import { expect , test } from "@playwright/test";
test('Handle Check Boxes', async ({page}) =>{
  await page.goto('https://artoftesting.com/samplesiteforselenium');
  await page.locator('.Automation').check();
  const isChecked = await page.locator('.Automation').isChecked();
  console.log(`Automation checkbox checked: ${isChecked}`);
  await page.locator('.Performance').check();
  //await page.locator('.Performance').uncheck();
  const isPerformanceChecked = await page.locator('.Performance').isChecked();
  console.log(`Performance checkbox checked: ${isPerformanceChecked}`);
})