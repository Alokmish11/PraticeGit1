import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePages } from "../pages/HomePages";
import { CartPage } from "../pages/CartPage";

test("Login to the application", async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.openApplication();
    await loginPage.login("standard_user", "secret_sauce");

    const homePage = new HomePages(page);
    //await expect(homePage.homePageTitle).toHaveText("Swag Labs");
    await homePage.backPackAddToCart();
    await expect(homePage.shoppingCartBadge).toHaveText("1");
    await expect(homePage.shoppingCartBadge).toBeVisible();
    await homePage.gotoCartPage();

    const cartPage = new CartPage(page);
    await expect(cartPage.backPackItemlink).toBeVisible();

    
})

