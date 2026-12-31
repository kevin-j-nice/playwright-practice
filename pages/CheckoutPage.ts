import { Page, Locator, expect } from '@playwright/test';

/** Checkout pages (step one, step two, complete) for SauceDemo. */
export class CheckoutPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async fillInfo(firstName: string, lastName: string, postalCode: string) {
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
    await this.page.locator('[data-test="firstName"]').fill(firstName);
    await this.page.locator('[data-test="lastName"]').fill(lastName);
    await this.page.locator('[data-test="postalCode"]').fill(postalCode);
    await this.page.locator('[data-test="continue"]').click();
  }

  async expectOverview() {
    await expect(this.page).toHaveURL(/checkout-step-two\.html/);
    await expect(this.page.locator('.title')).toHaveText('Checkout: Overview');
  }

  async finish() {
    await this.page.locator('[data-test="finish"]').click();
  }

  async expectComplete() {
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
    await expect(this.page.locator('.complete-header')).toHaveText(
      'Thank you for your order!'
    );
  }
}
