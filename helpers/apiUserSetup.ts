import { APIRequestContext } from '@playwright/test';
import { NewUser } from '../data/testUsers';
import { env } from '../config/env';

/**
 * helpers/apiUserSetup.ts
 * -----------------------
 * WHY UI TESTS SHOULD NOT DEPEND ON A MANUALLY PRE-REGISTERED ACCOUNT:
 * The original design assumed `config/.env` held credentials for an
 * account that a human had registered by hand ahead of time. Live test
 * execution proved this fragile — the login test failed simply because
 * that account didn't actually exist yet. This is a classic test
 * *independence* problem: a UI test should not depend on undocumented
 * manual setup someone did once and forgot to write down.
 *
 * FIX: use the site's public API (already in scope for Milestone 3) to
 * REGISTER A REAL ACCOUNT PROGRAMMATICALLY right before the UI test that
 * needs to log in. This means:
 *   - The test is self-contained and reproducible in CI with zero manual steps
 *   - API is used for FAST setup, UI is reserved for testing the actual UI
 *     behavior under test (this is a very common enterprise pattern —
 *     "API for setup, UI for the behavior you actually care about")
 */
export async function registerUserViaApi(
  request: APIRequestContext,
  user: NewUser
): Promise<void> {
  const response = await request.post(`${env.api.baseUrl}/createAccount`, {
    form: {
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
    },
  });

  const body = await response.json();
  if (body.responseCode !== 201) {
    throw new Error(
      `[apiUserSetup] Failed to create test user via API: ${JSON.stringify(body)}`
    );
  }
}
