const { ApiCheck, AssertionBuilder } = require('checkly/constructs')
const { shopAPIChecks } = require('../utils/shop-api.group.js')

new ApiCheck('product-recommendations-api-check', {
  name: 'Shop Product Recommendations API',
  group: shopAPIChecks,
  activated: true,
  degradedResponseTime: 5000,
  maxResponseTime: 20000,
  request: {
    url: 'http://host.docker.internal:8080/api/recommendations?productIds=1YMWWN1N4O&currencyCode=USD',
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
      AssertionBuilder.jsonBody('$[0].priceUsd.currencyCode').equals('USD'),
    ],
  },
})
