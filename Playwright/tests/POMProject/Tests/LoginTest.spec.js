import {expect, test} from '@playwright/test'
import { HomePage } from '../Pages/HomePage'
import { LoginPage } from '../Pages/LoginPage'
import { log } from 'node:console';

let home;
let login;

test.beforeEach(async({page})=>{
    home = new HomePage(page);
    login = new LoginPage(page);

    await home.navigatePage();
    await home.clickSignIn();

})

test('Case1: Valid Login Test', async({page})=>{
    await login.loginAs("testingway@gmail.com", "testingway");
    await expect(login.loggedInUser).toBeVisible(); //UI Testing //Negative Case
})
test('Case2: Invalid Login Test', async({page})=>{
    await login.loginAs("wronguser@gmail.com", "wronguser");
    await expect(login.errorMsg).toBeVisible(); //UI Testing  //Negative Case
})
test('Case3: Empty Login', async({page})=>{
    await login.loginAs("", "");
    await expect(page).toHaveURL("https://automationexercise.com/login");
})





