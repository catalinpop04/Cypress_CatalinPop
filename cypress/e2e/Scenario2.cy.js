describe('Scenario 2 | Our Activity in Numbers', () => {
  const sectionTitle = 'Our activity in numbers';

  beforeEach(() => {
    cy.visit('https://www.airportlabs.com/');

    // Dismiss cookie banner if present
    cy.get('body').then(($body) => {
      const agreeButton = $body.find('button:contains("Agree")');
      if (agreeButton.length) {
        cy.wrap(agreeButton).click();
      }
    });

    cy.contains('h2', sectionTitle, { matchCase: false }).scrollIntoView();
  });

  it('verifies statistic label, value, and styles from fixture', () => {
    cy.fixture('activityNumbers').then(({ stats }) => {
      stats.forEach((stat) => {
        cy.log(`Verifying statistic: "${stat.label}" → "${stat.value}"`);

        // Step 1: Assert the label text is visible and matches the fixture.
        cy.contains('h4', stat.label)
          .should('be.visible')
          .and('have.text', stat.label);

        // Step 2: Assert the label styles (font size/weight/color) match the fixture.
        cy.contains('h4', stat.label)
          .should('have.css', 'font-size', stat.labelStyles.fontSize)
          .and('have.css', 'font-weight', stat.labelStyles.fontWeight)
          .and('have.css', 'color', stat.labelStyles.color);

        cy.contains('h4', stat.label)
          .parent()
          .within(() => {
            // Step 3: Assert the value text is visible and matches the fixture.
            cy.contains('h2', stat.value)
              .should('be.visible')
              .and('have.text', stat.value);

            // Step 4: Assert the value styles (font size/weight/color) match the fixture.
            cy.contains('h2', stat.value)
              .should('have.css', 'font-size', stat.valueStyles.fontSize)
              .and('have.css', 'font-weight', stat.valueStyles.fontWeight)
              .and('have.css', 'color', stat.valueStyles.color);
          });
      });
    });
  });
});