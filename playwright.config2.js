// @ts-check
const { devices } = require('@playwright/test');

const Config = {
  testDir: './tests',
  retries: 0,
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  reporter: 'html',
  projects: [
    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        headless: false,
        screenshot: 'off',
        trace: 'on',
        //...devices['iPhone 11'],
      }
    },
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: true,
        screenshot: 'only-on-failure',//on, off, only-on-failure, on-first-retry
        video: 'retain-on-failure',//off,on, on-first-retry, retain-on-failure
        trace: 'on',
        ignoreHTTPSErrors: true,
        permissions: ['geolocation'],
        //viewport: { width: 720, height: 720 },
        // ...devices['samsung Galaxy S20'],
      }
    }

  ]
  ,
};

module.exports = Config;