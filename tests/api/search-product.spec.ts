import { test, expect } from '../../fixtures/apiFixtures';
import { validateAgainstSchema } from '../../utils/schemaValidator';
import productSchema from '../../api/schemas/product.schema.json';
import { API_RESPONSE_TIME_THRESHOLD_MS } from '../../constants/performance';
import { env } from '../../config/env';

/**
 * TEST 3: POST Search Product
 * -----------------------------
 * NOTE ON SCOPE: unlike the UI search test (Milestone 2), here we are
 * testing the raw API contract directly — status code, body shape, timing
 * — not asserting on the site's fuzzy-matching business logic. That
 * distinction matters: API tests validate the CONTRACT, UI tests validate
 * the USER-FACING BEHAVIOR built on top of it. Both are valid tests of the
 * same feature at different layers of the test pyramid.
 */
test.describe('POST Search Product', () => {
  test('returns 200, a valid result list, and responds within SLA for a valid search term', async ({
    apiClient,
  }) => {
    const { response, body, durationMs } = await apiClient.searchProduct('Top');

    expect(response.status()).toBe(200);
    // FINDING: see products.spec.ts — this API mislabels JSON responses as
    // text/html. Asserting presence, not the (incorrect) expected value.
    expect(response.headers()['content-type']).toBeTruthy();

    expect(body).toHaveProperty('responseCode', 200);
    expect(Array.isArray(body.products)).toBe(true);

    if (body.products.length > 0) {
      validateAgainstSchema(productSchema, body.products[0]);
    }

    expect(durationMs).toBeLessThan(API_RESPONSE_TIME_THRESHOLD_MS);
  });

  test('returns a 4xx-equivalent responseCode when search_product param is missing', async ({
    request,
  }) => {
    // Intentionally bypass ApiClient here to send a malformed request
    // (missing the required form field) — this is a deliberate negative
    // test, not something ApiClient's typed method is meant to support.
    const response = await request.post(`${env.api.baseUrl}/searchProduct`, {
      form: {},
    });
    const body = await response.json();

    expect(response.status()).toBe(200); // API quirk: still HTTP 200
    expect(body.responseCode).not.toBe(200);
  });
});
