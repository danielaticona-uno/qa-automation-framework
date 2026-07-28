import { test, expect } from '../../fixtures/pageFixtures';

/**
 * TEST 4: Add Product to Cart
 * ------------------------------
 * CHANGELOG: originally used a hover-to-reveal overlay "Add to cart"
 * button on the /products listing page. Live test execution showed this
 * came back with 0 items in the cart afterward — the click likely never
 * registered against the intended element (CSS hover/overlay timing is a
 * known source of flakiness in Playwright when relying on `:hover`-only
 * reveal). Switched to the product detail page flow instead, which has
 * exactly one unambiguous "Add to cart" button with no hover state
 * involved — a more deterministic locator strategy.
 *
 * WHY WE NAVIGATE TO THE CART PAGE TO ASSERT, RATHER THAN TRUSTING A
 * "PRODUCT ADDED" MODAL:
 * A modal appearing doesn't guarantee the item persisted server-side.
 * Navigating to /view_cart and counting real rows validates the actual
 * state change, which is the behavior that matters to a real user.
 */
test.describe('Add Product to Cart', () => {
  test('adding a product from its detail page reflects in the cart', async ({
    homePage,
    cartPage,
  }) => {
    await homePage.open();
    const productsPage = await homePage.goToProductsPage();

    const productDetailPage = await productsPage.goToFirstProductDetail();
    await productDetailPage.addToCart();
    await productDetailPage.goToCartFromModal();

    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBeGreaterThan(0);
  });
});
