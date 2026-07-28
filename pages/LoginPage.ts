import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { HomePage } from './HomePage';

/**
 * LoginPage
 * ---------
 * WHY PAGE CHAINING (login() returns HomePage, not void):
 * After a successful login, the user always lands on HomePage. If `login()`
 * returned void, every test would need to do:
 *
 *     await loginPage.login(email, pass);
 *     const homePage = new HomePage(page);   // <-- test has to know this
 *
 * That means test code knows implementation details of navigation flow.
 * By having `login()` return `new HomePage(this.page)`, the test reads as
 * a chain of "what happens next", and the Page Object — not the test —
 * owns the knowledge of where login leads:
 *
 *     const homePage = await loginPage.login(email, pass);
 *     await homePage.searchProduct('dress');
 *
 * This is the "Page Chaining" pattern, common in mature POM frameworks
 * (e.g. Selenium's PageFactory chaining, Playwright community conventions).
 */
export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly loginErrorText: Locator;

  // Signup section (same page on Automation Exercise)
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('input[data-qa="login-email"]');
    this.passwordInput = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.loginErrorText = page.locator('p:has-text("incorrect")');

    this.signupNameInput = page.locator('input[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');
  }

  async open(): Promise<void> {
    await this.goto('/login');
  }

  async login(email: string, password: string): Promise<HomePage> {
    await this.fillText(this.emailInput, email);
    await this.fillText(this.passwordInput, password);
    await this.clickElement(this.loginButton);
    return new HomePage(this.page);
  }

  async startSignup(name: string, email: string): Promise<void> {
    await this.fillText(this.signupNameInput, name);
    await this.fillText(this.signupEmailInput, email);
    await this.clickElement(this.signupButton);
  }

  async getLoginErrorMessage(): Promise<string> {
    return this.getText(this.loginErrorText);
  }
}
