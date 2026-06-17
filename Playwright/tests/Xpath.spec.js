import {test} from '@playwright/test'

test('Xpath Elements', async({page})=>{
    await page.goto("https://demo.automationtesting.in/Register.html")

    //Attribute
    await page.locator("//input[@placeholder='First Name']").fill("Moni")

    await page.locator("//input[@ng-model='LastName']").fill("R");

    await page.locator("//input[@id='name']").fill("R");

    //Tag Name

    await page.locator("//button").fill();

    await page.locator("//input").first();
    await page.locator("//input").last();
    await page.locator("//input").nth(3);

    //Attribute Contains

    await page.locator("//input[contains(@ng-model,'Last')]").fill(); 

    await page.locator('[ng-model*="Last"]');

    //Strats-with

    await page.locator("//input[starts-with(@ng-model,'Last')]").fill()

    await page.locator("//input[starts-with(@id,'first')]").click();

    //ends-with no in Xpath

    //text (Exact Match)
    await page.locator("//button[text()='Refresh']").click()

    //text contains

    await page.locator("//button[contains(text(),'Submit')]").click();

    await page.locator("//h1[starts-with(text(),'Automation')]").click();

    //child to parent

    await page.locator("//option[text()='Baby']//parent::select").click();

    //parent to child

    await page.locator("//select[@title='Search in']//child::option[text()='Baby']")

    //grant-child to ancestor

    await page.locator("//td[text()='Garry White']//ancestor::table").click()

    //ancestor to grantchild

    await page.locator("//table//descendant::td[text()='Garry White']")

    //following

    await page.locator("//select[@id='searchDropdownBox']//following::option")

    //following siblings

    await page.locator("//select[@id='searchDropdownBox']//following-sibling::option")

    //preceeding

    await page.locator("//option[text()='Baby']//preceding::option")














})