import type { Page } from '@playwright/test';
import { Header } from './components/Header';

export abstract class BasePage {
  readonly header: Header;

  constructor(protected readonly page: Page) {
    this.header = new Header(page);
  }

  /** OpenCart routes pages with a query string, e.g. index.php?route=account/login */
  protected async open(route: string): Promise<void> {
    await this.page.goto(`index.php?route=${route}`);
  }
}
