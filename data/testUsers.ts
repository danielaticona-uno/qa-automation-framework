/**
 * data/testUsers.ts
 * -----------------
 * WHY A FACTORY FUNCTION INSTEAD OF STATIC FIXED DATA:
 * automationexercise.com requires a UNIQUE email per registration — running
 * the registration test twice with the same hardcoded email would fail on
 * the second run ("email already exists"). A factory that appends a
 * timestamp guarantees uniqueness per test run without needing manual
 * cleanup between runs. This is the "Factory Pattern" mentioned in the
 * project brief, applied to test data instead of objects.
 */
export interface NewUser {
  name: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export function createNewUser(overrides: Partial<NewUser> = {}): NewUser {
  const uniqueSuffix = Date.now();
  return {
    name: `QA Tester ${uniqueSuffix}`,
    email: `qa.tester.${uniqueSuffix}@example.com`,
    password: 'Test@1234',
    firstName: 'QA',
    lastName: 'Tester',
    address: '123 Automation Street',
    country: 'United States',
    state: 'California',
    city: 'San Francisco',
    zipcode: '94105',
    mobileNumber: '5551234567',
    ...overrides,
  };
}
