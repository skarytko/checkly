const { MultiStepCheck, Frequency } = require('checkly/constructs')
const { shopAPIChecks } = require('../utils/shop-api.group.js')

new MultiStepCheck('checkout-api-check', {
  name: 'Shop Checkout (Multi-Step API)',
  group: shopAPIChecks,
  activated: true,
  degradedResponseTime: 5000,
  maxResponseTime: 20000,
  frequency: Frequency.EVERY_10M,
  locations: ['us-east-1', 'eu-west-1'],
  code: {
    entrypoint: './checkout-api.spec.js',
  },
})
