import { APIRequestContext, APIResponse } from '@playwright/test';

/**
 * ApiClient
 * ---------
 * WHY THIS WRAPPER EXISTS (rather than calling `request.get(...)` directly
 * in every test):
 * - Centralizes response-time measurement so every test gets it "for free"
 *   instead of re-implementing Date.now() timing logic.
 * - Gives each API endpoint a named, typed method (`getAllProducts()`
 *   instead of `request.get('/productsList')`), so a test reads as
 *   business intent, not raw HTTP calls.
 * - If the API's base path or auth scheme ever changes, there's one place
 *   to update instead of N test files.
 */
export interface TimedResponse {
  response: APIResponse;
  body: any;
  durationMs: number;
}

export class ApiClient {
  constructor(private readonly request: APIRequestContext, private readonly baseUrl: string) {}

  private async timed(fn: () => Promise<APIResponse>): Promise<TimedResponse> {
    const start = Date.now();
    const response = await fn();
    const durationMs = Date.now() - start;
    const body = await response.json().catch(() => null);
    return { response, body, durationMs };
  }

  async getAllProducts(): Promise<TimedResponse> {
    return this.timed(() => this.request.get(`${this.baseUrl}/productsList`));
  }

  async getAllBrands(): Promise<TimedResponse> {
    return this.timed(() => this.request.get(`${this.baseUrl}/brandsList`));
  }

  async searchProduct(searchTerm: string): Promise<TimedResponse> {
    return this.timed(() =>
      this.request.post(`${this.baseUrl}/searchProduct`, {
        form: { search_product: searchTerm },
      })
    );
  }

  async createAccount(formData: Record<string, string>): Promise<TimedResponse> {
    return this.timed(() =>
      this.request.post(`${this.baseUrl}/createAccount`, { form: formData })
    );
  }

  async deleteAccount(email: string, password: string): Promise<TimedResponse> {
    return this.timed(() =>
      this.request.delete(`${this.baseUrl}/deleteAccount`, {
        form: { email, password },
      })
    );
  }
}
