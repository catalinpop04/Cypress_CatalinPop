describe('Scenario 4 | Logo', () => {
  const logoSelector = '[data-cy=site-logo], a[href="/"] img, a[href="/"] svg';

  beforeEach(() => {
    cy.visitHome();
    cy.dismissCookieBanner();
  });

  it('verifies logo visibility, dimensions > 0, and a negative check', () => {
    // Step 1: Logo is visible.
    cy.get(logoSelector).should('be.visible');

    // Step 2: Logo dimensions are greater than 0.
    cy.get(logoSelector).then(($logo) => {
      const logo = $logo[0];
      expect(logo.naturalWidth).to.be.greaterThan(0);
      expect(logo.naturalHeight).to.be.greaterThan(0);
    });

    // Step 3 (negative assertion): Logo src is not empty.
    cy.get(logoSelector).should('not.have.attr', 'src', '');

    // Step 4 (negative assertion): Logo does not open in a new tab.
    cy.get(logoSelector).closest('a').should('not.have.attr', 'target', '_blank');
  });
});
