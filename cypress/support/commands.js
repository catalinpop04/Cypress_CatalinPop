// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('visitHome', () => {
  cy.visit('https://www.airportlabs.com/');
});

Cypress.Commands.add('visitContact', () => {
  cy.visit('https://airportlabs.com/other/get-in-touch');
});

Cypress.Commands.add('dismissCookieBanner', () => {
  cy.get('body').then(($body) => {
    const agreeButton = $body.find('button:contains("Agree")');
    if (agreeButton.length) {
      cy.wrap(agreeButton).click();
    }
  });
});