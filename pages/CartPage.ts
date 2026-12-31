import { Page, Locator, expect } from '@playwright/test';

/** Cart page for SauceDemo. */
export class CartPage {
  readonly page: Page;
  readonly title: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/cart\.html/);
    await expect(this.title).toHaveText('Your Cart');
  }

  async expectItemPresent(productName: string) {
    await expect(
      this.page.locator('.inventory_item_name', { hasText: productName })
    ).toBeVisible();
  }

  async expectItemCount(count: number) {
    await expect(this.page.locator('.cart_item')).toHaveCount(count);
  }

  async removeItem(productName: string) {
    const slug = productName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    await this.page.locator(`[data-test="remove-${slug}"]`).click();
  }

  async checkout() {
    await this.page.locator('[data-test="checkout"]').click();
  }
}
