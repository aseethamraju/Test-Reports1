import Loginpage from "../Pages/LoginPage";
describe('Page Object Model', ()=>{
    it("Login Page valid Credentials",()=>{
        Loginpage.loginUrl();
        //Checking for Valid Credentials
        Loginpage.loginAction("practice", "SuperSecretPassword!")
        })

    it("Login Page Invalid Credentials",()=>{
        Loginpage.loginUrl();
        //Checking for InValid Credentials
        Loginpage.loginAction("practiceinvalid", "SuperSecretPassword")

    })


})