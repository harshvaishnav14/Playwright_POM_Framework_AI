import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountPage extends BasePage {
  readonly heading: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
   this.heading = page
  .locator('#content')
  .getByRole('heading', { name: 'My Account', exact: true });
    this.logoutLink = page.locator('#column-right').getByRole('link', { name: 'Logout' });
  }
}
