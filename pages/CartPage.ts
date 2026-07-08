import { type Locator, type Page } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly productNames: Locator;
  readonly cartBadge: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {

    this.page = page;
    this.productNames = page.locator('[data-test="inventory-item-name"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async open() {

    await this.page.goto("/cart.html");
  }

  async removeProduct(productName: string) {
    const cartItem = this.page.locator('[data-test="inventory-item"]').filter({
      has: this.page.locator('[data-test="inventory-item-name"]', { hasText: productName }),
    });

    await cartItem.getByRole("button", { name: /remove/i }).click();
  }

  async goToCheckout() {
    await this.checkoutButton.click();
  }
}
