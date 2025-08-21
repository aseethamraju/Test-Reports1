describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://practice.expandtesting.com/login')
   cy.get('input[name="username"]').type('practice');
   cy.get('input[name="password"]').type('SuperSecretPassword!');
      cy.get('button[type="submit"]').click();
  //cy.contains('i',' Logout').click()
     })
})
