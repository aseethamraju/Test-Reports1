Cypress.Commands.add('login', (username, password) => {
 
    cy.get('#username').type(username)
    cy.get('#password').type(password)
     cy.get('#login > .btn') .click()   //used another commad
     cy.get('b').should('have.text','You logged into a secure area!')  
 })
 
Cypress.Commands.add('fillInput',{prevSubject:'element'} ,(locator, value) => {
 cy.wrap(locator).type(value);
 cy.get("button[type='submit']").should("be.visible").click();
});
 