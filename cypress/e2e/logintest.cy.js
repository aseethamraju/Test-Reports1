import LoginPage from '../Pages/LoginPage';

describe('Login Page Tests', () => {
  it('Should login with valid credentials', () => {
    LoginPage.visit();
    LoginPage.login('validUser', 'validPassword');
  });

  it('Should fail to login with invalid credentials', () => {
    LoginPage.visit();
    LoginPage.login('invalidUser', 'wrongPassword');

    // Adjust assertion for your error message element
    cy.get('.error').should('contain', 'Your password is invalid!');
  });
});