import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';

/**
 * CheckoutPage
 * ------------
 * ⚠️ VERIFICATION STATUS: same disclaimer as CartPage/SignupPage — based on
 * documented conventions for this practice site, not live-verified this
 * session. The comment text area and "Place Order" link are common/stable
 * elements on this site's checkout flow, but should be confirmed before
 * being trusted as CI-stable.
 */
export class CheckoutPage extends BasePage {
  readonly orderCommentTextarea: Locator;
  readonly placeOrderLink: Locator;
  readonly addressDetailsSection: Locator;

  constructor(page: Page) {
    super(page);
    this.orderCommentTextarea = page.locator('textarea[name="message"]');
    this.placeOrderLink = page.locator('a:has-text("Place Order")');
    this.addressDetailsSection = page.locator('#address_delivery');
  }

  async addOrderComment(comment: string): Promise<void> {
    await this.fillText(this.orderCommentTextarea, comment);
  }

  async placeOrder(): Promise<void> {
    await this.clickElement(this.placeOrderLink);
  }
}
