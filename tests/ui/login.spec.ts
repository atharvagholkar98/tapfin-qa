import { expect, test } from '../../fixtures/test-fixtures';
import { loginData } from '../../test-data/ui/login-data';

test('LOGIN_01: valid user successfully logs in and sees the Products page', async ({
  loginPage,
  inventoryPage,
}) => {
  await loginPage.navigate();
  await loginPage.login(
    loginData.validUser.username,
    loginData.validUser.password,
  );

  await expect(inventoryPage.pageTitle).toHaveText('Products');
  await expect(inventoryPage.inventoryContainer).toBeVisible();
});

test('LOGIN_02: locked-out user sees the correct error message', async ({
  loginPage,
}) => {
  await loginPage.navigate();
  await loginPage.login(
    loginData.lockedOutUser.username,
    loginData.lockedOutUser.password,
  );

  await expect(loginPage.errorMessage).toHaveText(
    loginData.expectedErrors.lockedOut,
  );
});

test('LOGIN_03: submitting an empty form displays the username-required error', async ({
  loginPage,
}) => {
  await loginPage.navigate();
  await loginPage.submitEmptyForm();

  await expect(loginPage.errorMessage).toHaveText(
    loginData.expectedErrors.emptyUsername,
  );
});
