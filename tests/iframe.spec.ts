import {test} from '@playwright/test'
test('Handle iframe with Name', async ({page}) => {
  await page.goto('https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_form');
  const frame = page.frame("iframeResult");
  await frame?.locator("#fname").fill("John");

})

test('Handle iframe with URL', async ({page}) => {
  await page.goto('https://www.w3schools.com/html/html_iframe.asp');
  const frame = page.frame({url: "https://www.w3schools.com/html/default.asp"});
  await frame?.getByLabel('Button to open search field').click();
  await frame?.getByPlaceholder('Search...').fill("HTML");
})

test('Handle iframe with framelocator Method', async ({page}) => {
  await page.goto('https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_form');

})

