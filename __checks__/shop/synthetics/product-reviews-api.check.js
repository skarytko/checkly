const { ApiCheck, AssertionBuilder } = require('checkly/constructs')
const { shopAPIChecks } = require('../utils/shop-api.group.js')

new ApiCheck('product-reviews-api-check', {
  name: 'Shop Product Reviews API',
  group: shopAPIChecks,
  activated: true,
  degradedResponseTime: 5000,
  maxResponseTime: 20000,
  request: {
    url: 'http://host.docker.internal:8080/api/product-reviews/0PUK6V6EV0',
    method: 'GET',
    followRedirects: true,
    skipSSL: false,
    headers: [
      { key: 'Content-Type', value: 'application/json' },
    ],
    assertions: [
      AssertionBuilder.statusCode().equals(200),
      AssertionBuilder.headers('content-type').contains('application/json'),
      AssertionBuilder.jsonBody('$[0].id').isNotNull(),
      AssertionBuilder.jsonBody('$[0].rating').isNotNull(),
    ],
  },
})
