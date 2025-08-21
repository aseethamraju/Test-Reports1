describe('Register a New User via API', () => {
  it('should register a new user successfully', () => {
    // Define the request payload
    const userData = {
      name: 'Mark',
      email: `Marker@test.com`, 
      password: 'Password123!'
    }

    // Send the POST request
    cy.request({
      method: 'POST',
      url: 'https://practice.expandtesting.com/notes/api/Users/register', 
      body: userData,
    }).then((response) => {
      // Assert status code
      expect(response.status).to.eq(201)
   expect(response.body).to.have.property('message')
      expect(response.body.message).to.include('success') 
    })
  })
})