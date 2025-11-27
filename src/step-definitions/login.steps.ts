



import { Given, When, Then, World } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

let loginPage: LoginPage;

Given('I am on the login page', async function (this: World) {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  loginPage = new LoginPage(this.page);
  await loginPage.navigate();
});

When('I enter username {string} and password {string}', async function (this: World, username: string, password: string) {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  await loginPage.clearCredentials();
  await loginPage.login(username, password);
});

When('I click the login button', async function (this: World) {
  // The login method already clicks the button, so this step is handled in the previous step
  // But we can add a small wait to ensure the action is completed
  await this.page?.waitForTimeout(1000);
});

Then('I should be logged in successfully', async function (this: World) {
  const isSuccessful = await loginPage.isLoginSuccessful();
  expect(isSuccessful).toBe(true);
});

Then('I should see the logout button', async function (this: World) {
  const isLogoutVisible = await loginPage.isLogoutButtonVisible();
  expect(isLogoutVisible).toBe(true);
});

Then('I should see an error message {string}', async function (this: World, expectedMessage: string) {
  const actualMessage = await loginPage.getErrorMessage();
  expect(actualMessage).toContain(expectedMessage);
});

When('I click the logout button', async function (this: World) {
  await loginPage.logout();
});

Then('I should be redirected to the login page', async function (this: World) {
  if (!this.page) {
    throw new Error('Page is not initialized');
  }
  await this.page.waitForTimeout(2000);
  const currentUrl = this.page.url();
  expect(currentUrl).toContain('practice-test-login');
});




