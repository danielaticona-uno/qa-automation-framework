import { Page, Locator } from '@playwright/test';
import { BasePage } from '../pages/base/BasePage';

/**
 * HeaderComponent
 * ---------------
 * WHY A COMPONENT OBJECT (separate from a Page Object):
 * The navbar/header appears on nearly every page of the site (Home, Products,
 * Cart, Login...). If each Page Object declared its own "Home", "Products",
 * "Cart" locators, we'd have the same locators duplicated across 5+ files —
 * and a single site change (e.g. renaming a nav link) would require editing
 * all of them.
 *
 * Instead, HeaderComponent is instantiated ONCE per Page Object (composition)
 * and reused. This is the Component Object pattern: a Component Object
 * represents a reusable UI fragment, not a full page/route.
 *
 * It extends BasePage purely to reuse the same low-level interaction helpers
 * (clickElement, expectVisible, etc.) — it is not itself a "page" with a URL.
 */
export class HeaderComponent extends BasePage {
  readonly logo: Locator;
  readonly homeLink: Locator;
  readonly productsLink: Locator;
  readonly cartLink: Locator;
  readonly signupLoginLink: Locator;
  readonly logoutLink: Locator;
  readonly loggedInAsText: Locator;

  constructor(page: Page) {
    super(page);
    this.logo = page.locator('.logo');
    this.homeLink = page.locator('a[href="/"]').first();
    this.productsLink = page.locator('a[href="/products"]');
    this.cartLink = page.locator('a[href="/view_cart"]');
    this.signupLoginLink = page.locator('a[href="/login"]');
    this.logoutLink = page.locator('a[href="/logout"]');
    this.loggedInAsText = page.locator('a:has-text("Logged in as")');
  }

  async goToProducts(): Promise<void> {
    await this.clickElement(this.productsLink);
  }

  async goToCart(): Promise<void> {
    await this.clickElement(this.cartLink);
  }

  async goToSignupLogin(): Promise<void> {
    await this.clickElement(this.signupLoginLink);
  }

  async logout(): Promise<void> {
    await this.clickElement(this.logoutLink);
  }

  async isUserLoggedIn(): Promise<boolean> {
    return this.isVisible(this.loggedInAsText);
  }
}
