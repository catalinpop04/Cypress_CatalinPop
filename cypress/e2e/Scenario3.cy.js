describe('Scenario 3 | Social media links', () => {
  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/AirportLabs',
      domain: 'facebook.com',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/airportlabspeople/',
      domain: 'instagram.com',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/airportlabs/',
      domain: 'linkedin.com',
    },
  ];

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

  it('verifies social link visibility, href, and domain', () => {
    socialLinks.forEach((link) => {
      cy.log(`Checking ${link.name} link`);

      // Step 1: Link is visible.
      cy.get(`a[href='${link.href}']`)
        .should('be.visible')
        .and('have.attr', 'href', link.href);

      // Step 2: Link href has the expected domain.
      cy.get(`a[href='${link.href}']`)
        .invoke('attr', 'href')
        .then((href) => {
          const hostname = new URL(href).hostname;
          expect(hostname).to.include(link.domain);
        });
    });
  });
});
