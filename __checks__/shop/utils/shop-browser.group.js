const { CheckGroupV2 } = require('checkly/constructs')

const shopBrowserChecks = new CheckGroupV2('shop-browser-checks-group', {
  name: 'shopBrowserChecks',
  tags: ['shop', 'browser'],
})

module.exports = { shopBrowserChecks }
