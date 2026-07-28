import { test, expect } from '../../fixtures/pageFixtures';
import { createNewUser } from '../../data/testUsers';

/**
 * TEST 1: User Registration
 * --------------------------
 * Flow: Home -> Signup/Login -> fill signup-start form -> Account Info page
 * -> Create Account -> Account Created confirmation -> Continue -> back to
 * Home, now logged in.
 *
 * WHY WE ASSERT "logged in as" ON THE HEADER AT THE END:
 * The strongest proof that registration truly worked isn't just seeing the
 * "Account Created!" message — it's that the site now recognizes the user
 * as authenticated on a completely different page (Home). That crosses a
 * real state boundary instead of just checking a static confirmation text.
 */
test.describe('User Registration', () => {
  test('a new user can register and lands logged in on Home', async ({
    homePage,
    loginPage,
    signupPage,
  }) => {
    const newUser = createNewUser();

    await homePage.open();
    const loginPageInstance = await homePage.goToLoginPage();
    await loginPageInstance.startSignup(newUser.name, newUser.email);

    await expect(signupPage.accountCreatedHeading).toBeHidden(); // sanity: not yet on confirmation
    await signupPage.completeRegistration(newUser);

    await expect(signupPage.accountCreatedHeading).toBeVisible();
    const loggedInHomePage = await signupPage.continueToHome();

    await loggedInHomePage.header.expectVisible(
      loggedInHomePage.header.loggedInAsText
    );
  });
});
