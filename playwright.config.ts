
import 'dotenv/config';

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // ========================================
  // 1. TEST DIRECTORY
  // ========================================

  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  // Prevent accidental test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests in CI
  retries: process.env.CI ? 2 : 0,

  // Limit workers in CI
  workers: process.env.CI ? 1 : undefined,

  // ========================================
  // 2. TEST REPORTING
  // ========================================

  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],

  // ========================================
  // 3. SHARED TEST SETTINGS
  // ========================================

  use: {

    // Centralized Base URL
    baseURL: process.env.AE_BASE_URL ??
      'https://automationexercise.com',

    // Screenshot when a test fails
    screenshot: 'only-on-failure',

    // Save trace when retrying failed tests
    trace: 'on-first-retry',

    // Save video when a test fails
    video: 'retain-on-failure',

  },

  // ========================================
  // 4. BROWSER AND AUTH PROJECTS
  // ========================================

  projects: [

    // AUTHENTICATION SETUP
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts$/,
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    // AUTHENTICATED CHROMIUM
    {
      name: 'authenticated-chromium',
      testMatch: /authenticated\.auth\.ts$/,
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],

        // Reuse saved login session
        storageState: 'playwright/.auth/user.json',
      },
    },

    // CHROMIUM
    {
      name: 'chromium',
      testMatch: '**/*.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    // FIREFOX
    {
      name: 'firefox',
      testMatch: '**/*.spec.ts',
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    // WEBKIT (SAFARI ENGINE)
    {
      name: 'webkit',
      testMatch: '**/*.spec.ts',
      use: {
        ...devices['Desktop Safari'],
      },
    },

  ],

});
