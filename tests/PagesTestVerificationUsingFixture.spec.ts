import {expect} from "@playwright/test";
import{test} from "../pages/fixture/pomfixture";
import { HomePages } from "../pages/HomePages";
import { CartPage } from "../pages/CartPage";

test("Login to the application", async ({page, loginpage, homepage, cartpage}) => {
    
    await loginpage.openApplication();
    await loginpage.login("standard_user", "secret_sauce");

    const homePage = new HomePages(page);
    //await expect(homePage.homePageTitle).toHaveText("Swag Labs");
    await homePage.backPackAddToCart();
    await expect(homePage.shoppingCartBadge).toHaveText("1");
    await expect(homePage.shoppingCartBadge).toBeVisible();
    await homePage.gotoCartPage();

    const cartPage = new CartPage(page);
    await expect(cartPage.backPackItemlink).toBeVisible();

    
})

