const fs = require('node:fs');
const path = require('node:path');
const { test: setup, expect } = require('@playwright/test');
const LoginPage = require('./page-objects/login-page');
const RegistrationPage = require('./page-objects/registration-page');

const authFile = path.join(process.cwd(), 'playwright', '.auth', 'user.json');

setup('authenticate test user', async ({ page }) => {
  const email = process.env.TEST_USER_EMAIL;
  const password = process.env.TEST_USER_PASSWORD;

  if (!email || !password) {
    throw new Error('Set TEST_USER_EMAIL and TEST_USER_PASSWORD in .env.');
  }

  const loginPage = new LoginPage(page);
  await loginPage.login(email, password);

  const loggedIn = await page
    .waitForURL(/\/panel\/garage/, { timeout: 5_000 })
    .then(() => true)
    .catch(() => false);

  if (!loggedIn) {
    await page.goto('/');

    const registrationPage = new RegistrationPage(page);
    await registrationPage.open();
    await registrationPage.fillForm({
      name: 'Playwright',
      lastName: 'User',
      email,
      password,
      repeatPassword: password,
    });

    await expect(registrationPage.registerButton()).toBeEnabled();
    await registrationPage.registerButton().click();
    await expect(registrationPage.modal()).toHaveCount(0);

    await loginPage.logout();
    await loginPage.login(email, password);
  }

  await expect(page).toHaveURL(/\/panel\/garage/);

  fs.mkdirSync(path.dirname(authFile), { recursive: true });
  await page.context().storageState({ path: authFile });
});
