import { expect } from '@wdio/globals';
import { ListScreen } from '../../mobile/pages/ListScreen';

/**
 * TEST 1: App Launch
 * ---------------------
 * Verifies the app launches successfully and the main menu (a list of
 * API demo categories) renders. This is the mobile equivalent of a
 * basic smoke test — if this fails, nothing else in the suite matters.
 */
describe('App Launch', () => {
  it('launches ApiDemos and shows the main category list', async () => {
    const homeListScreen = new ListScreen();

    const itemCount = await homeListScreen.getVisibleItemCount();
    expect(itemCount).toBeGreaterThan(0);

    const viewsItemVisible = await homeListScreen.isItemVisible('Views');
    expect(viewsItemVisible).toBe(true);
  });
});
