const { test, expect } = require('@playwright/test')
const { v4 } = require('uuid')

const BASE_URL = 'http://host.docker.internal:8080'
const USER_ID = v4()

test.beforeEach(async ({ request }) => {
  // Add a product to the cart before each test to ensure we have a consistent starting point
  await request.post(`${BASE_URL}/api/cart`, {
    headers: { 'Content-Type': 'application/json' },
    data: {
      userId: USER_ID,
      item: {
        productId: '0PUK6V6EV0',
        quantity: 1,
      },
    },
  });
})

test('Complete Checkout', async ({ request }) => {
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

  expect(response.status()).toBe(200)
  expect(await response.json()).toEqual({
    "orderId": expect.any(String),
    "shippingTrackingId": expect.any(String),
  })
})
