const { test, expect } = require('@playwright/test')

test.describe('Add to cart', () => {
  test('Navigate to home page', async ({ page }) => {
    await page.goto('http://localhost:8080/')

  })

  test('Product Detail Page', async ({ page }) => {
    const firstProduct = page.locator('a[href*="/product/"]').first()
    const productName = await firstProduct.innerText()
    await firstProduct.click()

    expect(page.locator('h1')).toContainText('Shopping Cart') 
  })

  test('Validate cart', async ({ page }) => {
    await page.getByText('Add To Cart').click()
    await expect(page.locator('h1')).toContainText('Shopping Cart') 
  })
})