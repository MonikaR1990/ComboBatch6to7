import {test} from '@playwright/test'

test('SampleTestData', async({page})=>{

    for(let i = 0; i<=10; i++)
    {
        const email = `user${Date.now()}@gmail.com`
        const password = `user${Math.random()*1000}`

        await page.goto("https://automationexercise.com/login")

        await page.getByPlaceholder("Email Address").first().fill(email)
        await page.getByPlaceholder("Password").fill(password)

        await page.locator('[data-qa="login-button"]').click();

        console.log(email)
        console.log(password)
    }

    




})