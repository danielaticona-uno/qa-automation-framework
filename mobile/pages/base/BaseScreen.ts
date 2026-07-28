/**
 * mobile/pages/base/BaseScreen.ts
 * -------------------------------
 * Mirrors pages/base/BasePage.ts from the web layer: centralizes common
 * interaction helpers so individual screen objects only declare locators
 * and business methods, not low-level waiting/click logic.
 *
 * WebdriverIO's global `$` and `$$` functions are available anywhere in a
 * wdio test run (injected by the test runner), so screens don't need a
 * `driver`/`page` reference passed into their constructor the way Playwright
 * Page Objects need a `Page` — this is a real, meaningful difference
 * between the two toolchains worth explaining in an interview.
 */
export abstract class BaseScreen {
  async tapElement(selector: string): Promise<void> {
    const element = await $(selector);
    await element.waitForDisplayed({ timeout: 10_000 });
    await element.click();
  }

  async typeText(selector: string, value: string): Promise<void> {
    const element = await $(selector);
    await element.waitForDisplayed({ timeout: 10_000 });
    await element.setValue(value);
  }

  async getText(selector: string): Promise<string> {
    const element = await $(selector);
    await element.waitForDisplayed({ timeout: 10_000 });
    return element.getText();
  }

  async isDisplayed(selector: string): Promise<boolean> {
    const element = await $(selector);
    return element.isDisplayed();
  }

  async getElementCount(selector: string): Promise<number> {
    const elements = await $$(selector);
    return elements.length;
  }
}
