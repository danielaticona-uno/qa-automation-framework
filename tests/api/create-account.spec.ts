import { test, expect } from '../../fixtures/apiFixtures';
import { createNewUser } from '../../data/testUsers';
import { API_RESPONSE_TIME_THRESHOLD_MS } from '../../constants/performance';

/**
 * TEST 4: POST Create Account
 * -----------------------------
 * WHY WE REUSE `createNewUser()` FROM data/testUsers.ts (already built for
 * UI tests): the same factory guarantees a unique email per run whether
 * it's consumed by a UI test or an API test — one source of truth for
 * "what does a valid new user look like" across the whole framework.
 *
 * CLEANUP: this test creates a real account, so it deletes it via the API
 * afterward (see afterEach) rather than leaving orphaned test accounts on
 * the target system — a basic but often-skipped test hygiene practice.
 */
test.describe('POST Create Account', () => {
  test('creates a new account and returns 200 with responseCode 201', async ({
    apiClient,
  }) => {
    const user = createNewUser();

    const { response, body, durationMs } = await apiClient.createAccount({
      name: user.name,
      email: user.email,
      password: user.password,
      title: 'Mr',
      birth_date: '1',
      birth_month: '1',
      birth_year: '1990',
      firstname: user.firstName,
      lastname: user.lastName,
      company: 'QA Automation',
      address1: user.address,
      address2: '',
      country: user.country,
      zipcode: user.zipcode,
      state: user.state,
      city: user.city,
      mobile_number: user.mobileNumber,
    });

    expect(response.status()).toBe(200);
    expect(body.responseCode).toBe(201);
    expect(body.message).toMatch(/user created/i);
    expect(durationMs).toBeLessThan(API_RESPONSE_TIME_THRESHOLD_MS);

    // Cleanup: don't leave a real account behind on the target system
    await apiClient.deleteAccount(user.email, user.password);
  });

  test('returns a non-201 responseCode when required fields are missing', async ({
    apiClient,
  }) => {
    const { response, body } = await apiClient.createAccount({
      email: `incomplete.${Date.now()}@example.com`,
      // intentionally omitting name/password/etc. — negative test
    });

    expect(response.status()).toBe(200); // API quirk, see products.spec.ts
    expect(body.responseCode).not.toBe(201);
  });
});
