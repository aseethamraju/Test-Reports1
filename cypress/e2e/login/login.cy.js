import LoginPage from '../pages/LoginPage';

describe('Login Test Suite', () => {
  it('Should login with valid credentials', () => {
    LoginPage.visit();
    LoginPage.login('validUser', 'validPassword');
    cy.url().should('include', '/dashboard'); // Adjust as needed
  });

  it('Should show error with invalid credentials', () => {
    LoginPage.visit();
    LoginPage.login('invalidUser', 'wrongPassword');
    LoginPage.assertErrorMessage('Invalid username or password');
  });
});