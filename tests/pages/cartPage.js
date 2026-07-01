import { expect } from '@playwright/test';

class CartPage {
  constructor(page) {

    this.page = page;

    // Cart container locators
    this.cartContainer = page.locator('[data-test="cart-contents-container"]');
    this.cartList = page.locator('[data-test="cart-list"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');

    // Per-item locators (scope with .nth()/.filter() against cartItems)
    this.itemQuantity = page.locator('[data-test="item-quantity"]');
    this.itemName = page.locator('[data-test="inventory-item-name"]');
    this.itemDesc = page.locator('[data-test="inventory-item-desc"]');
    this.itemPrice = page.locator('[data-test="inventory-item-price"]');

    // Footer locators
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async getItemCount() {
    return this.cartItems.count();
  }

  /** Returns a cart row Locator for a given product name. */
  getItemRow(productName) {
    return this.cartItems.filter({ has: this.page.locator('[data-test="inventory-item-name"]', { hasText: productName }) });
  }

  async removeItem(productName) {
    const row = this.getItemRow(productName);
    await row.locator('button[data-test^="remove-"]').click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  // Verification methods
  async verifyCartContainsItem(productName) {
    await expect(this.getItemRow(productName)).toBeVisible();
  }

  async verifyItemCount(expectedCount) {
    await expect(this.cartItems).toHaveCount(expectedCount);
  }

  async verifyItemQuantity(productName, expectedQuantity) {
    const row = this.getItemRow(productName);
    await expect(row.locator('[data-test="item-quantity"]')).toHaveText(String(expectedQuantity));
  }
}

class CheckoutPage {
  constructor(page) {

    this.page = page;

    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('.complete-header');
  }

  async fillInfo(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  async finishOrder() {
    await this.finishButton.click();
  }

  async getConfirmationText() {
    return this.completeHeader.innerText();
  }
}

export { CartPage, CheckoutPage };