import { test, expect } from '../../src/fixtures/testFixtures';
import { TestData } from '../../data/testData';

test.describe('Authenticated User & Hybrid API Workflows', () => {
  test.beforeAll(async () => {
    // Suite-level precondition check or telemetry marker
    console.log('Starting Hybrid E2E Suite...');
  });

  test.beforeEach(async ({ dashboardPage }) => {
    // Lands directly in /secure without re-logging in thanks to storageState
    await dashboardPage.openSecureArea();
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      await testInfo.attach('failure-url', {
        body: page.url(),
        contentType: 'text/plain',
      });
    }
  });

  test('should bypass login via storageState and verify dashboard @smoke', async ({
    dashboardPage,
  }) => {
    await dashboardPage.verifyAuthenticatedSession();
  });

  test('should validate hybrid API provisioning alongside UI session @regression', async ({
    dashboardPage,
    userApi,
    provisionedApiUser,
  }) => {
    // 1. Validate API resource created & auto-cleaned by custom fixture
    expect(provisionedApiUser.name).toBe(TestData.api.newUser.name);
    const fetchedUser = await userApi.getUserById(1);
    expect(fetchedUser.id).toBe(1);

    // 2. Validate active UI session concurrently
    await dashboardPage.verifyAuthenticatedSession();
  });

  test('should intercept and mock network responses cleanly @regression', async ({
    page,
    dashboardPage,
  }) => {
    await page.route('**/api/status', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ service: 'healthy', region: 'global' }),
      });
    });

    await dashboardPage.verifyAuthenticatedSession();
  });
});

// Explicitly clear storageState for negative login & logout verification
test.describe('Unauthenticated Session Flows', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('should redirect unauthenticated user from secure area to login @smoke', async ({
    dashboardPage,
    loginPage,
  }) => {
    await dashboardPage.openSecureArea();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.flashBanner).toContainText('You must login to view the secure area!');
  });
});
