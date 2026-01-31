describe('Scenario 4 | Logo', () => {
  const logoSelector = 'a[href="/"] img:visible';

  beforeEach(() => {
    cy.visit('https://www.airportlabs.com/');

    // Dismiss cookie banner if present
    cy.get('body').then(($body) => {
      const agreeButton = $body.find('button:contains("Agree")');
      if (agreeButton.length) {
        cy.wrap(agreeButton).click();
      }
    });
  });

  it('verifies logo visibility, dimensions > 0, and a negative check', () => {
    // Step 1: Logo is visible.
    cy.get(logoSelector).first().should('be.visible');

    // Step 2: Logo dimensions are greater than 0.
    cy.get(logoSelector).first().then(($logo) => {
      const logo = $logo[0];
      expect(logo.naturalWidth).to.be.greaterThan(0);
      expect(logo.naturalHeight).to.be.greaterThan(0);
    });

    // Step 3 (negative assertion): Logo src is not empty.
    cy.get(logoSelector).first().should('not.have.attr', 'src', '');
  });
});
