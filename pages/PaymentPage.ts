import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';

/**
 * PaymentPage
 * -----------
 * IMPORTANT CONTEXT: automationexercise.com is a sandboxed practice site.
 * Its "payment" step does not process real transactions and explicitly
 * expects dummy/fake card data (this is documented as such by the site
 * itself, which is why it's used as a public QA training target). This is
 * NOT real financial data entry — it's exercising a fake form on a test
 * site, which is standard practice in SDET portfolios.
 *
 * ⚠️ VERIFICATION STATUS: same as SignupPage/CartPage/CheckoutPage —
 * data-qa names here follow the site's documented convention but were not
 * re-verified live in this session. Flag for confirmation before CI use.
 */
export class PaymentPage extends BasePage {
  readonly nameOnCardInput: Locator;
  readonly cardNumberInput: Locator;
  readonly cvcInput: Locator;
  readonly expiryMonthInput: Locator;
  readonly expiryYearInput: Locator;
  readonly payButton: Locator;
  readonly orderConfirmationHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.nameOnCardInput = page.locator('input[data-qa="name-on-card"]');
    this.cardNumberInput = page.locator('input[data-qa="card-number"]');
    this.cvcInput = page.locator('input[data-qa="cvc"]');
    this.expiryMonthInput = page.locator('input[data-qa="expiry-month"]');
    this.expiryYearInput = page.locator('input[data-qa="expiry-year"]');
    this.payButton = page.locator('button[data-qa="pay-button"]');
    this.orderConfirmationHeading = page.locator(
      'h2:has-text("Order Placed!")'
    );
  }

  async payWithDummyCard(): Promise<void> {
    await this.fillText(this.nameOnCardInput, 'QA Tester');
    await this.fillText(this.cardNumberInput, '4111111111111111');
    await this.fillText(this.cvcInput, '123');
    await this.fillText(this.expiryMonthInput, '12');
    await this.fillText(this.expiryYearInput, '2030');
    await this.clickElement(this.payButton);
  }
}
