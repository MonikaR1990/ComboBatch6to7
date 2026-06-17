import {test} from '@playwright/test'

test('FrameTest', async({page})=>{
    
    await page.goto("https://letcode.in/frame/")
    //await page.locator('[name="fname"]').fill("Monika");

    const frame1 = page.frameLocator('#firstFr');

    await frame1.locator('[name="fname"]').fill("Monika");
    await frame1.locator('[name="lname"]').fill("R");

    const frame2 = frame1.frameLocator('[src="innerframe"]');

    //await frame2.locator('[name="email"]').scrollIntoViewIfNeeded();

    await frame2.locator('[placeholder="Enter email"]').fill("monika@gmail.com");

    await frame1.locator('[name="fname"]').clear();
    await frame1.locator('[name="lname"]').clear();

    await page.getByText("Courses").click();

    await page.waitForTimeout(3000);




})