const { ApiCheck, AssertionBuilder } = require('checkly/constructs')
const { shopAPIChecks } = require('../utils/shop-api.group.js')
const { randomUserId } = require('../utils/helpers')

const USER_ID = randomUserId()

new ApiCheck('add-to-cart-api-check', {
  name: 'Shop Add To Cart API',
  group: shopAPIChecks,
  activated: true,
  degradedResponseTime: 5000,
  maxResponseTime: 20000,
  request: {
    url: '{{BASE_URL}}/api/cart',
    method: 'POST',
    followRedirects: true,
    skipSSL: false,
    headers: [
      { key: 'Content-Type', value: 'application/json' },
    ],
    body: JSON.stringify({
      userId: USER_ID,
      item: {
        productId: '0PUK6V6EV0',
        quantity: 1,
      },
    }),
    assertions: [
      AssertionBuilder.statusCode().equals(200),
    ],
  },
})
