import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

export const apiBaseURL =
  process.env.BOOKER_API_URL ?? 'https://restful-booker.herokuapp.com';

// npm sets npm_lifecycle_event to the name of the script being run.
const suiteByScript: Record<string, string> = {
  'test:api': 'api',
  'test:database': 'database',
  'test:ui': 'ui',
};
const suite = suiteByScript[process.env.npm_lifecycle_event ?? ''] ?? 'all';

/**
 * Environment variables are loaded from the project-root .env file.
 */

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Do not retry failed tests. */
  retries: 0,
  /* Use two workers on CI. */
  workers: process.env.CI ? 2 : undefined,
  outputDir: `test-results/${suite}`,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [['html', { outputFolder: `playwright-report/${suite}` }]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: process.env.UI_BASE_URL ?? 'https://www.saucedemo.com',

    screenshot: 'only-on-failure',

    /* Retain traces for failed tests. See https://playwright.dev/docs/trace-viewer */
    trace: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        viewport: null,
        headless: true,
        launchOptions: { args: ['--start-maximized'] },
      },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  // reuseExistingServer: !process.env.CI,
  // },
});
