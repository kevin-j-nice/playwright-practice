import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

const PASSWORD = 'secret_sauce';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', PASSWORD);
  await new InventoryPage(page).expectLoaded();
});

test.describe('Cart', () => {
  test('adding one item shows a cart badge of 1 and the item in the cart', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.expectCartCount(1);

    await inventory.openCart();
    const cart = new CartPage(page);
    await cart.expectLoaded();
    await cart.expectItemPresent('Sauce Labs Backpack');
  });

  test('adding two items then removing one leaves one item in the cart', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.addToCart('Sauce Labs Bike Light');
    await inventory.expectCartCount(2);

    await inventory.openCart();
    const cart = new CartPage(page);
    await cart.expectLoaded();
    await cart.expectItemCount(2);

    await cart.removeItem('Sauce Labs Bike Light');
    await cart.expectItemCount(1);
    await cart.expectItemPresent('Sauce Labs Backpack');
  });

  test('sorting by price low-to-high puts the cheapest item first', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('lohi');

    const firstName = await inventory.firstProductName();
    const firstPrice = await inventory.firstProductPrice();
    // Cheapest product on SauceDemo is the Sauce Labs Onesie at $7.99.
    test.expect(firstName).toBe('Sauce Labs Onesie');
    test.expect(firstPrice).toBe('$7.99');
  });
});
