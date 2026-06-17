import {test} from '@playwright/test'

// test('Wait Concept', async({page})=>{
//     await page.goto("https://www.amazon.in/")
//     await page.locator("#twotabsearchtextbox").fill("Laptop"); //30 secs auto wait

//     await page.waitForTimeout(3000); //Debugging, demo purpose


//     await page.locator('#nav-search-submit-button').click();

//     await page.waitForTimeout(3000);
//     //waitForSelector()
//     //waitForLoadState()
//     //waitForURL()
//     //waitForRequest()
//     //waitForResponse()
//     //waitForTimeOut()



// })

test('waitForSelector', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/dynamic_loading/1")

    await page.locator('#start').click();

   await page.waitForSelector('#finish');

    const msg = await page.locator('#finish').textContent();
    console.log(msg);
})

test('waitForLoadState', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/dynamic_loading/1")

    await page.locator('#start').click();

    await page.waitForLoadState('load');

    //await page.waitForLoadState('domcontentloaded');

    //await page.waitForLoadState('networkidle')

    const msg = await page.locator('#finish').textContent();
    console.log(msg);



   

    //load state
    //1. load (HTML loaded, CSS Loaded, Image Loaded, Script)
    //2. documentloaded (Wait until HTML)
    //3. networkidle (wait until network become idle for 500ms)
})

test('waitForURL', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/login")

    await page.locator('#username').fill("tomsmith");
    await page.locator('#password').fill("SuperSecretPassword!");
    
    await Promise.all([
        page.waitForURL('**/secure'),
        page.locator('button').click() 
    ])

    //await page.locator('button').click();

    //await page.waitForURL('https://the-internet.herokuapp.com/secure')
    //await page.waitForURL('**/secure');

    console.log("Login Sucessfully")
})