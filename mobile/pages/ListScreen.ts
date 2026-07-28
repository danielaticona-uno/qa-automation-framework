import { BaseScreen } from './base/BaseScreen';

/**
 * mobile/pages/ListScreen.ts
 * --------------------------
 * WHY ONE GENERIC CLASS INSTEAD OF A SEPARATE PAGE OBJECT PER MENU LEVEL:
 * Unlike the original General Store design (distinct screens: entry,
 * products, cart, checkout — each with genuinely different widgets),
 * ApiDemos' navigation is structurally identical at every level: Home,
 * "Views", "Views > Controls" are ALL just a ListView of TextView items.
 * Creating "HomeScreen extends ListScreen", "ViewsScreen extends
 * ListScreen" etc. would be inheritance for code reuse with zero added
 * behavior — the same anti-pattern flagged in HomePage.ts's header
 * comment. Instead, ListScreen is instantiated fresh at whatever menu
 * depth a test needs; it's stateless (no `page`/`driver` reference to
 * carry, since WebdriverIO's `$`/`$$` are ambient globals), so creating
 * many instances costs nothing.
 *
 * Page Objects for LEAF screens with unique widgets (a checkbox, a native
 * dialog, a preference switch) are separate classes — see
 * ControlsScreen.ts, AlertDialogScreen.ts, PreferenceScreen.ts — because
 * those genuinely have distinct, non-generic behavior worth naming.
 *
 * ⚠️ VERIFICATION STATUS: `android.widget.TextView` as the list item class
 * name is the standard widget ApiDemos uses (confirmed by long-standing
 * public documentation of this exact app), but not verified live this
 * session. Confirm with Appium Inspector before trusting in CI.
 */
export class ListScreen extends BaseScreen {
  private readonly itemByText = (text: string) =>
    `android=new UiSelector().text("${text}")`;
  private readonly allListItems = `android=new UiSelector().className("android.widget.TextView")`;

  async getVisibleItemCount(): Promise<number> {
    return this.getElementCount(this.allListItems);
  }

  async isItemVisible(text: string): Promise<boolean> {
    return this.isDisplayed(this.itemByText(text));
  }

  async tapItem(text: string): Promise<void> {
    await this.tapElement(this.itemByText(text));
  }
}
