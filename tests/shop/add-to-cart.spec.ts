import { test, expect } from '@playwright/test';

test('Add to Cart @shop', async ({ page }) => {
  // Navigate to the shop homepage
  await page.goto('/product/0PUK6V6EV0');

  // Add the product to the cart
  // await page.getByRole('link', { name: 'Solar System Color Imager $' }).click();
  await page.locator('select[data-cy="product-quantity"]').selectOption('1');
  await page.getByRole('button', { name: 'cart Add To Cart' }).click();

  // Assert that the shopping cart page is visible and contains the correct product
  await expect(page.getByRole('heading', { name: 'Shopping Cart' })).toBeVisible();
  await expect(page.getByRole('main').getByText('1', { exact: true })).toBeVisible();
});