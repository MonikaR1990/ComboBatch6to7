import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";

console.log("LoginSteps Loaded");

let login;

Given('user navigate to the login page', async function(){
    login = new LoginPage(this.page)
    await login.navigate();
})
Given('user enters username and password', async function(){
    await login.enterLoginDetails('srees123@gmail.com', 'srees@123')
})
Given('user enters invalid username and password', async function(){
    await login.enterLoginDetails('invalid@gmail.com', 'invalid@123')
})
Given('user enters username {string} and password {string}', async function(username, password){
    this.username = username
    this.password = password

    await login.enterLoginDetails(username, password)
})
When('user clicks the Login button', async function() {
    await login.clickLogin();
})
Then('user should be navigate to the user home page', async function(){
    const actualProfile = await login.verifyLogin()
    expect(actualProfile).toContain('srees123@gmail.com')
})
Then('user should see error message', async function(){
    const isErrorMsgVisible = await login.isErrorMsgAvailable()
    expect(isErrorMsgVisible).toBeTruthy()
})
Then('user should see {string}', async function(result){
    if(result === 'success')
    {
        const actualResult = await login.verifyLogin()
        expect(actualResult).toContain(this.username)
    }
    else
    {
        const actualResult = await login.isErrorMsgAvailable();
        expect(actualResult).toBeTruthy()
    }
})

