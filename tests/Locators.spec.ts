import {test} from '@playwright/test';
test("Practice Locators", async({page})=>{
  await page.goto("https://saucedemo.com/");
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("text=Login").click();
  console.log("Login Successful");

  // text locator
  const addToCartBtn =  page.locator("text=Sauce Labs Backpack");
  const removeBtn =  page.locator("text=Add to cart");

  if(await addToCartBtn.isVisible())
  {
    await addToCartBtn.click();
    console.log("Add to cart button clicked");
  }
  else if(await removeBtn.isVisible())
  {
    await removeBtn.click();
    console.log("Remove button clicked");
  }
  await page.waitForTimeout(5000); // wait 5 seconds

})

test("Locator with different strategies", async({page})=>{
  await page.goto("https://saucedemo.com/");

  // has locator : Matches element containing an element that matches an inner locator
  await page.locator(".form_group",{has : page.locator("input#user-name")}).click();
  await page.locator(".form_group",{has : page.locator("input#user-name")}).pressSequentially("standard_user");

   // hasNot locator : Matches element containing an element that matches an inner locator
  await page.locator(".form_group",{hasNot : page.locator("input#user-name")}).click();
  await page.locator(".form_group",{hasNot : page.locator("input#user-name")}).pressSequentially("secret_sauce");

  await page.locator("#login-button").click();

  // hasText locator : Matches element containing the specified text
  //await page.locator("//a",{hasText : "Sauce Labs Backpack"}).click();

  // hasNotText locator : Matches element containing the specified text
  await page.locator(".inventory_item_name",{hasNotText : /Sauce.*/}).click();

  await page.waitForTimeout(5000); // wait 5 seconds
})

