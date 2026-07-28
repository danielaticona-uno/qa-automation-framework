import { test, expect } from '../../fixtures/pageFixtures';
import { createNewUser } from '../../data/testUsers';
import { registerUserViaApi } from '../../helpers/apiUserSetup';

/**
 * TEST 5: Complete Checkout
 * ---------------------------
 * CHANGELOG:
 * 1. Now registers its own user via API (same fix as login.spec.ts) instead
 *    of depending on a static .env account.
 * 2. Switched from the listing-page hover/overlay "Add to cart" flow to
 *    the product detail page flow (see ProductDetailPage.ts) — live test
 *    execution showed the overlay approach silently failed to add the
 *    item, which cascaded into this test timing out waiting for
 *    "Proceed To Checkout" (that button doesn't render when the cart is
 *    empty).
 *
 * This is a deliberately long, single end-to-end test — see reasoning in
 * the original file header (kept below).
 *
 * WHY ONE LONG TEST INSTEAD OF FIVE SEPARATE ONES: each step here only has
 * meaning in the context of the full journey (you can't "complete
 * checkout" in isolation) — splitting it up would mean re-doing all prior
 * steps in setup anyway, with no gain in clarity or isolation. This is a
 * deliberate exception to "one assertion per test"; end-to-end journeys
 * are the one case where a longer test is the right call.
 *
 * Uses a dummy/fake payment form — see PaymentPage.ts for why this is safe
 * on this specific practice site.
 */
test.describe('Complete Checkout', () => {
  test('a logged-in user can add a product, check out, pay, and see confirmation', async ({
    homePage,
    request,
    cartPage,
    checkoutPage,
    paymentPage,
  }) => {
    const user = createNewUser();
    await registerUserViaApi(request, user);

    await homePage.open();
    const loginPage = await homePage.goToLoginPage();
    const loggedInHomePage = await loginPage.login(user.email, user.password);

    const productsPage = await loggedInHomePage.goToProductsPage();
    const productDetailPage = await productsPage.goToFirstProductDetail();
    await productDetailPage.addToCart();
    await productDetailPage.goToCartFromModal();

    await cartPage.proceedToCheckout();

    await checkoutPage.addOrderComment('Please deliver in the morning.');
    await checkoutPage.placeOrder();

    await paymentPage.payWithDummyCard();

    await expect(paymentPage.orderConfirmationHeading).toBeVisible();
  });
});
