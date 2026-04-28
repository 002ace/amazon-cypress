describe('Amazon iPhone Test', () => {
  it('Search iPhone, add to cart, print price', () => {
    cy.visit('/');

    cy.get('#twotabsearchtextbox').type('iPhone{enter}');

    // Wait for results
    cy.get('.s-main-slot', { timeout: 20000 }).should('be.visible');

    // Pick FIRST visible valid product
    cy.get('.s-result-item[data-component-type="s-search-result"]')
      .should('have.length.greaterThan', 2)
      .then(($items) => {
        const visibleItem = [...$items].find(el => el.offsetParent !== null);

        cy.wrap(visibleItem)
          .find('h2 a')
          .should('be.visible')
          .invoke('removeAttr', 'target')
          .click();
      });

    // Wait for product page
    cy.get('#productTitle', { timeout: 15000 }).should('be.visible');

    // Extract price safely
    cy.get('body').then(($body) => {
      if ($body.find('#priceblock_ourprice').length) {
        cy.get('#priceblock_ourprice')
          .invoke('text')
          .then((price) => {
            cy.log('iPhone Price: ' + price);
            console.log('iPhone Price:', price);
          });
      } else {
        cy.get('.a-price .a-offscreen')
          .first()
          .invoke('text')
          .then((price) => {
            cy.log('iPhone Price: ' + price);
            console.log('iPhone Price:', price);
          });
      }
    });

    // Add to cart safely
    cy.get('body').then(($body) => {
      if ($body.find('#add-to-cart-button').length) {
        cy.get('#add-to-cart-button').click();
      }
    });
  });
});