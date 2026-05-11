const { BrowserCheck } = require('checkly/constructs')
const { shopBrowserChecks } = require('../utils/shop-browser.group')

new BrowserCheck('shop-product-details-browser-check', {
  name: 'Shop Product Details',
  group: shopBrowserChecks,
  activated: true,
  code: {
    entrypoint: './product-details.spec.js',
  },
})
