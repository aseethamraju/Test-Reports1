export class LoginPage {
  visit() {
    cy.visit('/login'); // Update path as needed
  }

  getUsernameField() {
    return cy.get('#username');
  }

  getPasswordField() {
    return cy.get('#password');
  }

  getLoginButton() {
    return cy.get('button[type="submit"]');
  }

  enterUsername(username) {
    this.getUsernameField().type(username);
  }

  enterPassword(password) {
    this.getPasswordField().type(password);
  }

  clickLogin() {
    this.getLoginButton().click();
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }
}
