class Loginpage{

    usernameLocator ="input#username";
    passwordLocator ="input#password";
    loginButton = "button[type='submit']";
    loginUrl(){
        cy.visit('/login')
        
    }
 loginAction(username, password)    
  {
    cy.get(this.usernameLocator).type(username)
    cy.get(this.passwordLocator).type(password)
     cy.get('#login > .btn') .click()   
       }
}

export default new Loginpage();
