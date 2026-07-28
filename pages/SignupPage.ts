import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { HomePage } from './HomePage';

/**
 * SignupPage ("Enter Account Information" step)
 * ----------------------------------------------
 * ⚠️ VERIFICATION STATUS: locators here are based on the same `data-qa`
 * convention we CONFIRMED live for the login/signup-start form (Milestone 1
 * verification). We have NOT yet done a live DOM check of this specific
 * page (it only appears after submitting the signup-start form). Treat
 * these as a strong hypothesis, not a fact — verify before trusting in CI.
 * This is intentional: per project rules, AI-generated locators are never
 * assumed correct until reviewed.
 */
export class SignupPage extends BasePage {
  readonly passwordInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly addressInput: Locator;
  readonly countrySelect: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileNumberInput: Locator;
  readonly createAccountButton: Locator;
  readonly accountCreatedHeading: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.passwordInput = page.locator('input[data-qa="password"]');
    this.firstNameInput = page.locator('input[data-qa="first_name"]');
    this.lastNameInput = page.locator('input[data-qa="last_name"]');
    this.addressInput = page.locator('input[data-qa="address"]');
    this.countrySelect = page.locator('select[data-qa="country"]');
    this.stateInput = page.locator('input[data-qa="state"]');
    this.cityInput = page.locator('input[data-qa="city"]');
    this.zipcodeInput = page.locator('input[data-qa="zipcode"]');
    this.mobileNumberInput = page.locator('input[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('button[data-qa="create-account"]');
    this.accountCreatedHeading = page.locator('h2:has-text("Account Created!")');
    this.continueButton = page.locator('a[data-qa="continue-button"]');
  }

  async completeRegistration(details: {
    password: string;
    firstName: string;
    lastName: string;
    address: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
  }): Promise<void> {
    await this.fillText(this.passwordInput, details.password);
    await this.fillText(this.firstNameInput, details.firstName);
    await this.fillText(this.lastNameInput, details.lastName);
    await this.fillText(this.addressInput, details.address);
    await this.countrySelect.selectOption({ label: details.country });
    await this.fillText(this.stateInput, details.state);
    await this.fillText(this.cityInput, details.city);
    await this.fillText(this.zipcodeInput, details.zipcode);
    await this.fillText(this.mobileNumberInput, details.mobileNumber);
    await this.clickElement(this.createAccountButton);
  }

  async continueToHome(): Promise<HomePage> {
    await this.clickElement(this.continueButton);
    return new HomePage(this.page);
  }
}
