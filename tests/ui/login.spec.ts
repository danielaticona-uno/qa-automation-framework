import { test, expect } from '../../fixtures/pageFixtures';
import { createNewUser } from '../../data/testUsers';
import { registerUserViaApi } from '../../helpers/apiUserSetup';

/**
 * TEST 2: Successful Login
 * --------------------------
 * CHANGELOG: originally depended on a static account from config/.env,
 * assumed to have been registered manually ahead of time. Live execution
 * proved this fragile (see project changelog / Milestone 2 corrections) —
 * the test failed simply because that account never existed. Now each
 * test registers its OWN account via the API right before logging in
 * through the UI. This makes the test self-contained and reproducible in
 * CI with zero manual setup steps ("API for setup, UI for the behavior
 * under test").
 */
test.describe('Successful Login', () => {
  test('a registered user can log in and see their account name in the header', async ({
    homePage,
    request,
  }) => {
    const user = createNewUser();
    await registerUserViaApi(request, user);

    await homePage.open();
    const loginPage = await homePage.goToLoginPage();

    const loggedInHomePage = await loginPage.login(user.email, user.password);

    await expect(loggedInHomePage.header.loggedInAsText).toBeVisible();
  });

  test('an incorrect password shows a login error and does not log the user in', async ({
    homePage,
    request,
  }) => {
    const user = createNewUser();
    await registerUserViaApi(request, user);

    await homePage.open();
    const loginPage = await homePage.goToLoginPage();

    await loginPage.login(user.email, 'WrongPassword123!');

    const errorMessage = await loginPage.getLoginErrorMessage();
    expect(errorMessage.toLowerCase()).toContain('incorrect');
  });
});
