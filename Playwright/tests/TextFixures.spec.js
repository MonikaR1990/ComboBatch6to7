//Text Fixtures - Fixture is setup environment 

import {test, expect, chromium} from '@playwright/test'

//browser Entire Browser application instance
test('Browser Fixtures', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.google.com/");
})

test('Context', async({context})=>{
    const page = await context.newPage();
    await page.goto("https://www.google.com/");
})

test('Fixtures', async({page})=>{
    await page.goto("https://facebook.com");
    await expect(page).toHaveTitle("Google");
})

test('Multiple Browser', async({browser})=>{
    const page1 = await browser.newPage();
    const page2 = await browser.newPage();

    await page1.goto("https://www.google.com/");
    await page1.waitForTimeout(3000);
    await page2.goto("https://facebook.com")
    await page1.waitForTimeout(3000);
})
test('Context Fixture', async({context})=>{
    const page = await context.newPage();
    await page.goto("https://facebook.com")
})

async function demo()
{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page= await context.newPage();
    await page.goto("https://facebook.com")
}

test('Fixtures1', async({page})=>{
    await page.goto("https://facebook.com");
    await expect(page).toHaveTitle("Google");
})


