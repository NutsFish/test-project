import { test as base, Page, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginForm';

type MyFixtures = {
  page : Page;
};

export const test = base.extend<MyFixtures>({
  page : async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('test@test.com', '1234567890');
    await expect(page.getByText('You are now logged in as test')).toBeVisible();
    await use(page);
  },
});

export { expect };