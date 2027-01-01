import { defineConfig, devices } from '@playwright/test';
import path from 'path';

export const STORAGE_STATE = path.join(__dirname, '.auth/user.json');

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 10_000 },

  reporter: process.env.CI
    ? [['blob'], ['github']]
    : [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: process.env.BASE_URL || 'https://the-internet.herokuapp.com/login',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
  },

  projects: [
    // 1. Global Auth Setup Project
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    // 2. Authenticated Chromium Suite
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: STORAGE_STATE,
      },
      dependencies: ['setup'],
    },
    // 3. Authenticated Firefox Suite
    //{
      //name: 'firefox',
      //use: {
        //...devices['Desktop Firefox'],
        //storageState: STORAGE_STATE,
      //},
      //dependencies: ['setup'],
    //},
  ],
});
