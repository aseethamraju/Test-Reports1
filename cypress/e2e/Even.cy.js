describe(' Even numbers printing from 1 to 10', () => {
  it('Even numbers Logging', () => {
    for (let i = 1; i <= 10; i++) {
      if (i % 2 === 0) {
        cy.log(`Even number: ${i}`);
        console.log(`Even number: ${i}`); 
      }
    }
  })
})
