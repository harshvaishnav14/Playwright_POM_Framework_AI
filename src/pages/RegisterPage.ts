import type { Locator, Page } from '@playwright/test';
import type { User } from '../data/userFactory';
import { BasePage } from './BasePage';

export class RegisterPage extends BasePage {
  readonly successHeading: Locator;
  readonly warning: Locator;

  constructor(page: Page) {
    super(page);
    this.successHeading = page.getByRole('heading', { name: 'Your Account Has Been Created!' });
    this.warning = page.locator('.alert-danger');
  }

  async goto(): Promise<void> {
    await this.open('account/register');
  }

  async submit(): Promise<void> {
    await this.page.locator('input[value="Continue"]').click();
  }

  async register(user: User): Promise<void> {
    await this.page.locator('#input-firstname').fill(user.firstName);
    await this.page.locator('#input-lastname').fill(user.lastName);
    await this.page.locator('#input-email').fill(user.email);
    await this.page.locator('#input-telephone').fill(user.telephone);
    await this.page.locator('#input-password').fill(user.password);
    await this.page.locator('#input-confirm').fill(user.password);
    await this.page.locator('input[name="agree"]').check();
    await this.submit();
  }
}
