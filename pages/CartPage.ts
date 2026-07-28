import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { HeaderComponent } from '../components/HeaderComponent';

/**
 * CartPage
 * --------
 * ⚠️ VERIFICATION STATUS: `.cart_description` / `.cart_total_price` class
 * names are based on documented conventions for this practice site, not
 * confirmed via live DOM inspection in this session. Flagged for review
 * before relying on them in CI (same rule as SignupPage).
 */
export class CartPage extends BasePage {
  readonly header: HeaderComponent;
  readonly cartItemRows: Locator;
  readonly proceedToCheckoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.cartItemRows = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutButton = page.locator('a:has-text("Proceed To Checkout")');
  }

  async open(): Promise<void> {
    await this.goto('/view_cart');
  }

  async getCartItemCount(): Promise<number> {
    return this.cartItemRows.count();
  }

  async proceedToCheckout(): Promise<void> {
    await this.clickElement(this.proceedToCheckoutButton);
  }
}
