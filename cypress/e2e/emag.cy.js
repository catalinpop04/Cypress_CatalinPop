const EmagShoppingPage = require('../support/pages/EmagShoppingPage');

describe('Navigate to eMAG', () => {
  it('opens eMAG homepage', () => {
    cy.fixture('emagCart').then((data) => {
      const page = new EmagShoppingPage(data);

      page.visitHome();
      page.acceptCookies();
      page.openTvCategory();
      page.sortByPriceDesc();
      page.filterByRating();
      page.addTvToCart();
      page.closeAddedModal();
      page.openAccessoryCategory();
      page.filterAccessoriesByBrand();
      page.addAccessoryToCart();
      page.openCart();
      page.assertCartSummaryVisible();

      page.readItemPrice(page.products.itemPrice1, 'TV line item').as('itemPrice1');
      page.readItemPrice(page.products.itemPrice2, 'Accessory line item').as('itemPrice2');

      page.assertProductTitleContainsBrand(page.products.tvTitle, 'TV');
      page.assertProductTitleContainsBrand(page.products.accessoryTitle, 'Accessory');

      cy.get('@itemPrice1').then((price1) => {
        cy.get('@itemPrice2').then((price2) => {
          page.assertTotalEqualsSumOf(price1, price2);
        });
      });
    });
  });
});