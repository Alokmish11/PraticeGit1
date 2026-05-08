import {test} from '@playwright/test';
test("Practice getBy methods", async({page})=>{
  page.goto("https://demo.nopcommerce.com/login");

  // getByRole
  await page.getByLabel("Email:").fill("testcodeautomate@example.com");

  //getByPlaceholder
  await page.getByPlaceholder('search store').fill("Laptop");

   // getByRole
  await page.getByRole('button', { name: 'Search'}).click();

  // getByText
  console.log(await page.getByText('New cust').textContent());

  // getByAltText
  console.log(await page.getByAltText('nopCommerce demo store').isVisible());

  // getByTitle
  await page.getByTitle('Show product in category Electronics').first().click();
  await page.waitForTimeout(5000); // wait 5 seconds
})

// getByTestId
test("getByTestId method practice", async({page})=>{
await page.goto("https://saucedemo.com/");
await page.getByTestId('username').fill("standard_user");
await page.waitForTimeout(5000); 

})