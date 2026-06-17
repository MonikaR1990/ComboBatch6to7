import {test} from '@playwright/test'

test('Download File', async({page})=>{
    await page.goto("https://letcode.in/file");

    //Start waiting for the download
    const downloadPromise = page.waitForEvent('download')

    //Click the download button
    await page.locator('[download="sample.xlsx"]').click();

    //Capture the download
    const downloadFile = await downloadPromise;

    //Save the file
    await downloadFile.saveAs(`downolads/` + downloadFile.suggestedFilename());

})
