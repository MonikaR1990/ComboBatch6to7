import {test, expect} from '@playwright/test'

test('Soft Assert Example', async({page})=>{
    await page.goto("https://vinothqaacademy.com/demo-site/")

    const result = []

    try
    {
    await expect(page.locator('h3').first()).toHaveText('Registration Form')
    }
    catch(error)
    {
       result.push('Heading Failed')
    }

    try
    {
    await expect(page.locator('.copyright_text')).toContainText('V-Tech')
    }
    catch(error)
    {
        result.push(error)
    }

    try
    {
    await expect(page.getByAltText("Vinoth Tech Solutions")).toContainText("Vinoth");
    }
    catch(error)
    {
        result.push('Image Error')
    }

    console.log("Test Completed");
    console.log(result);
})