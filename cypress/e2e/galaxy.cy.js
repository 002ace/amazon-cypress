describe('Amazon Galaxy Test', () => {
  it('Search Galaxy, add to cart, print price', () => {
    cy.visit('/');

    cy.get('#twotabsearchtextbox').type('Samsung Galaxy{enter}');

    // Wait for results to load properly
    cy.get('.s-main-slot', { timeout: 20000 }).should('be.visible');

    // Get ALL valid products and pick the first visible one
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

    // Extract price (robust way)
    cy.get('body').then(($body) => {
      if ($body.find('#priceblock_ourprice').length) {
        cy.get('#priceblock_ourprice').invoke('text').then(console.log);
      } else {
        cy.get('.a-price .a-offscreen').first().invoke('text').then(console.log);
      }
    });

    // Add to cart if available
    cy.get('body').then(($body) => {
      if ($body.find('#add-to-cart-button').length) {
        cy.get('#add-to-cart-button').click();
      }
    });
  });
});