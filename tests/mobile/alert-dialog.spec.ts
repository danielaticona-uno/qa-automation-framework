import { expect } from '@wdio/globals';
import { ListScreen } from '../../mobile/pages/ListScreen';
import { AlertDialogScreen } from '../../mobile/pages/AlertDialogScreen';

/**
 * TEST 4: Alert Dialog
 * -----------------------
 * Path: Home -> App -> Alert Dialogs -> "OK Cancel dialog with a message"
 * CHANGELOG: live emulator inspection showed this screen's items have NO
 * numeric prefix (unlike the Preference submenu, which does) — the exact
 * text is "OK Cancel dialog with a message", not "1. OK Cancel dialog
 * with a message" as originally guessed.
 * Verifies a native Android dialog appears and can be dismissed via its
 * OK button — testing interaction with OS-level UI, not just app-level
 * widgets, which is a distinctly "mobile" concern UI/API tests can't cover.
 */
describe('Alert Dialog', () => {
  it('displays a native dialog and dismisses it on OK', async () => {
    const homeListScreen = new ListScreen();
    await homeListScreen.tapItem('App');

    const appListScreen = new ListScreen();
    await appListScreen.tapItem('Alert Dialogs');

    const alertDialogsListScreen = new ListScreen();
    await alertDialogsListScreen.tapItem('OK Cancel dialog with a message');

    const alertDialogScreen = new AlertDialogScreen();
    const isDisplayed = await alertDialogScreen.isDialogDisplayed();
    expect(isDisplayed).toBe(true);

    await alertDialogScreen.tapOk();

    const isStillDisplayed = await alertDialogScreen.isDialogDisplayed();
    expect(isStillDisplayed).toBe(false);
  });
});
