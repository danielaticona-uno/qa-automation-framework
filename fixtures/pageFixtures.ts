import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { SignupPage } from '../pages/SignupPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { PaymentPage } from '../pages/PaymentPage';

/**
 * fixtures/pageFixtures.ts
 * ------------------------
 * WHY CUSTOM FIXTURES INSTEAD OF `new HomePage(page)` INSIDE EVERY TEST:
 * Without this, every single test file repeats:
 *
 *     test('...', async ({ page }) => {
 *       const homePage = new HomePage(page);
 *       const loginPage = new LoginPage(page);
 *       ...
 *     });
 *
 * That's boilerplate duplicated across every spec file, and if a Page
 * Object's constructor ever needs extra setup (e.g. injecting a logger),
 * every test file would need editing. Playwright's fixture system lets us
 * declare "this test needs a homePage" and have Playwright construct and
 * inject it automatically — tests stay focused on behavior, not setup.
 */
type PageFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  productsPage: ProductsPage;
  signupPage: SignupPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
};

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  signupPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },
});

export { expect } from '@playwright/test';
