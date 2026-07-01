import { test, expect } from '@playwright/test';
import { Auth } from '../pages/login.js';
import { InventoryPage } from '../pages/inventoryPage.js';
import { CartPage, CheckoutPage } from '../pages/cartPage.js';

const VALID_USER = {
  username: 'standard_user',
  password: 'secret_sauce',
};

const INVALID_USER = {
  username: 'standard_user',
  password: 'wrong_password',
};

test.describe('SauceDemo | Auth | Login', () => {

  test.beforeEach(async ({ page }) => {
    const auth = new Auth(page);
    await auth.navigate();
  });

  test('Auth - 001 | Login page elements are present and visible', async ({ page }) => {
    const auth = new Auth(page);
    await auth.verifyLogo();
    await auth.verifyPageTitle();
    await auth.verifyLoginPage();
  });

  test('Auth - 002 | Valid credentials log the user in successfully', async ({ page }) => {
    const auth = new Auth(page);
    await auth.login(VALID_USER.username, VALID_USER.password);
    await auth.verifySuccessfulLogin();
  });

  test('Auth - 003 | Invalid password shows the correct error message', async ({ page }) => {
    const auth = new Auth(page);
    await auth.login(INVALID_USER.username, INVALID_USER.password);
    await auth.verifyErrorMessage(
      'Epic sadface: Username and password do not match any user in this service'
    );
  });

});

test.describe('SauceDemo | Purchase Flow', () => {

  test('Purchase - 001 | User can buy the two cheapest items and reach order confirmation', async ({ page }) => {
    const auth = new Auth(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. Log in with valid credentials
    await auth.navigate();
    await auth.login(VALID_USER.username, VALID_USER.password);
    await auth.verifySuccessfulLogin();

    // 2. Add the two cheapest items to the cart
    const addedItems = await inventoryPage.addCheapestItemsToCart(2);
    expect(addedItems).toHaveLength(2);

    await inventoryPage.navigateToCart();
    await cartPage.verifyItemCount(2);

    // 3. Proceed to checkout and complete the order
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);

    await checkoutPage.fillInfo('Heiyo', 'Jun', '50000');
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    await checkoutPage.finishOrder();

    // 4. Verify the order confirmation page appears
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toBeVisible();
    expect(await checkoutPage.getConfirmationText()).toContain('Thank you for your order');
  });

});