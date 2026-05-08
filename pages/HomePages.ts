import { Page, Locator } from "@playwright/test";

export class HomePages {
  readonly page: Page;
  readonly homePageTitle: Locator;
  readonly backPackAddToCartButton: Locator;
  readonly shoppingCartBadge: Locator;
  readonly shoppingCartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.homePageTitle = page.locator(".app_logo");
    this.backPackAddToCartButton = page.locator("#add-to-cart-sauce-labs-backpack");
    this.shoppingCartBadge = page.locator(".shopping_cart_badge");
    this.shoppingCartLink = page.locator(".shopping_cart_link");
  }

  async backPackAddToCart() {
    await this.backPackAddToCartButton.click();
  }

  async gotoCartPage() {
    await this.shoppingCartLink.click();
  }
}