import { Page, Locator, test } from '@playwright/test';
import { BasePage } from './BasePage';
import { UserCredentials } from '../../data/testData';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly flashBanner: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('button[type="submit"]');
    this.flashBanner = page.locator('#flash');
  }

  async open(): Promise<void> {
    await this.navigateTo('/login');
  }

  async login(creds: UserCredentials): Promise<void> {
    await test.step(`Authenticate as user: ${creds.username}`, async () => {
      await this.fillAndBlur(this.usernameInput, creds.username);
      await this.fillAndBlur(this.passwordInput, creds.password);
      await this.submitButton.click();
    });
  }
}
