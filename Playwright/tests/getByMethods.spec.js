import {test} from '@playwright/test'

test('getBy Methods', async({page})=>{
    await page.goto("https://www.amazon.in/")

    //getByText
    await page.getByText('MX Player').first().click();
    //await page.locator('text=Bestsellers').click();
    //await page.locator("//a[text()='Bestsellers']").click();
    await page.getByText("Bestsellers").click();

    await page.getByRole('searchbox', {name: 'Search Amazon.in'}).click();

    await page.getByRole('button', {name: 'Go'}).click();

    await page.getByRole('link', {name: 'Create new account'}).click();

    await page.getByRole('img', {name: 'Meta logo'}).click();

    await page.getByRole('heading', {name: 'Continue Monika Rajendran'});

    await page.getByPlaceholder('Search Amazon.in').fill("Mobile");

    await page.getByPlaceholder('Username').fill("");

    await page.getByLabel('First Name  ').fill()

    await page.getByLabel('Last Name  ').fill();

    await page.getByLabel('Patient Name').fill('');

    await page.getByTitle('ParaBank').fill();

    await page.getByTestId('ptn-login-email-input').fill();

    await page.locator('//input[@data-testid="ptn-login-email-input"]')

     await page.locator('[data-testid="ptn-login-email-input"]')

    await page.getByAltText('ParaBank')


})