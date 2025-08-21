
describe('day 7', ()=>
{
it('Concept of fixture',()=>
{
cy.fixture('login').then((user)=>{
  cy.visit('https://practice.expandtesting.com/login')
  cy.get('input[name="username"]').type(user.username);
   cy.get('input[name="password"]').type(user.password);
  cy.log(user.username)
  cy.log(user.password)
  cy.get('button[type="submit"]').click();
})
})
})