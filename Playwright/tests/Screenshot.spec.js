import {test} from '@playwright/test'

test('Take Full Page Screenshot', async({page})=>{
    await page.goto("https://letcode.in/");
    await page.screenshot({path:`screenshot/first.png`, 
                           fullPage: true})
})

test('Particular Element', async({page})=>{
    await page.goto("https://letcode.in/");
    const quizButton = page.locator('[href="/pw-quiz"]').last();
    await quizButton.screenshot({path:`screenshot/quizbtn.png`})
})

test('screenshot with timestamp', async({page})=>{
    await page.goto("https://letcode.in/");

    const timeStamp = Date.now();

    console.log(timeStamp);

    await page.screenshot({path:`screenshots/${timeStamp}.png`, fullPage: true})
})