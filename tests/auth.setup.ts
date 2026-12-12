
import 'dotenv/config';

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Save Authenticated Session', async ({ page }) => {

  // Step 1: Read credentials from .env
  const email = process.env.AE_EMAIL;
  const password = process.env.AE_PASSWORD;

  if (!email || !password) {
    throw new Error('Missing credentials in .env');
  }

  // Step 2: Initialize Login Page Object
  const loginPage = new LoginPage(page);

  // Step 3: Open login page
  await loginPage.goto();

  // Step 4: Perform login
  await loginPage.login(email, password);

  // Step 5: Verify login success
  await expect(
    page.getByText(/Logged in as/i)
  ).toBeVisible({ timeout: 10000 });

  console.log('Login verified successfully');

  // Step 6: Save authenticated browser session
  await page.context().storageState({
    path: 'playwright/.auth/user.json'
  });

  console.log('Authenticated session saved successfully');

});
