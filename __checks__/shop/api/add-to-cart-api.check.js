const { ApiCheck, AssertionBuilder } = require('checkly/constructs')
const { v4 } = require('uuid')
const { shopAPIChecks } = require('../utils/shop-api.group.js')

const USER_ID = v4()

new ApiCheck('add-to-cart-api-check', {
  name: 'Shop Add To Cart API',
  group: shopAPIChecks,
  activated: true,
  degradedResponseTime: 5000,
  maxResponseTime: 20000,
  request: {
    url: 'http://host.docker.internal:8080/api/cart',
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
