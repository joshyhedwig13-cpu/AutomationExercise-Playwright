
import { type Page, type Locator } from '@playwright/test';

export class LoginPage {

  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly loggedInUser: Locator;

  constructor(private readonly page: Page) {

    this.emailInput = page.locator(
      '[data-qa="login-email"]'
    );

    this.passwordInput = page.locator(
      '[data-qa="login-password"]'
    );

    this.loginButton = page.getByRole(
      'button',
      { name: 'Login', exact: true }
    );

    this.loggedInUser = page.getByRole(
      'link',
      { name: /Logged in as/i }
    );
  }

  async goto() {
    await this.page.goto('https://automationexercise.com/login');
  }

  async login(email: string, password: string) {

    await this.emailInput.fill(email);

    await this.passwordInput.fill(password);

    await this.loginButton.click();
  }
}
