import { test, expect } from '@playwright/test';

/**
 * API checks with Playwright's built-in request context.
 * No UI needed — these verify the demo site and a public
 * demo API respond correctly.
 */
test.describe('API', () => {
  test('SauceDemo home page responds 200', async ({ request }) => {
    const response = await request.get('https://www.saucedemo.com/');
    expect(response.status()).toBe(200);
  });

  test('JSONPlaceholder user API returns the expected user', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
    expect(response.status()).toBe(200);

    const user = await response.json();
    expect(user.id).toBe(1);
    expect(user.username).toBe('Bret');
    expect(user.name).toBe('Leanne Graham');
    expect(user.email).toContain('@');
  });
});
