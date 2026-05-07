const { test, expect } = require('@playwright/test')

test('Visit shop product details', async ({ page }) => {
  const response = await page.goto('http://host.docker.internal:8080/product/2ZYFJ3GM2N')
  expect(response?.status()).toBeLessThan(400)
  await page.screenshot({ path: 'product-details.jpg' })
})
