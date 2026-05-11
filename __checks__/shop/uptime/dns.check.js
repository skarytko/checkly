const { DnsMonitor, DnsAssertionBuilder } = require('checkly/constructs')

new DnsMonitor('shop-homepage-dns-monitor', {
  name: 'Shop Homepage DNS',
  tags: ['shop', 'uptime'],
  activated: false,
  degradedResponseTime: 500,
  maxResponseTime: 1000,
  request: {
    recordType: 'A',
    query: 'host.docker.internal',
    assertions: [
      DnsAssertionBuilder.responseCode().equals('NOERROR'),
    ],
  },
})
