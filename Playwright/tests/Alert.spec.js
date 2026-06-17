import {test, expect} from '@playwright/test'

test('Alert Accept', async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    page.on('dialog', async dialog =>{
        await page.waitForTimeout(2000);    
        console.log(dialog.message());
        await dialog.accept();
    })
    await page.getByText('Click for JS Alert').click();
})

    
    
test('Alert Dismiss', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    
    page.on('dialog', async dialog =>{
        await page.waitForTimeout(2000);
        console.log(dialog.message());
        await dialog.dismiss();
        
    })
    
    await page.getByText("Click for JS Confirm").click();

})

test('Prompt type', async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    page.on('dialog', async dialog =>{
        console.log(dialog.message());
        await page.waitForTimeout(3000);
        await dialog.accept("Hello");
    })

    await page.locator('text=Click for JS Prompt').click();
})