describe('Scenario 2 | Our Activity in Numbers', () => {
  const sectionSelector = '[data-cy=activity-numbers]';
  const sectionTitleFallback = 'h2';
  const statSelector = '[data-cy=activity-stat]';
  const statLabelSelector = '[data-cy=activity-stat-label]';
  const statValueSelector = '[data-cy=activity-stat-value]';

  beforeEach(() => {
    cy.visitHome();
    cy.dismissCookieBanner();
    cy.get('body').then(($body) => {
      if ($body.find(sectionSelector).length) {
        cy.get(sectionSelector).scrollIntoView();
      } else {
        cy.contains(sectionTitleFallback, 'Our activity in numbers', { matchCase: false }).scrollIntoView();
      }
    });
  });

  it('verifies statistic label, value, and styles from fixture', () => {
    cy.fixture('activityNumbers').then(({ stats }) => {
      const runAssertions = () => {
        stats.forEach((stat) => {
          // Step 1: Assert the label text is visible and matches the fixture.
          const labelTarget = `${statLabelSelector}, h4`;
          cy.contains(labelTarget, stat.label)
            .should('be.visible')
            .and('have.text', stat.label);

          // Step 2: Assert the label styles (font size/weight/color) match the fixture.
          cy.contains(labelTarget, stat.label)
            .should('have.css', 'font-size', stat.labelStyles.fontSize)
            .and('have.css', 'font-weight', stat.labelStyles.fontWeight)
            .and('have.css', 'color', stat.labelStyles.color)
            .then(($label) => {
              const valueTarget = `${statValueSelector}, h2`;
              const $stat =
                $label.closest(statSelector).length > 0 ? $label.closest(statSelector) : $label.parent();

              cy.wrap($stat).within(() => {
                // Step 3: Assert the value text is visible and matches the fixture.
                cy.contains(valueTarget, stat.value)
                  .should('be.visible')
                  .and('have.text', stat.value);

                // Step 4: Assert the value styles (font size/weight/color) match the fixture.
                cy.contains(valueTarget, stat.value)
                  .should('have.css', 'font-size', stat.valueStyles.fontSize)
                  .and('have.css', 'font-weight', stat.valueStyles.fontWeight)
                  .and('have.css', 'color', stat.valueStyles.color);
              });
            });
        });
      };

      cy.get('body').then(($body) => {
        if ($body.find(sectionSelector).length) {
          cy.get(sectionSelector).within(runAssertions);
        } else {
          runAssertions();
        }
      });
    });
  });
});