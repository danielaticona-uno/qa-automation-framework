import { BaseScreen } from './base/BaseScreen';

/**
 * mobile/pages/ControlsScreen.ts
 * ------------------------------
 * Reached via: Home -> "Views" -> "Controls" -> "1. Light Theme"
 * ⚠️ VERIFICATION STATUS: resource ids follow ApiDemos' well-documented
 * convention for this screen, not verified live this session.
 */
export class ControlsScreen extends BaseScreen {
  private readonly checkbox1ById =
    'android=new UiSelector().resourceId("io.appium.android.apis:id/check1")';

  async isChecked(): Promise<boolean> {
    const element = await $(this.checkbox1ById);
    return (await element.getAttribute('checked')) === 'true';
  }

  async toggleCheckbox(): Promise<void> {
    await this.tapElement(this.checkbox1ById);
  }
}
