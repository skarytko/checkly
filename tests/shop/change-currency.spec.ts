import { test, expect } from '@playwright/test';

test('Change Currency @shop', async ({ page }) => {
  // Navigate to the product page
  await page.goto('/product/66VCHSJNUP');

  // Change the currency to EUR
  await page.locator('select[name="currency_code"]').selectOption('EUR');

  // Assert that the product price is displayed in EUR
  // await expect(page.getByText('€ 309.55')).toBeVisible();
  await expect(page.locator('span[data-cy="product-price"]')).toContainText('€');
});