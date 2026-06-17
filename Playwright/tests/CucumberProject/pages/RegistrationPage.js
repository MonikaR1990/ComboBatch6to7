export class RegistrationPage
{
    constructor(page)
    {
        this.page = page;
        this.genderMale = page.locator('#gender-male'); 
        this.firstName = page.locator('#FirstName');
        this.lastName = page.locator('#LastName');
        this.email = page.locator('#Email');
        this.password = page.locator('#Password');
        this.confirmPassword = page.locator('#ConfirmPassword');
        this.registraionBtn = page.locator('#register-button');
        this.successMsg = page.locator('.result');
        this.errorMsg = page.locator('.message-error .validation-summary-errors ul li');
    }
    async navigate()
    {
        await this.page.goto("https://demowebshop.tricentis.com/register")
    }
    async selectGender()
    {
        await this.genderMale.click()
    }
    async enterDetails()
    {
        await this.firstName.fill("Mani")
        await this.lastName.fill("Rani")
        await this.email.fill("manirani@gmail.com")
        await this.password.fill("manirani@123");
        await this.confirmPassword.fill("manirani@123")
    }
    async clickRegister()
    {
        await this.registraionBtn.click();
    }
    async getSuccessMsg()
    {
        return await this.successMsg.textContent()
    }
    async getErrorMsg()
    {
        return await this.errorMsg.textContent()
    }
    async isErrorMsgAvailable()
    {
        return await this.errorMsg.isVisible()  
    }
}