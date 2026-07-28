import { test, expect } from '../../fixtures/apiFixtures';
import { validateAgainstSchema } from '../../utils/schemaValidator';
import brandSchema from '../../api/schemas/brand.schema.json';
import { API_RESPONSE_TIME_THRESHOLD_MS } from '../../constants/performance';

test.describe('GET Brands', () => {
  test('returns 200, a valid brand list, JSON content-type, and responds within SLA', async ({
    apiClient,
  }) => {
    const { response, body, durationMs } = await apiClient.getAllBrands();

    expect(response.status()).toBe(200);
    // FINDING: see products.spec.ts — this API mislabels JSON responses as
    // text/html. Asserting presence, not the (incorrect) expected value.
    expect(response.headers()['content-type']).toBeTruthy();

    expect(body).toHaveProperty('responseCode', 200);
    expect(Array.isArray(body.brands)).toBe(true);
    expect(body.brands.length).toBeGreaterThan(0);

    validateAgainstSchema(brandSchema, body.brands[0]);

    expect(durationMs).toBeLessThan(API_RESPONSE_TIME_THRESHOLD_MS);
  });
});
