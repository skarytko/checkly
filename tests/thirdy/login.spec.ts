import { test, expect } from '@playwright/test';

test('Login @thirdy', async ({ page }) => {
  await page.goto('https://thirdy.karytko.com/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('admin@yottaa.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('yottaaisfun');
  await page.getByRole('button', { name: 'Login' }).click();

  // Assert that the heading with the text "Snapshots Created" is visible after logging in
  await expect(page.getByRole('heading', { name: 'Snapshots Created' })).toBeVisible();
});