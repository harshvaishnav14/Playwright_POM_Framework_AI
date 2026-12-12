import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly warning: Locator;

  constructor(page: Page) {
    super(page);
    this.warning = page.locator('.alert-danger');
  }

  async goto(): Promise<void> {
    await this.open('account/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.page.locator('#input-email').fill(email);
    await this.page.locator('#input-password').fill(password);
    await this.page.locator('input[value="Login"]').click();
  }
}
