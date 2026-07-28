import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { HeaderComponent } from '../components/HeaderComponent';
import { LoginPage } from './LoginPage';
import { ProductsPage } from './ProductsPage';

/**
 * HomePage
 * --------
 * Demonstrates COMPOSITION over inheritance for shared UI: instead of
 * HomePage extending some "PageWithHeader" class, it HOLDS a HeaderComponent
 * instance (`this.header`). This keeps the class hierarchy shallow (only
 * BasePage -> HomePage) while still reusing all header behavior:
 *
 *     await homePage.header.goToCart();
 *
 * If we used inheritance instead (HomePage extends HeaderPage extends
 * BasePage), every new shared fragment (footer, sidebar, subscribe box)
 * would force deeper and deeper inheritance chains — a well-known anti-
 * pattern ("fragile base class" / inheritance for code reuse instead of
 * for "is-a" relationships).
 *
 * NOTE: search functionality was originally (incorrectly) assumed to live
 * here. Live DOM verification showed #search_product/#submit_search are
 * actually on /products, so search now lives in ProductsPage instead.
 */
export class HomePage extends BasePage {
  readonly header: HeaderComponent;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
  }

  async open(): Promise<void> {
    await this.goto('/');
  }

  async goToLoginPage(): Promise<LoginPage> {
    await this.header.goToSignupLogin();
    return new LoginPage(this.page);
  }

  async goToProductsPage(): Promise<ProductsPage> {
    await this.header.goToProducts();
    return new ProductsPage(this.page);
  }
}
