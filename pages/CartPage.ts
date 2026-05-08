import { Page, Locator } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly backPackItemlink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.backPackItemlink = page.locator(".cart_item .inventory_item_name");
  }
}
