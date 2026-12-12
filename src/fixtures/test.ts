import { test as base } from '@playwright/test';
import { BookingClient } from '../api/BookingClient';
import { ChinookDb } from '../db/ChinookDb';
import { AccountPage } from '../pages/AccountPage';
import { CartPage } from '../pages/CartPage';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

interface Fixtures {
  accountPage: AccountPage;
  cartPage: CartPage;
  homePage: HomePage;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  searchPage: SearchResultsPage;
  bookingClient: BookingClient;
  db: ChinookDb;
}

/** Fixtures create objects only when a test asks for them, and clean up afterwards. */
export const test = base.extend<Fixtures>({
  accountPage: async ({ page }, use) => use(new AccountPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  homePage: async ({ page }, use) => use(new HomePage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  searchPage: async ({ page }, use) => use(new SearchResultsPage(page)),
  bookingClient: async ({ request }, use) => use(new BookingClient(request)),
  db: async ({}, use, testInfo) => {
    const db = ChinookDb.fromCopy(testInfo.outputPath('chinook.sqlite'));
    await use(db);
    db.close();
  },
});

export { expect } from '@playwright/test';
