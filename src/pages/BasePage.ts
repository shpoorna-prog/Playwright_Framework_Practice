import { Page, Locator, test } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async navigateTo(path: string): Promise<void> {
    await test.step(`Navigate to ${path}`, async () => {
      await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    });
  }

  async fillAndBlur(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
    await locator.blur();
  }
}
