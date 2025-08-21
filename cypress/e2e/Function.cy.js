function logWelcome() {
  cy.log('"Welcome to Cypress Training!"');
}

// Usage in a test
describe('Welcome Logger', () => {
  it('logs a welcome message', () => {
    logWelcome();
  });
});