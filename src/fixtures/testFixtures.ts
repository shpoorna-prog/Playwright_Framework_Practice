import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { UserApiService, CreatedUserResponse } from '../api/UserApiService';
import { TestData } from '../../data/testData';

type FrameworkFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  userApi: UserApiService;
  provisionedApiUser: CreatedUserResponse; // Auto-creates & tears down test data
};

export const test = base.extend<FrameworkFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  userApi: async ({ request }, use) => {
    await use(new UserApiService(request));
  },

  // Stateful fixture with built-in setup & teardown lifecycle
  provisionedApiUser: async ({ userApi }, use) => {
    const createdUser = await userApi.createUser(TestData.api.newUser);
    await use(createdUser);
    // Automatic cleanup even if the UI assertion fails
    await userApi.deleteUser(createdUser.id);
  },
});

export { expect };

