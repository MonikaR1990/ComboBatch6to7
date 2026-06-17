import {test, expect} from '@playwright/test'

test('Window Handling', async({page})=>{
    await page.goto("https://letcode.in/window"); //page ==> parent page
    

    const [newPage] = await Promise.all([
       page.waitForEvent('popup'),
       await page.locator('#home').click()
       
    ])                                            //newPage ==> Child

    await newPage.waitForTimeout(3000);
    await newPage.locator('[href="/button"]').click();
    await newPage.waitForTimeout(3000);   


})

test('Window Handle 2', async({page})=>{
    await page.goto("https://letcode.in/window"); 

   const newPage = await Promise.all([
        page.waitForEvent('popup'),
        await page.locator('#multi').click()
    ])

    
    await newPage.locator('#accept').click();
    await newPage.waitForTimeout(3000);

})