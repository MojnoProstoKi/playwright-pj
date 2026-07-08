import { type Locator, type Page } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortDropdown: Locator;
  readonly productPrices: Locator;
  readonly productItem: Locator;
  readonly productName: Locator;

  constructor(page: Page) {

    this.page = page;
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.productPrices = page.locator('[data-test="inventory-item-price"]');
    this.productItem = page.locator('[data-test="inventory-item"]');
    this.productName = page.locator('[data-test="inventory-item-name"]');
  }

  async open() {
    await this.page.goto("/inventory.html");
  }

  async addProduct(productName: string) {
    const productCard = this.productItem.filter({
      has: this.productName.filter({ hasText: productName }),
    });

    await productCard.getByRole("button").click();
  }

 async removeInventoryProduct(productName: string) {
    const productCard = this.productItem.filter({
      has: this.productName.filter({ hasText: productName }),
    });

    await productCard.getByRole("button").click();
  }
  async openCart() {
    await this.cartLink.click();
  }

  async sortByPriceLowToHigh() {
    await this.sortDropdown.selectOption("lohi");
  }

  async getPrices() {
    const pricesText = await this.productPrices.allTextContents();
    return pricesText.map((price) => Number(price.replace("$", "")));
  }
}
