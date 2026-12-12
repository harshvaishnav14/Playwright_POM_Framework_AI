import { buildUser } from '../../src/data/userFactory';
import { expect, test } from '../../src/fixtures/test';

test.describe('Account', () => {
  test('new user can register @smoke', async ({ registerPage, accountPage }) => {
    await registerPage.goto();
    await registerPage.register(buildUser());
    await expect(registerPage.successHeading).toBeVisible();
    await expect(accountPage.logoutLink).toBeVisible();
  });

  test('registered user can log in again', async ({
    registerPage,
    loginPage,
    accountPage,
    page,
    context,
  }) => {
    const user = buildUser();
    await registerPage.goto();
    await registerPage.register(user);
    await expect(registerPage.successHeading).toBeVisible();
    await context.clearCookies();

    await loginPage.goto();
    await loginPage.login(user.email, user.password);

    await expect(page).toHaveURL(/route=account\/account/);
    await expect(accountPage.heading).toBeVisible();
    await expect(accountPage.logoutLink).toBeVisible();
  });

  test('invalid login shows a warning', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(buildUser().email, 'wrong-password');
    await expect(loginPage.warning).toContainText(
      'Warning: No match for E-Mail Address and/or Password.',
    );
  });

  test('empty registration form is rejected', async ({ registerPage, page }) => {
    await registerPage.goto();
    await registerPage.submit();
    await expect(registerPage.warning).toContainText('Privacy Policy');
    for (const message of [
      'First Name must be between 1 and 32 characters!',
      'Last Name must be between 1 and 32 characters!',
      'E-Mail Address does not appear to be valid!',
      'Telephone must be between 3 and 32 characters!',
      'Password must be between 4 and 20 characters!',
    ]) {
      await expect(page.getByText(message)).toBeVisible();
    }
  });
});
