const { test, expect } = require('@playwright/test')

const BASE_URL = process.env.BASE_URL || 'http://localhost:8080'

test('Visit shop product details', async ({ page }) => {
  const response = await page.goto(`${BASE_URL}/product/2ZYFJ3GM2N`)
  expect(response?.status()).toBeLessThan(400)
  await page.screenshot({ path: 'product-details.jpg' })
})
