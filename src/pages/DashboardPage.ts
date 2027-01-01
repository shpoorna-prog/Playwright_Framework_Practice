import { Page, Locator, expect, test } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly heading: Locator;
  readonly flashBanner: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('h2');
    this.flashBanner = page.locator('#flash');
    this.logoutButton = page.locator('a[href="/logout"]');
  }

  async openSecureArea(): Promise<void> {
    await this.navigateTo('/secure');
  }

  async verifyAuthenticatedSession(): Promise<void> {
    await test.step('Verify authenticated dashboard state', async () => {
      await expect(this.heading).toHaveText('Secure Area');
      await expect(this.logoutButton).toBeVisible();
    });
  }

  async logout(): Promise<void> {
    await test.step('Log out from dashboard', async () => {
      await this.logoutButton.click();
    });
  }
}
