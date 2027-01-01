import fs from 'fs';
import path from 'path';
import { test as setup, expect } from '../src/fixtures/testFixtures';
import { STORAGE_STATE } from '../playwright.config';
import { TestData } from '../data/testData';

setup('authenticate and persist storageState', async ({ loginPage, page }) => {
  // Ensure .auth directory exists in clean CI runners
  fs.mkdirSync(path.dirname(STORAGE_STATE), { recursive: true });

  await loginPage.open();
  await loginPage.login(TestData.credentials.standardUser);

  await expect(loginPage.flashBanner).toContainText(TestData.messages.loginSuccess);
  await page.context().storageState({ path: STORAGE_STATE });
});
