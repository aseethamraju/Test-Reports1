import Securepage from "../Pages/SecurePage";
describe('Page Object Model', () => {
    it("Secure Page Login and Logout", () => {
        Securepage.secureUrl();
        Securepage.loginAction("practice", "SuperSecretPassword!");
        Securepage.logoutClick();

     }) ;  
        
    });

