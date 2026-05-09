import { test, expect } from '@playwright/test';

test('Checkout @shop', async ({ page }) => {
  // Navigate to the shop homepage
  await page.goto('/product/66VCHSJNUP');

  // Add the product to the cart
  // await page.getByRole('img', { name: 'select' }).click();
  await page.locator('select[data-cy="product-quantity"]').selectOption('1');
  await page.getByRole('button', { name: 'cart Add To Cart' }).click();

  // Complete the checkout process
  await page.getByRole('button', { name: 'Place Order' }).click();

  // Assert that the order confirmation message is visible
  await expect(page.getByRole('heading', { name: 'Your order is complete!' })).toBeVisible();
});