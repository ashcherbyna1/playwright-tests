const { test, expect } = require('./fixtures');

test('authenticated user can open Garage page', async ({ userGaragePage }) => {
  await expect(userGaragePage.page).toHaveURL(/\/panel\/garage/);
  await expect(userGaragePage.garageTitle()).toBeVisible();
  await expect(userGaragePage.addCarButton()).toBeVisible();
});
