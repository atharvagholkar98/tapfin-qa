import { expect, test } from '../../fixtures/test-fixtures';

test('SORT_01: products are sorted by price from low to high', async ({
  authenticatedUser,
}) => {
  await authenticatedUser.sortPricesLowToHigh();

  const prices = (
    await authenticatedUser.productPrices.allTextContents()
  ).map((price) => Number(price.replace('$', '').trim()));
  expect(prices.length).toBeGreaterThan(0);

  for (let index = 1; index < prices.length; index ++) {
    expect(prices[index]).toBeGreaterThanOrEqual(prices[index - 1]);
  }
});
