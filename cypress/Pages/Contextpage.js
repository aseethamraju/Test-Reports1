class Contextpage{

   contextMenu="#hot-spot";
   

    ContextpageUrl(){
        cy.visit('/')   }

     rightClickBox()  { 
        cy.get(this.contextMenu).rightclick();
          }

     handleAlert(alerttext) { 
        cy.on('window:alert', (text) => {
  expect(text).to.eq(alerttext);
});
        }
    
    }
export default new Contextpage();