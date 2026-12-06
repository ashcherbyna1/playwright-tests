const path = require('node:path');
const { test: base } = require('@playwright/test');
const GaragePage = require('./page-objects/garage-page');

const authFile = path.join(process.cwd(), 'playwright', '.auth', 'user.json');

const test = base.extend({
  userGaragePage: async ({ browser, baseURL }, use) => {
    const context = await browser.newContext({
      baseURL,
      httpCredentials: {
        username: process.env.HTTP_USERNAME || 'guest',
        password: process.env.HTTP_PASSWORD || 'welcome2qauto',
      },
      storageState: authFile,
    });

    try {
      const page = await context.newPage();
      const garagePage = new GaragePage(page);

      await garagePage.open();
      await use(garagePage);
    } finally {
      await context.close();
    }
  },
});

module.exports = { test, expect: base.expect };
