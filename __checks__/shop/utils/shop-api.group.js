const { CheckGroupV2 } = require('checkly/constructs')

const shopAPIChecks = new CheckGroupV2('shop-api-checks-group', {
  name: 'shopAPIChecks',
  tags: ['shop', 'api'],
  baseUrl: process.env.BASE_URL || 'http://localhost:8080',
})

module.exports = { shopAPIChecks }
