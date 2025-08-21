describe('UI Elements Interaction', () => {
      it('Login', () => {
    cy.visit('https://practice.expandtesting.com/login')
   cy.get('input[name="username"]').type('practice');
   cy.get('input[name="password"]').type('SuperSecretPassword!');
      cy.get('button[type="submit"]').click();
      });
  it('Radio Buttons', () => {
    cy.visit('https://practice.expandtesting.com/radio-buttons');
    cy.contains('Black').prev().check().should('be.checked');
  });

  it('Checkboxes', () => {
    cy.visit('https://practice.expandtesting.com/checkboxes');
    cy.get('.form-check-label').eq(0).prev().check().should('be.checked');
    cy.get('.form-check-label').eq(1).prev().uncheck().should('not.be.checked')
  });
  it('Dropdown', () => {
    cy.visit('https://practice.expandtesting.com/dropdown');
    cy.get('#dropdown').select('Option 1');
  });
});