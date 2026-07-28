import { test as base } from '@playwright/test';
import { ApiClient } from '../api/clients/ApiClient';
import { env } from '../config/env';

/**
 * fixtures/apiFixtures.ts
 * -----------------------
 * Mirrors the reasoning in fixtures/pageFixtures.ts, but for the API layer:
 * tests declare they need `apiClient` and Playwright constructs/injects it,
 * instead of every API test file doing `new ApiClient(request, env.api.baseUrl)`.
 */
type ApiFixtures = {
  apiClient: ApiClient;
};

export const test = base.extend<ApiFixtures>({
  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request, env.api.baseUrl));
  },
});

export { expect } from '@playwright/test';
