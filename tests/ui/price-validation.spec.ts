import { expect, test } from '../../fixtures/test-fixtures';
import { checkoutData } from '../../test-data/ui/checkout-data';

test('PRICE_01: displayed item total plus tax equals the total', async ({
  authenticatedUser,
  cartPage,
  checkoutPage,
}) => {
  await authenticatedUser.addProductToCart('Sauce Labs Backpack');
  await authenticatedUser.addProductToCart('Sauce Labs Bike Light');
  await authenticatedUser.openCart();
  await cartPage.proceedToCheckout();

  await checkoutPage.enterCustomerInformation(
    checkoutData.customer.firstName,
    checkoutData.customer.lastName,
    checkoutData.customer.postalCode,
  );
  await checkoutPage.continueToOverview();

  await expect(checkoutPage.itemTotalText).toBeVisible();
  await expect(checkoutPage.taxText).toBeVisible();
  await expect(checkoutPage.totalText).toBeVisible();

  const itemTotal = Number(
    (await checkoutPage.itemTotalText.innerText()).replace('Item total: $', ''),
  );
  const tax = Number(
    (await checkoutPage.taxText.innerText()).replace('Tax: $', ''),
  );
  const total = Number(
    (await checkoutPage.totalText.innerText()).replace('Total: $', ''),
  );

  expect(
    itemTotal + tax,
    'Displayed item total plus tax should equal the displayed total',
  ).toBeCloseTo(total, 2);
});
