import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SearchResultsPage extends BasePage {
  readonly products: Locator;
  readonly emptyMessage: Locator;
  readonly successAlert: Locator;

  constructor(page: Page) {
    super(page);
    this.products = page.locator('.product-thumb');
    this.emptyMessage = page.getByText('There is no product that matches the search criteria.');
    this.successAlert = page.locator('.alert-success');
  }

  product(name: string): Locator {
    return this.products.filter({ has: this.page.getByRole('link', { name, exact: true }) });
  }

  async addToCart(name: string): Promise<void> {
    await this.product(name).getByRole('button', { name: 'Add to Cart' }).click();
  }
}
