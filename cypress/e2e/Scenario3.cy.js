describe('Scenario 3 | Social media links', () => {
  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/AirportLabs',
      domain: 'facebook.com',
      dataCy: 'social-link-facebook',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/airportlabspeople/',
      domain: 'instagram.com',
      dataCy: 'social-link-instagram',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/airportlabs/',
      domain: 'linkedin.com',
      dataCy: 'social-link-linkedin',
    },
  ];

  beforeEach(() => {
    cy.visitHome();
    cy.dismissCookieBanner();
    cy.scrollTo('bottom');
  });

  socialLinks.forEach((link) => {
    it(`verifies ${link.name} link`, () => {
      const linkSelector = `[data-cy=${link.dataCy}], a[href='${link.href}']`;

      // Step 1: Link is visible and points to expected href.
      cy.get(linkSelector)
        .should('be.visible')
        .and('have.attr', 'href', link.href);

      // Step 2: Link href has the expected domain.
      cy.get(linkSelector)
        .invoke('attr', 'href')
        .then((href) => {
          const hostname = new URL(href).hostname;
          expect(hostname).to.include(link.domain);
        });
    });
  });
});
