const { AgenticCheck, Frequency } = require('checkly/constructs')

new AgenticCheck('thirdy-tests-home-agentic-check', {
  name: 'Thridy Tests Home (Agentic)',
  activated: true,
  tags: ['thirdy', 'agentic'],
  frequency: Frequency.EVERY_1H,
  prompt: `
    Navigate to https://thirdy.karytko.com.
    Enter user name "admin@yottaa.com".
    Enter password "yottaaisfun".
    Click login button.
    Click on tests link in the sidebar.
    Verify the "Tests" page is displayed with a list of tests.
  `,
})
