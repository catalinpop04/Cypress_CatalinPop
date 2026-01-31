describe('Scenario 5 | DataLayer for social link click', () => {
  const socialLink = {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/airportlabs/',
    domain: 'linkedin.com',
  };

  beforeEach(() => {
    cy.visit('https://www.airportlabs.com/');

    // Dismiss cookie banner if present
    cy.get('body').then(($body) => {
      const agreeButton = $body.find('button:contains("Agree")');
      if (agreeButton.length) {
        cy.wrap(agreeButton).click();
      }
    });

    cy.scrollTo('bottom');
  });

  it('records a dataLayer event when a social link is clicked', () => {
    // Step 1: Link is visible before clicking.
    cy.get(`a[href='${socialLink.href}']`)
      .should('be.visible')
      .and('have.attr', 'href', socialLink.href);

    // Step 2: dataLayer exists and initial length is captured.
    cy.window().its('dataLayer').should('be.an', 'array');
    cy.window().then((win) => {
      const initialLength = win.dataLayer.length;

      // Step 3: Prevent navigation and click the link.
      cy.get(`a[href='${socialLink.href}']`).then(($link) => {
        $link[0].addEventListener('click', (e) => e.preventDefault());
      });
      cy.get(`a[href='${socialLink.href}']`).click();

      // Step 4: dataLayer length increases and contains the link domain.
      cy.window().then((updatedWin) => {
        expect(updatedWin.dataLayer.length).to.be.greaterThan(initialLength);
        const lastEvent = updatedWin.dataLayer[updatedWin.dataLayer.length - 1];
        const payload = JSON.stringify(lastEvent).toLowerCase();
        expect(payload).to.include(socialLink.domain);
      });
    });
  });
});
