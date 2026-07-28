import { BaseScreen } from './base/BaseScreen';

/**
 * mobile/pages/AlertDialogScreen.ts
 * ---------------------------------
 * Reached via: Home -> "App" -> "Alert Dialogs" -> "OK Cancel dialog with
 * a message"
 * CHANGELOG: live emulator inspection (adb uiautomator dump) showed the
 * dialog's text actually has resource-id "android:id/alertTitle", not
 * "android:id/message" as originally guessed. The OK button id
 * ("android:id/button1") was correct on the first guess.
 */
export class AlertDialogScreen extends BaseScreen {
  private readonly dialogMessage =
    'android=new UiSelector().resourceId("android:id/alertTitle")';
  private readonly okButton =
    'android=new UiSelector().resourceId("android:id/button1")'; // positive button

  async isDialogDisplayed(): Promise<boolean> {
    return this.isDisplayed(this.dialogMessage);
  }

  async tapOk(): Promise<void> {
    await this.tapElement(this.okButton);
  }
}
