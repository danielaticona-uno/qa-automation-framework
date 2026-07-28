import { expect } from '@wdio/globals';
import { ListScreen } from '../../mobile/pages/ListScreen';
import { PreferenceScreen } from '../../mobile/pages/PreferenceScreen';

/**
 * TEST 5: Preference Toggle
 * ----------------------------
 * Path: Home -> Preference -> a switch-based preference screen
 * Verifies a preference switch's state actually changes after tapping.
 * CHANGELOG: live emulator inspection (via `adb shell uiautomator dump`)
 * showed the Preference submenu is: 1. Preferences from XML, 2. Launching
 * preferences, 3. Preference dependencies, 4. Default values, 5.
 * Preferences from code, 6. Advanced preferences, 7. Fragment, 8. Headers,
 * 9. Switch. The original guess ("3. Preference dependencies") does NOT
 * contain a Switch widget — "9. Switch" does. Fixed based on real data.
 */
describe('Preference Toggle', () => {
  it('toggling a preference switch changes its state', async () => {
    const homeListScreen = new ListScreen();
    await homeListScreen.tapItem('Preference');

    const preferenceListScreen = new ListScreen();
    await preferenceListScreen.tapItem('9. Switch');

    const preferenceScreen = new PreferenceScreen();
    const initialState = await preferenceScreen.isSwitchOn();

    await preferenceScreen.toggleSwitch();

    const newState = await preferenceScreen.isSwitchOn();
    expect(newState).toBe(!initialState);
  });
});
