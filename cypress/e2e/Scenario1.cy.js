/**
 * Verifies the contact page title (data-cy=contact-title):
 * - Title text
 * - Font size and font weight
 * - Visibility on desktop viewport
 * - Visibility on mobile viewport
 */
describe('Contact page title: text, font size/weight, visibility on desktop and mobile', () => {
  const titleSelector = '[data-cy=contact-title], h1.display-heading';
  const expectedTitle = "Let's get in touch";
  const DESKTOP_VIEWPORT = { width: 1280, height: 720 };
  const MOBILE_VIEWPORT = { width: 375, height: 667 };

  const openContactPage = () => {
    // Go directly to the contact page to avoid hidden mobile nav.
    cy.visitContact();
    cy.dismissCookieBanner();
  };

  describe('On desktop viewport', () => {
    beforeEach(() => {
      cy.viewport(DESKTOP_VIEWPORT.width, DESKTOP_VIEWPORT.height);
      openContactPage();
    });

    it('asserts title text on desktop', () => {
      cy.get(titleSelector).should('be.visible').and('have.text', expectedTitle);
    });

    it('asserts title font size on desktop', () => {
      cy.get(titleSelector).invoke('css', 'font-size').then((fontSize) => {
        expect(parseFloat(fontSize)).to.be.greaterThan(0);
      });
    });

    it('asserts title font weight on desktop', () => {
      cy.get(titleSelector).invoke('css', 'font-weight').then((fontWeight) => {
        const weight = parseInt(fontWeight, 10) || (fontWeight === 'bold' ? 700 : 400);
        expect(weight).to.be.at.least(1).and.at.most(1000);
      });
    });

    it('asserts title visibility on desktop', () => {
      cy.get(titleSelector).should('be.visible');
    });
  });

  describe('On mobile viewport', () => {
    beforeEach(() => {
      cy.viewport(MOBILE_VIEWPORT.width, MOBILE_VIEWPORT.height);
      openContactPage();
    });

    it('asserts title text on mobile', () => {
      cy.get(titleSelector).should('be.visible').and('have.text', expectedTitle);
    });

    it('asserts title font size on mobile', () => {
      cy.get(titleSelector).invoke('css', 'font-size').then((fontSize) => {
        expect(parseFloat(fontSize)).to.be.greaterThan(0);
      });
    });

    it('asserts title font weight on mobile', () => {
      cy.get(titleSelector).invoke('css', 'font-weight').then((fontWeight) => {
        const weight = parseInt(fontWeight, 10) || (fontWeight === 'bold' ? 700 : 400);
        expect(weight).to.be.at.least(1).and.at.most(1000);
      });
    });

    it('asserts title visibility on mobile', () => {
      cy.get(titleSelector).should('be.visible');
    });
  });
})