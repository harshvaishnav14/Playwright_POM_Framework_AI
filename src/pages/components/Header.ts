import type { Locator, Page } from '@playwright/test';

export class Header {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly cartButton: Locator;

  constructor(page: Page) {
    this.searchInput = page.getByPlaceholder('Search');
    this.searchButton = page.locator('#search button');
    this.cartButton = page.locator('#cart > button');
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }
}
