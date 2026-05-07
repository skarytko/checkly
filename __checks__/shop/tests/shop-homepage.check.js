const { BrowserCheck } = require('checkly/constructs')

new BrowserCheck('shop-homepage-browser-check', {
  name: 'Shop Homepage',
  activated: true,
  code: {
    entrypoint: './shop-homepage.spec.js',
  },
})
