import { expect } from '@playwright/test';

class InventoryPage {
  constructor(page) {

    this.page = page;

    // Header / nav locators
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.menuButton = page.locator('[data-test="open-menu"]');
    this.closeMenuButton = page.locator('[data-test="close-menu"]');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    this.resetAppStateLink = page.locator('[data-test="reset-sidebar-link"]');

    // Sort locators
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.activeSortOption = page.locator('[data-test="active-option"]');

    // Inventory list locators
    this.inventoryList = page.locator('[data-test="inventory-list"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.itemName = page.locator('[data-test="inventory-item-name"]');
    this.itemPrice = page.locator('[data-test="inventory-item-price"]');
    this.itemDesc = page.locator('[data-test="inventory-item-desc"]');

    // Constants
    this.expectedTitle = 'Products';
  }

  async navigateToCart() {
    await this.cartLink.click();
  }

  async openMenu() {
    await this.menuButton.click();
  }

  async logout() {
    await this.openMenu();
    await this.logoutLink.click();
  }

  async sortBy(option) {
    // option: 'az' | 'za' | 'lohi' | 'hilo'
    await this.sortDropdown.selectOption(option);
  }

  /**
   * Reads every item's name, price, and "Add to cart" button,
   * then returns them sorted cheapest-first. Locates the button
   * via the item's data-test id rather than a hardcoded name list,
   * so the test still works if the catalog or item order changes.
   */
  async getItemsSortedByPrice() {
    const count = await this.inventoryItems.count();
    const items = [];

    for (let i = 0; i < count; i++) {
      const item = this.inventoryItems.nth(i);
      const name = await item.locator('[data-test="inventory-item-name"]').innerText();
      const priceText = await item.locator('[data-test="inventory-item-price"]').innerText();
      const price = parseFloat(priceText.replace('$', ''));
      const addButton = item.locator('button[data-test^="add-to-cart-"]');
      items.push({ name, price, addButton });
    }

    return items.sort((a, b) => a.price - b.price);
  }

  async addCheapestItemsToCart(quantity = 2) {
    const sorted = await this.getItemsSortedByPrice();
    const toAdd = sorted.slice(0, quantity);
    for (const item of toAdd) {
      await item.addButton.click();
    }
    return toAdd;
  }

  // Verification methods
  async verifyPageTitle() {
    await expect(this.pageTitle).toHaveText(this.expectedTitle);
  }

  async verifyInventoryListVisible() {
    await expect(this.inventoryList).toBeVisible();
    await expect(this.inventoryItems.first()).toBeVisible();
  }

  async verifyCartItemCount(expectedCount) {
    if (expectedCount === 0) {
      await expect(this.cartLink).not.toHaveText(/\d+/);
    } else {
      await expect(this.cartLink).toHaveText(String(expectedCount));
    }
  }
}

export { InventoryPage };