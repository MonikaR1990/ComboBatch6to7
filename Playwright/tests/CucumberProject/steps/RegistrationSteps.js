import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { RegistrationPage } from "../pages/RegistrationPage.js";

console.log("RegistrationSteps Loaded");

console.log("LoginSteps Loaded");

let register;

Given('user navigate to the registration page', async function () {
    register = new RegistrationPage(this.page);
    await register.navigate();
});

When('user selects gender', async function () {
    await register.selectGender();
});

When('user enters the registration details', async function () {
    await register.enterDetails();
});

When('user clicks Register', async function () {
    await register.clickRegister();
});

Then('user sholud register successfully', async function () {
    const message = await register.getSuccessMsg();
    expect(message).toContain('Your registration completed');
});
Then('user should see email already exists error message', async function()
{
    const errorMsg = await register.getErrorMsg()
    expect(errorMsg).toContain('The specified email already exists')
})

