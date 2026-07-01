import { test, expect } from '@playwright/test';
import { Auth } from '../pages/login.js';
import { CartPage, CheckoutPage } from '../pages/cartPage.js';
import { InventoryPage } from '../pages/inventoryPage.js';

const VALID_USER = {
  username: 'standard_user',
  password: 'secret_sauce',
};

const LOCKED_USER = {
  username: 'locked_out_user',
  password: 'secret_sauce',
};

test.describe('SauceDemo | Negative Test Cases', () => {

  test.beforeEach(async ({ page }) => {
    const auth = new Auth(page);
    await auth.navigate();
  });

  test('Auth - N001 | Empty username and password shows error', async ({ page }) => {
    const auth = new Auth(page);
    await auth.login('', '');
    await auth.verifyErrorMessage('Epic sadface: Username is required');
  });

  test('Auth - N002 | Empty password shows error', async ({ page }) => {
    const auth = new Auth(page);
    await auth.login(VALID_USER.username, '');
    await auth.verifyErrorMessage('Epic sadface: Password is required');
  });

  test('Auth - N003 | Locked out user sees correct error message', async ({ page }) => {
    const auth = new Auth(page);
    await auth.login(LOCKED_USER.username, LOCKED_USER.password);
    await auth.verifyErrorMessage('Epic sadface: Sorry, this user has been locked out.');
  });

  test('Checkout - N001 | Checkout with missing first name shows error', async ({ page }) => {
    const auth = new Auth(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await auth.login(VALID_USER.username, VALID_USER.password);
    await inventoryPage.addCheapestItemsToCart(1);
    await inventoryPage.navigateToCart();
    await cartPage.checkout();

    await checkoutPage.fillInfo('', 'Jun', '50000');
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');
  });

  test('Checkout - N002 | Checkout with missing last name shows error', async ({ page }) => {
    const auth = new Auth(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await auth.login(VALID_USER.username, VALID_USER.password);
    await inventoryPage.addCheapestItemsToCart(1);
    await inventoryPage.navigateToCart();
    await cartPage.checkout();

    await checkoutPage.fillInfo('Heiyo', '', '50000');
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Last Name is required');
  });

  test('Checkout - N003 | Checkout with missing postal code shows error', async ({ page }) => {
    const auth = new Auth(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await auth.login(VALID_USER.username, VALID_USER.password);
    await inventoryPage.addCheapestItemsToCart(1);
    await inventoryPage.navigateToCart();
    await cartPage.checkout();

    await checkoutPage.fillInfo('Heiyo', 'Jun', '');
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');
  });

});
