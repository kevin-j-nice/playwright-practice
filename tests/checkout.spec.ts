import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

const PASSWORD = 'secret_sauce';

// Data-driven checkout: same flow, different user and cart contents.
// All three are SauceDemo public demo accounts.
//
// NOTE on problem_user: SauceDemo deliberately breaks that account.
// At checkout, text typed into Last Name lands in First Name instead,
// Last Name stays empty, and Continue fails with
// "Error: Last Name is required" — so checkout can never complete.
// That case is marked test.fail() below: it still asserts the CORRECT
// behaviour and runs every time, but a failure is expected while the
// bug exists. If SauceDemo ever fixes it, this test will start
// passing, Playwright will report it as failed (expected to fail),
// and that is the signal to remove the annotation.
const checkoutCases = [
  {
    user: 'standard_user',
    items: ['Sauce Labs Backpack'],
    firstName: 'Kevin',
    lastName: 'Nice',
    postalCode: '97477',
  },
  {
    user: 'standard_user',
    items: ['Sauce Labs Backpack', 'Sauce Labs Bike Light'],
    firstName: 'Test',
    lastName: 'User',
    postalCode: '97477',
  },
  {
    user: 'problem_user',
    items: ['Sauce Labs Backpack'],
    firstName: 'Kevin',
    lastName: 'Nice',
    postalCode: '97477',
    knownBug:
      'SauceDemo problem_user: Last Name input writes into First Name, ' +
      'so checkout is blocked with "Error: Last Name is required"',
  },
];

for (const c of checkoutCases) {
  test(`checkout completes for ${c.user} with ${c.items.length} item(s)`, async ({ page }) => {
    if ('knownBug' in c && c.knownBug) {
      test.fail(true, c.knownBug);
    }

    const login = new LoginPage(page);
    await login.goto();
    await login.login(c.user, PASSWORD);

    const inventory = new InventoryPage(page);
    await inventory.expectLoaded();
    for (const item of c.items) {
      await inventory.addToCart(item);
    }
    await inventory.expectCartCount(c.items.length);
    await inventory.openCart();

    const cart = new CartPage(page);
    await cart.expectLoaded();
    await cart.expectItemCount(c.items.length);
    await cart.checkout();

    const checkout = new CheckoutPage(page);
    await checkout.fillInfo(c.firstName, c.lastName, c.postalCode);
    await checkout.expectOverview();
    await checkout.finish();
    await checkout.expectComplete();
  });
}
