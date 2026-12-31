import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

// SauceDemo standard test accounts (public demo data, no account needed).
// Password for all users: secret_sauce
const PASSWORD = 'secret_sauce';

test.describe('Login', () => {
  test('valid user logs in and sees the Products page', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user', PASSWORD);

    const inventory = new InventoryPage(page);
    await inventory.expectLoaded();
  });

  test('locked-out user sees a locked-out error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('locked_out_user', PASSWORD);

    await login.expectError('Sorry, this user has been locked out.');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('wrong password shows a mismatch error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user', 'wrong_password');

    await login.expectError('Username and password do not match');
  });

  test('empty username and password shows a required error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.loginButton.click();

    await login.expectError('Username is required');
  });
});
