describe('Goodle check',() =>
{
it('Goodgle main',() =>
{
    cy.visit('https://example.cypress.io/')
    cy.contains('focus').click()
    cy.url().should('include','commands/actions')
    cy.get('.action-email').type('test2gmail.com')
    cy.url().should('include','')
    cy.get('.action,email').type('')



    cy.url().should('include','')



})

})







