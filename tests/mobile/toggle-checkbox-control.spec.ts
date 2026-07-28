import { expect } from '@wdio/globals';
import { ListScreen } from '../../mobile/pages/ListScreen';
import { ControlsScreen } from '../../mobile/pages/ControlsScreen';

/**
 * TEST 3: Toggle Checkbox Control
 * ---------------------------------
 * Path: Home -> Views -> Controls -> "1. Light Theme"
 * Verifies a native checkbox widget's checked state actually flips after
 * tapping — not just that the tap didn't error.
 */
describe('Toggle Checkbox Control', () => {
  it('tapping the checkbox flips its checked state', async () => {
    const homeListScreen = new ListScreen();
    await homeListScreen.tapItem('Views');

    const viewsListScreen = new ListScreen();
    await viewsListScreen.tapItem('Controls');

    const controlsListScreen = new ListScreen();
    await controlsListScreen.tapItem('1. Light Theme');

    const controlsScreen = new ControlsScreen();
    const initialState = await controlsScreen.isChecked();

    await controlsScreen.toggleCheckbox();

    const newState = await controlsScreen.isChecked();
    expect(newState).toBe(!initialState);
  });
});
