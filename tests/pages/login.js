import { expect } from "@playwright/test";

class Auth {
  constructor(page) {

    this.page = page;

    // Homepage / login page locators
    this.logo = page.locator('.login_logo');

    // Login form locators (data-test attributes per current markup)
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');

    // Error state locators
    this.errorMessageContainer = page.locator('.error-message-container');
    this.errorMessage = page.locator('.error-message-container [data-test="error"]');
    this.errorCloseButton = page.locator('.error-button');

    // Post-login locators
    this.inventoryContainer = page.locator('.inventory_list');

    // Constants
    this.baseURL = 'https://www.saucedemo.com/';
    this.pageTitle = 'Swag Labs';
  }

  async navigate() {
    await this.page.goto(this.baseURL);
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // Verification methods
  async verifyPageTitle() {
    await expect(this.page).toHaveTitle(this.pageTitle);
  }

  async verifyLogo() {
    await expect(this.logo).toBeVisible();
    await expect(this.logo).toHaveText('Swag Labs');
  }

  async verifyLoginPage() {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
    await expect(this.loginButton).toHaveAttribute('value', 'Login');
  }

  async verifySuccessfulLogin() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.inventoryContainer).toBeVisible();
  }

  async verifyErrorMessage(expectedText) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(expectedText);
  }
}

export { Auth };