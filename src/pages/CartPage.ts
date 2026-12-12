import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly rows: Locator;

  constructor(page: Page) {
    super(page);
    this.rows = page.locator('#content .table-responsive tbody tr');
  }

  async goto(): Promise<void> {
    await this.open('checkout/cart');
  }

  quantityIn(row: Locator): Locator {
    return row.locator('input[name^="quantity"]');
  }
}
