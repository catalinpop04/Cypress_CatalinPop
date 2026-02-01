describe('Scenario 5 | Careers page', () => {
  const careersUrl = 'https://www.airportlabs.com/careers';
  const heroHeading = 'Become a Key Part of Global Aviation Efficiency';
  const openingsHeading = 'Current Opportunities';
  const roleTitle = 'Automation QA Engineer';
  const applyNowText = 'Apply Now';
  const applyNowSelector = 'a.button.w-inline-block';

  beforeEach(() => {
    cy.visit(careersUrl);
    cy.dismissCookieBanner();
  });

  it('opens a role and validates mailto apply link', () => {
    cy.contains('h1', heroHeading).should('be.visible');

    cy.contains('h2', openingsHeading)
      .scrollIntoView()
      .should('be.visible');

    // Open the QA role card by its label.
    cy.contains(roleTitle)
      .scrollIntoView({ block: 'center' })
      .should('be.visible')
      .click({ force: true });

    // Verify the Apply Now button opens the mail client.
    cy.contains(applyNowSelector, applyNowText)
      .scrollIntoView({ block: 'center' })
      .should('be.visible')
      .then(($link) => {
        const href = $link.attr('href');
        expect(
          href,
          'Apply Now should open mail client via mailto:careers@airportlabs.com'
        ).to.equal('mailto:careers@airportlabs.com');
      });
  });
});
