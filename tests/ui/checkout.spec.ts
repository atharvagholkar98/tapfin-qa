import { expect, test } from '../../fixtures/test-fixtures';
import { checkoutData } from '../../test-data/ui/checkout-data';

test('CHECKOUT_01: selected products appear in the cart', async ({
  authenticatedUser,
  cartPage,
}) => {
  await authenticatedUser.addProductToCart('Sauce Labs Backpack');
  await authenticatedUser.addProductToCart('Sauce Labs Bike Light');

  await expect(authenticatedUser.cartBadge).toHaveText('2');
  await authenticatedUser.openCart();

  await expect(cartPage.cartTitle).toBeVisible();
  await expect(cartPage.cartItemName('Sauce Labs Backpack')).toBeVisible();
  await expect(cartPage.cartItemName('Sauce Labs Bike Light')).toBeVisible();
});

test('CHECKOUT_02: customer can complete checkout and see order confirmation', async ({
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
  await checkoutPage.finishOrder();

  await expect(checkoutPage.orderConfirmationHeading).toBeVisible();
  await expect(checkoutPage.orderConfirmationMessage).toBeVisible();
});
