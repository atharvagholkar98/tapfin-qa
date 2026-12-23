import type { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly itemTotalText: Locator;
  readonly taxText: Locator;
  readonly totalText: Locator;
  readonly orderConfirmationHeading: Locator;
  readonly orderConfirmationMessage: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.postalCodeInput = page.getByRole('textbox', { name: 'Zip/Postal Code' });
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.itemTotalText = page.getByText(/^Item total:/);
    this.taxText = page.getByText(/^Tax:/);
    this.totalText = page.getByText(/^Total:/);
    this.orderConfirmationHeading = page.getByRole('heading', {
      name: 'Thank you for your order!',
    });
    this.orderConfirmationMessage = page.locator('[data-test="complete-text"]');
  }

  async enterCustomerInformation(
    firstName: string,
    lastName: string,
    postalCode: string,
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }
}
