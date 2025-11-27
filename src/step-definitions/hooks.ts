


import { Before, After, BeforeAll, AfterAll, World } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';

declare module '@cucumber/cucumber' {
  interface World {
    browser?: Browser;
    context?: BrowserContext;
    page?: Page;
  }
}

BeforeAll(async function () {
  console.log('Starting test suite...');
});

Before(async function (this: World) {
  this.browser = await chromium.launch({ 
    headless: process.env.HEADLESS !== 'false',
    slowMo: 100 
  });
  this.context = await this.browser.newContext({
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true
  });
  this.page = await this.context.newPage();
});

After(async function (this: World) {
  if (this.page) {
    // Take screenshot on failure
    const screenshotPath = `reports/screenshots/test_${Date.now()}.png`;
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    await this.page.close();
  }
  if (this.context) {
    await this.context.close();
  }
  if (this.browser) {
    await this.browser.close();
  }
});

AfterAll(async function () {
  console.log('Test suite completed.');
});



