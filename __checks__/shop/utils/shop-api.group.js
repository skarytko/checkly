const { CheckGroupV2 } = require('checkly/constructs')

const shopAPIChecks = new CheckGroupV2('shop-api-checks-group', {
  name: 'shopAPIChecks',
  baseUrl: 'http://host.docker.internal:8080',
})

module.exports = { shopAPIChecks }
