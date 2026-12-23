import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly inventoryContainer: Locator;
  readonly pageTitle: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;
  readonly productPrices: Locator;
  private readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
    this.pageTitle = page.getByText('Products', { exact: true });
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.sortDropdown = page.getByRole('combobox');
    this.productPrices = page.locator('[data-test="inventory-item-price"]');
  }

  async addProductToCart(productName: string): Promise<void> {
    const product = this.inventoryContainer
      .locator('[data-test="inventory-item"]')
      .filter({ has: this.page.getByText(productName, { exact: true }) });

    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async sortPricesLowToHigh(): Promise<void> {
    await this.sortDropdown.selectOption({ label: 'Price (low to high)' });
  }
}
