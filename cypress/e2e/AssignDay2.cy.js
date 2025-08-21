describe('JS Basics', () => {
  it.only('Variable Declaration', () => {
    
    let name = "Arun";
    cy.log(name);
    name = "Kumar Seethamraju"; // re declaration of let variable
    cy.log(name);

    // const declaration
    const initial ="Arun";
    cy.log(initial);
   // initial = "initial got changed"; // Displays error "Type error: Assignment to constant variable."
  })

  it.only('Data types: Array of number type',()=>{
    const n1 =[1,2,3,4,5];
    let sum=0;
    for(let i=0;i<n1.length;i++)
    {sum+=n1[i];}
    cy.log(sum);  
  })
  it.only('Conditional statement: loops',()=>{
    for(let i=1;i<=10;i++)
    {
            i % 2 === 0 ? cy.log(`Even Numbers: ${i}`) : null;
    }
  })
it.only('Conditional statement: loops',()=>{
    for(let i=1;i<=10;i++)
    {
            i % 2 !== 0 ? cy.log(`Odd Numbers: ${i}`) : null;
    }
  })
})