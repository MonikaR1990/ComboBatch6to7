//Hooks is special method used to run befor and after your test 
import {test, expect} from '@playwright/test'

//beforeAll ==> Runs once before all tests ==> Global setup
//afterAll ==> Runs once after all tests
//beforeEach ==> Runs before every test
//afterEach ==> Runs after every test

test.beforeAll(async()=>{
    console.log("Running once Before All Test")
})
test.beforeEach(async({page})=>{
    console.log("Opening Website");
    await page.goto("https://www.google.com/")
})
test('TestCase 1', async({page})=>{
    await expect(page).toHaveTitle("Google");
})

test('TestCase 2', async({page})=>{
    await expect(page).toHaveURL("https://www.google.com/")
})

test('TestCase 3', async({page})=>{
    const googleSearch = page.locator('[name="q"]');
    await expect(googleSearch).toBeVisible();
})

test('TestCase 4', async({page})=>{
    const googelBtn = page.locator('[value="Google Search"]').last();
    await expect(googelBtn).toBeEnabled();
})

test('TestCase 5', async({page})=>{
    const googelBtnText = page.locator('[value="Google Search"]').last();
    await expect(googelBtnText).toHaveText("Google Search")
})

test.afterEach(async({page})=>{
    console.log("Test Completed")
})

test.afterAll(async()=>{
    console.log("Running once afrerAll All Test")
})