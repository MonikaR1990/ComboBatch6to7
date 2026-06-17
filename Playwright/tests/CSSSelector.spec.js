import { test } from '@playwright/test'

test('Google Launch', async({page})=>{
        
    // await page.goto("https://www.saucedemo.com/")
    // await page.locator('#user-name').fill("standard_user")
    // await page.locator('#password').fill("secret_sauce")
    // await page.locator('#login-button').click();
    // await page.locator('.input_error.form_input').fill("dfdf");
    // await page.locator('[name="password"]').fill("fdf");
    // await page.locator('[placeholder="Password"]').fill("fgfg")

    await page.goto("https://www.google.com/")
    await page.locator('[name="q"]').fill("Playwright");
    await page.locator('[name="btnK"]').click();
    
    //CSS Selector
    //1. Id - #

    await page.goto("https://the-internet.herokuapp.com/login")
    await page.locator('#username').fill("tomsmith");
    await page.locator('#password').fill("SuperSecretPassword")

    //2. class - .
    await page.locator('.radius').click();

    //3. other attributes (Exact Attributes)
    await page.locator('[href="/logout"]').click();

    //4. tagName
    await page.locator('button')

    await page.goto("https://testautomationpractice.blogspot.com/");

    //Attribut Contains - *
    await page.locator([placeholder*="Phone"]).fill("Hello");

    await page.locator([name*="SelectedDate"])

    await page.locator('[href*="blogspot.com"]')

    //Starts with - ^

    await page.locator('[id^="confirmB"]')
    await page.locator('button[id^="confirmB"]')

    //Ends With - $

    await page.locator('[value$="!"]')

     await page.locator('input[value$="!"]').fill()

     //Coimbaining attributes

     await page.locator('.form-control#name').fill()
     await page.locator('[placeholder="Enter Phone"][type="text"]').fill()

     // parent --> child

     await page.locator('p input').click()

     await page.locator('li a[href*="playwrightpractice"]')

     // siblings +
     await page.locator('input+label')

     await page.locator('.start').click();

     //text (Visible Text) (Exact Match Text)

     await page.locator('text=START').click(); 

     await page.locator('a:has-text("Udemy Course")'); //Best


     //text Conatains

     await page.locator('text=/Dynamic/').click();

     await page.locator('text=/Udemy/')













})



//id ==> #
//class ==> .
//[name="password"] for other attributes




