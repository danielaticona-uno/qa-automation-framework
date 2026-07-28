import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';

/**
 * ProductDetailPage
 * -----------------
 * WHY THIS REPLACES THE HOVER+OVERLAY APPROACH FROM THE PRODUCTS LISTING:
 * Live test execution (see project changelog) showed the hover-to-reveal
 * "Add to cart" overlay button on /products was unreliable — the cart
 * count came back 0 after clicking it. Rather than fight CSS hover-state
 * timing, the more robust pattern is: open the single product's detail
 * page (/product_details/{id}), where there is exactly ONE unambiguous
 * "Add to cart" button with no hover/overlay involved. This is the same
 * lesson as the earlier search-box location correction: verify real
 * behavior, don't assume the "obvious" locator strategy is the reliable one.
 */
export class ProductDetailPage extends BasePage {
  readonly addToCartButton: Locator;
  readonly viewCartLinkInModal: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.addToCartButton = page.locator('.product-details .cart, .btn.cart').first();
    this.viewCartLinkInModal = page.locator('#cartModal a[href="/view_cart"]');
    this.continueShoppingButton = page.locator(
      '#cartModal button:has-text("Continue Shopping")'
    );
  }

  async addToCart(): Promise<void> {
    await this.clickElement(this.addToCartButton);
  }

  async dismissAddedToCartModal(): Promise<void> {
    await this.clickElement(this.continueShoppingButton);
  }

  async goToCartFromModal(): Promise<void> {
    await this.clickElement(this.viewCartLinkInModal);
  }
}
