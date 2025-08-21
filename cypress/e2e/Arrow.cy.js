describe('Multiply Three Numbers', () => {
  it('Result', () => {
    const multiplyThreeNumbers = (a, b, c) => a * b * c;
    const result = multiplyThreeNumbers(4, 1, 4);
        cy.log(`Multiplication Result: ${result}`); 
         });
  });

