import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly cartTitle: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.cartTitle = page.getByText('Your Cart', { exact: true });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  cartItemName(productName: string): Locator {
    return this.page.getByText(productName, { exact: true });
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
