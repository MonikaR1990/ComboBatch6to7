import {test} from '@playwright/test'

test('Actions', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    //1. Fill
    await page.locator("#name").fill("Monika");
    //await page.fill("#name", "Monika");
    await page.getByPlaceholder("Enter EMail").fill("R");

    //2. type
    await page.getByPlaceholder("Enter Phone").type("9600577678");

    //3. click
    await page.locator('.start').first().click();
    //await page.click('.start').first();

    //4. check and uncheck
    await page.locator('#sunday').check();
    //await page.check('#sunday');

    await page.locator('#sunday').uncheck();

    //5. Select
    await page.locator('#country').selectOption('france') //option value

    await page.locator('#country').selectOption({label:'Canada'}) //based on visible text

    //await page.selectOption('#country', {label:'Canada'});

    await page.locator('#country').selectOption({index: 3}) //based on index

    //await page.selectOption('#country', {index: 4});

    await page.locator('#colors').selectOption(['red', 'yellow']);

    //6. hover

    await page.locator('[name="stop"]').hover();

    //await page.hover('[name="stop"]');

    //7. Double Click

    await page.getByText('Copy Text').dblclick();

    //8. Drag and Drop
    
    await page.dragAndDrop('#draggable', '#droppable');

    //9. Upload Files
    await page.setInputFiles('#singleFileInput', 'E:\Data.txt');

    await page.setInputFiles('multipleFilesInput', ['E:\Data.txt', 'E:\Data.txt', 'E:\Data.txt']);

    //10. Focus
    await page.locator('#name').focus();

    //11. scroll to particular element
    await page.locator('#slider-range').scrollIntoViewIfNeeded();
    await page.waitForTimeout(3000);

    //13. Keyboard Keys Press
    await page.locator('#Wikipedia1_wikipedia-search-input').fill("Selenium")
    await page.locator('#Wikipedia1_wikipedia-search-input').press('Enter')
    await page.waitForTimeout(3000);

    //14. Right Click
    await page.goto("https://demo.guru99.com/test/simple_context_menu.html");
    await page.getByText('right click me').click({button: 'right'});
    await page.waitForTimeout(3000);



})