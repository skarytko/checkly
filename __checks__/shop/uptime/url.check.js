const { UrlMonitor, UrlAssertionBuilder } = require('checkly/constructs')

new UrlMonitor('shop-homepage-url-monitor', {
  name: 'Shop Homepage',
  tags: ['shop', 'uptime'],
  activated: true,
  degradedResponseTime: 5000,
  maxResponseTime: 20000,
  request: {
    url: 'http://host.docker.internal:8080',
    assertions: [
      UrlAssertionBuilder.statusCode().equals(200),
    ],
  },
})
