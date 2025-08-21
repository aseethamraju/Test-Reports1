describe('Scrollbars Page Test', () => {
  it('Scrolls to the hidden button and clicks it', () => {
    cy.visit('https://practice.expandtesting.com/scrollbars');

    // Adjust selector based on actual button attributes or text
    cy.contains('Submit')
      .scrollIntoView()   // Scroll until the element is visible
      .should('be.visible')
      .click();
  });
});