class EmagShoppingPage {
  constructor(data) {
    this.data = data;
  }

  get selectors() {
    return this.data.selectors;
  }

  get products() {
    return this.data.products;
  }

  parsePrice(priceText) {
    const digits = (priceText || '').replace(/\D/g, '');
    if (digits.length < 3) return 0;
    return parseFloat(`${digits.slice(0, -2)}.${digits.slice(-2)}`);
  }

  visitHome() {
    cy.log('Step: Open eMAG homepage');
    cy.visit(this.data.homeUrl);
    cy.get('body').should('be.visible');
  }

  acceptCookies() {
    cy.log('Step: Accept cookie banner');
    cy.get(this.selectors.acceptCookies).click({ force: true });
  }

  openTvCategory() {
    cy.log('Step: Open TV category from main menu');
    cy.get(this.selectors.menuElectro).click({ force: true });
    cy.get(this.selectors.menuTvs).click({ force: true });
  }

  sortByPriceDesc() {
    cy.log('Step: Sort TVs by price descending');
    cy.get(this.selectors.sortDropdown).click({ force: true });
    cy.get(this.selectors.sortPriceDesc).click({ force: true });
  }

  filterByRating() {
    cy.log('Step: Filter TVs with rating >= 3');
    cy.get(this.selectors.rating3Stars).click();
  }

  addTvToCart() {
    cy.log('Step: Add selected TV to cart');
    cy.get(this.selectors.addTvButton).click();
  }

  closeAddedModal() {
    cy.log('Step: Close product added modal');
    cy.get(this.selectors.closeAddedModal).click({ force: true });
  }

  openAccessoryCategory() {
    cy.log('Step: Open accessories category');
    cy.get(this.selectors.accessoriesCategory).click({ force: true });
  }

  filterAccessoriesByBrand() {
    cy.log('Step: Filter accessories by brand');
    cy.get(this.selectors.brandFilterMore).click();
    cy.get(this.selectors.brandInput).click();
    cy.get(this.selectors.brandInput).type(this.data.brandName);
    cy.get(this.selectors.brandSonyOption).click();
    cy.get(this.selectors.applyBrandFilter).click();
  }

  addAccessoryToCart() {
    cy.log('Step: Add selected accessory to cart');
    cy.get(this.selectors.addAccessoryButton).click();
  }

  openCart() {
    cy.log('Step: Open cart');
    cy.get(this.selectors.openCart).click();
  }

  assertCartSummaryVisible() {
    cy.log('Assert: Cart total price is visible');
    cy.get(this.selectors.totalPrice).should('be.visible');
  }

  assertProductTitleContainsBrand(titleSelector, label) {
    const brandRegex = new RegExp(this.data.brandName, 'i');
    cy.log(`Assert: ${label} title contains brand "${this.data.brandName}"`);
    cy.get(titleSelector)
      .should('be.visible')
      .invoke('text')
      .then((text) => {
        expect(text, `${label} title text`).to.match(brandRegex);
      });
  }

  readItemPrice(priceSelector, label) {
    cy.log(`Assert: ${label} price is visible and > 0`);
    return cy
      .get(priceSelector)
      .should('be.visible')
      .invoke('text')
      .then((text) => {
        const price = this.parsePrice(text);
        expect(price, `${label} price`).to.be.greaterThan(0);
        return price;
      });
  }

  assertTotalEqualsSumOf(itemPrice1, itemPrice2) {
    cy.log('Assert: Cart total equals the sum of both item prices');
    const expectedTotal = itemPrice1 + itemPrice2;
    cy.get(this.selectors.totalPrice)
      .invoke('text')
      .then((totalText) => {
        const total = this.parsePrice(totalText);
        expect(total, 'cart total').to.equal(expectedTotal);
      });
  }
}

module.exports = EmagShoppingPage;
