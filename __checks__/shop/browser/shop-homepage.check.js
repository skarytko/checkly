const { BrowserCheck } = require('checkly/constructs')
const { shopBrowserChecks } = require('../utils/shop-browser.group')

new BrowserCheck('shop-homepage-browser-check', {
  name: 'Shop Homepage',
  group: shopBrowserChecks,
  activated: true,
  code: {
    entrypoint: './shop-homepage.spec.js',
  },
})
