const { BrowserCheck } = require('checkly/constructs')

new BrowserCheck('shop-add-to-cart-browser-check', {
  name: 'Shop Add To Cart',
  activated: false,
  code: {
    entrypoint: './add-to-cart.spec.js',
  },
})
