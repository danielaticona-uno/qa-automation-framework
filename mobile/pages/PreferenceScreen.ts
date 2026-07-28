import { BaseScreen } from './base/BaseScreen';

/**
 * mobile/pages/PreferenceScreen.ts
 * --------------------------------
 * Reached via: Home -> "Preference" -> "3. Preference dependencies" (or
 * similar switch-based preference screen)
 * ⚠️ VERIFICATION STATUS: same disclaimer as ControlsScreen.ts — the exact
 * submenu label/index for a switch-based preference screen varies slightly
 * between ApiDemos versions; confirm the real label with Appium Inspector.
 */
export class PreferenceScreen extends BaseScreen {
  private readonly switchWidget =
    'android=new UiSelector().className("android.widget.Switch")';

  async isSwitchOn(): Promise<boolean> {
    const element = await $(this.switchWidget);
    return (await element.getAttribute('checked')) === 'true';
  }

  async toggleSwitch(): Promise<void> {
    await this.tapElement(this.switchWidget);
  }
}
