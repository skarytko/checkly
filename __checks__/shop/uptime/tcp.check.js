const { TcpMonitor, TcpAssertionBuilder } = require('checkly/constructs')

new TcpMonitor('shop-homepage-tcp-monitor', {
  name: 'Shop Homepage TCP',
  tags: ['shop', 'uptime'],
  activated: true,
  degradedResponseTime: 5000,
  maxResponseTime: 5000,
  request: {
    hostname: 'host.docker.internal:8000',
    port: 8080,
    assertions: [
      TcpAssertionBuilder.responseTime().lessThan(2000),
    ],
  },
})
