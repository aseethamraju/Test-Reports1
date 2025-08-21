describe('Form Validation Test', () => {
  beforeEach(() => {
    cy.fixture('formData').as('formData');
  });

  it('fills out and submits the form using fixture data', function () {
    cy.visit('https://practice.expandtesting.com/login/form-validation');

    cy.get('input[name="username"]').type(this.formData.username);
    cy.get('input[name="password"]').type(this.formData.password);
        // Submit the form
    cy.get('button[type="submit"]').click();
  });
});