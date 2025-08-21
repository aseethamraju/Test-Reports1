beforeEach(function () {
  cy.get('@authToken').then((token) => {
    cy.request({
      method: 'GET',
      url: '/users/profile',
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then((response) => {
      expect(response.status).to.eq(200)
    })
  })
})
