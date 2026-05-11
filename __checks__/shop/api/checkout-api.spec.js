const { test, expect } = require('@playwright/test')
const { randomUserId } = require('../utils/helpers')

const BASE_URL = process.env.BASE_URL || 'http://localhost:8080'
const USER_ID = randomUserId()

test('Complete Checkout', async ({ request }) => {
  await test.step('Add to Cart', async () => {
    const response = await request.post(`${BASE_URL}/api/cart`, {
      headers: { 'Content-Type': 'application/json' },
      data: {
        userId: USER_ID,
        item: {
          productId: '0PUK6V6EV0',
          quantity: 1,
        },
      },
    })

    await expect(response).toBeOK()
    const cart = await response.json()
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].productId).toBe('0PUK6V6EV0')
  })

  await test.step('Checkout', async () => {
    const response = await request.post(`${BASE_URL}/api/checkout`, {
      headers: { 'Content-Type': 'application/json' },
      data: {
        "userId": USER_ID,
        "email": "someone@example.com",
        "address":{
          "streetAddress": "1600 Amphitheatre Parkway",
          "state": "CA",
          "country": "United States",
          "city": "Mountain View",
          "zipCode": "94043"
        },
        "userCurrency":"USD",
        "creditCard":{
          "creditCardCvv": 672,
          "creditCardExpirationMonth": 1,
          "creditCardExpirationYear": 2030,
          "creditCardNumber": "4432-8015-6152-0454"
        },
      },
    })

    await expect(response).toBeOK()
    const body = await response.json()
    expect(body).toMatchObject({ orderId: expect.any(String) })
  })
})
