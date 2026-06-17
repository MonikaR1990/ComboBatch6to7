export class HomePage
{
   constructor(page)
   {
        this.page = page;
        this.signInBtn = page.locator('[href="/login"]')
   }
   async navigatePage()
   {
        await this.page.goto("https://automationexercise.com/")
   }
   async clickSignIn()
   {
        await this.signInBtn.click();
   }



}