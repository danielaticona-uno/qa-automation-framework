import { expect } from '@wdio/globals';
import { ListScreen } from '../../mobile/pages/ListScreen';

/**
 * TEST 2: Navigate Views
 * ------------------------
 * Verifies tapping into a top-level category ("Views") drills down into
 * its sub-category list. Proves navigation actually changes screen state,
 * not just that a tap didn't crash the app.
 */
describe('Navigate Views', () => {
  it('tapping "Views" navigates to its sub-category list', async () => {
    const homeListScreen = new ListScreen();
    await homeListScreen.tapItem('Views');

    const viewsListScreen = new ListScreen();
    const controlsItemVisible = await viewsListScreen.isItemVisible('Controls');
    expect(controlsItemVisible).toBe(true);
  });
});
