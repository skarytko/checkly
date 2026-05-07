const { ApiCheck, AssertionBuilder } = require('checkly/constructs')
const { shopAPIChecks } = require('../utils/shop-api.group.js')

new ApiCheck('product-details-api-check', {
  name: 'Shop Product Details API',
  group: shopAPIChecks,
  activated: true,
  degradedResponseTime: 5000,
  maxResponseTime: 20000,
  request: {
    url: 'http://host.docker.internal:8080/api/products/0PUK6V6EV0?currencyCode=USD',
    method: 'GET',
    followRedirects: true,
    skipSSL: false,
    headers: [
      { key: 'Content-Type', value: 'application/json' },
    ],
    assertions: [
      AssertionBuilder.statusCode().equals(200),
      AssertionBuilder.headers('content-type').contains('application/json'),
      AssertionBuilder.jsonBody('$.score').isNotNull(),
    ],
  },
})
