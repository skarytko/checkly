const { test, expect } = require('@playwright/test')

test('Visit shop homepage', async ({ page }) => {
  const response = await page.goto('http://host.docker.internal:8080')
  expect(response?.status()).toBeLessThan(400)
  await page.screenshot({ path: 'shop-homepage.jpg' })
})
