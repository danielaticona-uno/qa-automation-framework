import { Page, Locator, expect } from '@playwright/test';

/**
 * BasePage
 * --------
 * WHY THIS CLASS EXISTS:
 * Every Page Object needs the same handful of low-level actions (click,
 * type, wait for visible, get text). Without a shared base, each Page
 * Object reimplements these with slightly different waiting/error-handling
 * logic — a classic source of flaky, inconsistent tests.
 *
 * BasePage centralizes:
 *   - Auto-waiting wrappers (Playwright already auto-waits, but we add
 *     explicit intent + consistent timeout config here, in one place)
 *   - Navigation
 *   - Common assertions used across many pages
 *
 * DESIGN NOTE: BasePage does NOT know about any specific page's locators.
 * It only knows how to interact with a `Locator`/`Page` generically.
 * Specific locators belong in the subclass (SRP: BasePage = "how to
 * interact", subclass = "what to interact with").
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async clickElement(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  async fillText(locator: Locator, value: string): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.fill(value);
  }

  async getText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' });
    return (await locator.textContent())?.trim() ?? '';
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  async expectVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  async expectTextContains(locator: Locator, expected: string): Promise<void> {
    await expect(locator).toContainText(expected);
  }

  async expectUrlContains(fragment: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(fragment));
  }
}
