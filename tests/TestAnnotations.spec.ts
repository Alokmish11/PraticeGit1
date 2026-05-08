import{test} from '@playwright/test';

test.describe('Annotations Practice Suite',async()=>{
test("Annotations Pratice Test 1", async({page})=>{
console.log("Starting Annotations Test1");
console.log("End Annotations Test1");
})

test("Annotations Pratice Test 2", async({page})=>{
console.log("Starting Annotations Test2");
console.log("End Annotations Test2");
})

test("Annotations Pratice Test 3", async({page})=>{
console.log("Starting Annotations Test3");
console.log("End Annotations Test3");
})
})

test.skip("Annotations Pratice Test 4", async({page})=>{
console.log("Starting Annotations Test4");
console.log("End Annotations Test4");

})
test("Annotations Pratice Test 5", async({page, browserName})=>{
  test.skip(browserName==='chromium', 'Skipping this test on Chromium browser');
console.log("Starting Annotations Test5");
console.log("End Annotations Test5");

})

test.fixme("Annotations Pratice Test 6", async({page})=>{
console.log("Starting Annotations Test6");
console.log("End Annotations Test6");

})
test("Annotations Pratice Test 7", async({page})=>{
  test.slow();
await page.goto("https://saucedemo.com/");
await page.locator("#user-name").fill("standard_user");
await page.locator("#password").fill("secret_sauce");
await page.locator("#login-button").click();
console.log("End Annotations Test7");

})