const { test, expect } = require('@playwright/test')

const BASE_URL = process.env.BASE_URL || 'http://localhost:8080'

test('Visit shop homepage', async ({ page }) => {
  const response = await page.goto(`${BASE_URL}`)
  expect(response?.status()).toBeLessThan(400)
  await page.screenshot({ path: 'shop-homepage.jpg' })
})
