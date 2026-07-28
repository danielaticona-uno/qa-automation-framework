import { test, expect } from '../../fixtures/apiFixtures';
import { createNewUser } from '../../data/testUsers';
import { API_RESPONSE_TIME_THRESHOLD_MS } from '../../constants/performance';

/**
 * TEST 5: DELETE Account
 * ------------------------
 * WHY THIS TEST CREATES ITS OWN ACCOUNT FIRST (via beforeEach) INSTEAD OF
 * REUSING ONE FROM ANOTHER TEST FILE:
 * Test files must not depend on execution order or on state left behind
 * by other test files — Playwright can (and often should) run spec files
 * in parallel/any order. If this test assumed create-account.spec.ts had
 * already run and left an account behind, it would be a hidden coupling
 * that breaks the moment tests run in a different order or in isolation.
 */
test.describe('DELETE Account', () => {
  test('deletes an existing account and returns 200 with responseCode 200', async ({
    apiClient,
  }) => {
    const user = createNewUser();
    const created = await apiClient.createAccount({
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
    expect(created.body.responseCode).toBe(201); // sanity: setup must succeed

    const { response, body, durationMs } = await apiClient.deleteAccount(
      user.email,
      user.password
    );

    expect(response.status()).toBe(200);
    expect(body.responseCode).toBe(200);
    expect(body.message).toMatch(/account deleted/i);
    expect(durationMs).toBeLessThan(API_RESPONSE_TIME_THRESHOLD_MS);
  });

  test('returns a non-200 responseCode when deleting a non-existent account', async ({
    apiClient,
  }) => {
    const { response, body } = await apiClient.deleteAccount(
      `nonexistent.${Date.now()}@example.com`,
      'WhateverPassword123!'
    );

    expect(response.status()).toBe(200); // API quirk, see products.spec.ts
    expect(body.responseCode).not.toBe(200);
  });
});
