import { expect, test } from '../../src/fixtures/test';

test.describe('Search and cart', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  for (const product of ['iPhone', 'MacBook']) {
    test(`search finds ${product}`, async ({ homePage, searchPage }) => {
      await homePage.header.search(product);
      await expect(searchPage.product(product)).toBeVisible();
    });
  }

  test('unknown product shows an empty result', async ({ homePage, searchPage }) => {
    await homePage.header.search('zzz-no-such-product');
    await expect(searchPage.emptyMessage).toBeVisible();
    await expect(searchPage.products).toHaveCount(0);
  });

  test('product can be added to the cart @smoke', async ({ homePage, searchPage, cartPage }) => {
    await homePage.header.search('iPhone');
    await searchPage.addToCart('iPhone');
    await expect(searchPage.successAlert).toContainText('You have added iPhone');
    await expect(searchPage.header.cartButton).toContainText('1 item(s)');

    await cartPage.goto();
    await expect(cartPage.rows).toHaveCount(1);
    await expect(cartPage.rows).toContainText('iPhone');
    await expect(cartPage.quantityIn(cartPage.rows)).toHaveValue('1');
  });
});
