const { BrowserCheck } = require('checkly/constructs')

new BrowserCheck('shop-product-details-browser-check', {
  name: 'Shop Product Details',
  activated: true,
  code: {
    entrypoint: './product-details.spec.js',
  },
})
