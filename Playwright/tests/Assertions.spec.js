import {test, expect} from '@playwright/test'

// test('toHaveTitle', async({page})=>{
//     await page.goto("https://parabank.parasoft.com/parabank/index.htm")

//     await page.locator('[name="username"]').fill("john");
//     await page.locator('[name="password"]').fill("demo");
//     await page.locator('[value="Log In"]').click();

//     await expect(page).toHaveTitle('ParaBank | Accounts Overview');
// })

// test('toHaveURL', async({page})=>{
//     await page.goto("https://parabank.parasoft.com/parabank/index.htm")

//     await page.locator('[name="username"]').fill("john");
//     await page.locator('[name="password"]').fill("demo");
//     await page.locator('[value="Log In"]').click();

//     await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/overview.htm');

// })

// test('toHaveText', async({page})=>{
   
//     await page.goto("https://parabank.parasoft.com/parabank/index.htm");
    
//     await page.locator('[name="username"]').fill("john");
//     await page.locator('[name="password"]').fill("demo");
//     await page.locator('[value="Log In"]').click();

//     const heading = page.locator('div#showOverview h1')
//     await expect(heading).toHaveText('Accounts Overview')

// })
// test('toContainText', async({page})=>{
   
//     await page.goto("https://parabank.parasoft.com/parabank/index.htm");
    
//     await page.locator('[name="username"]').fill("john");
//     await page.locator('[name="password"]').fill("demo");
//     await page.locator('[value="Log In"]').click();

//     const heading = page.locator('div#showOverview h1')
//     await expect(heading).toContainText('Accounts')

// })
// test('toBeVisible', async({page})=>{
//     await page.goto("https://vinothqaacademy.com/demo-site-create-account/")

//     const heading = page.locator('h2');
//     await expect(heading).toBeVisible();
// })

// test('toHaveValue', async({page})=>{
//     await page.goto("https://vinothqaacademy.com/demo-site-create-account/")

//     const fName = page.locator("#firstName")
//     await fName.fill("1234");
//     await expect(fName).toHaveValue("/[0-9]/");
   
// })

// test('toBeEnabled', async({page})=>{
//     await page.goto("https://vinothqaacademy.com/demo-site-create-account/")

//     const registerBtn = page.locator('#registerBtn')
//     await expect(registerBtn).toBeEnabled();
// })

 test('toBeDisabled', async({page})=>{
     await page.goto("https://vinothqaacademy.com/demo-site-create-account/")
    
     const registerBtn = page.locator('#registerBtn')
        await expect(registerBtn).toBeDisabled();
 })

test('toContain', async({page})=>{
    await page.goto("https://vinothqaacademy.com/demo-site-create-account/")

   const fields = await page.locator('label').allTextContents();
   console.log(fields);

   expect(fields).toContain('City:');

})

test('toHaveCount', async({page})=>{
    await page.goto("https://vinothqaacademy.com/demo-site-create-account/")

   const fields = page.locator('label');
   console.log(fields);

   await expect(fields).toHaveCount(8)

})

test('toEqual', async({page})=>{
    await page.goto("https://vinothqaacademy.com/demo-site-create-account/")

    const registerBtn =  await page.locator('#registerBtn').textContent()
    console.log(registerBtn);

    expect(registerBtn).toEqual('REGISTER');
})

test('toBeTruthy', async({page})=>{
    const isPresent = true

    expect(isPresent).toBeTruthy();

})

test('toBeFalsy', async({page})=>{
    const isPresent = false

    expect(isPresent).toBeFalsy();
})



