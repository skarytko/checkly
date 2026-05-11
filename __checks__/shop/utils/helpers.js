function randomUserId() {
  return `checkly-${Math.random().toString(36).slice(2, 10)}`
}

module.exports = { randomUserId }
