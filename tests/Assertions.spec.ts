import {test , expect} from '@playwright/test';
test("Pratice Assertion", async({page})=>{
await page.goto("https://saucedemo.com/");

await expect(page).toHaveURL(/saucedemo.com/);
await expect(page.locator('[data-set="login-button"]')).toHaveCount(1);
await expect(page.locator('[data-set="login-button"]')).toBeVisible();
await expect(page.locator('[data-set="login-button"]')).toBeEnabled();
await expect(page.locator('[data-set="login-button"]')).toHaveText("Login");
await expect(page.locator('[data-set="login-button"]')).toHaveAttribute("value", "Login");
await expect(page.locator('[data-set="login-button"]')).toHaveId("login-button");
await expect(page).toHaveTitle("Swag Labs");

// soft Assertion : continues execution even if one assertion fails
await expect.soft(page).toHaveTitle("Swag Labs");
await expect.soft(page.locator('[data-set="login-button"]')).toBeVisible();
await expect.soft(page.locator('[data-set="login-button"]')).toBeEnabled();
await expect.soft(page.locator('[data-set="login-button"]')).toHaveText("Login");
await expect.soft(page.locator('[data-set="login-button"]')).toHaveAttribute("value", "Login");
await expect.soft(page.locator('[data-set="login-button"]')).toHaveId("login-button");

})