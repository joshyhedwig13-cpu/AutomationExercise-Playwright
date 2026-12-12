
import { test, expect } from '@playwright/test';

test('Verify Saved Login Session', async ({ page }) => {

  await page.goto('https://automationexercise.com/');

  await expect(
    page.getByText(/Logged in as/i)
  ).toBeVisible();

  console.log('Authenticated session reused successfully');

});
