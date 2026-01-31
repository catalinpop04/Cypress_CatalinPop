const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    // JavaScript only – TypeScript spec files are not run
    specPattern: [
      'cypress/e2e/**/*.cy.js',
      'cypress/e2e/*.cy.js',
    ],
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    experimentalStudio: true,
  },
})
