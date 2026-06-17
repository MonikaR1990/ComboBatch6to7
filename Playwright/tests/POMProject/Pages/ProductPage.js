export class ProductPage
{
    constructor(page)
    {
        this.page = page;
        this.productHeader = page.locator("//h2[text()='All Products']")
        this.productCard = page.locator('.product-image-wrapper')
        this.addToCart = page.locator("//a[contains(text(),'Add to cart')]")
        this.continueShopping = this.page.locator('button:has-text("Continue Shopping")');
        this.cartLink = page.locator('[href="/view_cart"]').first();
    }
    async navigateProductPage()
    {
        await this.page.goto("https://automationexercise.com/products")
    }
    async isAllProductLoaded()
    {
        return await this.productHeader.isVisible();
    }
    async addProductToCard(index)
    {
        const product = this.productCard.nth(index)
        await product.hover();
        await product.locator('.product-overlay .add-to-cart').click();
    }
    async clickContinueShopping()
    {
        await this.continueShopping.click();
    }
    async clickCartLink()
    {
        await this.cartLink.click();
    }


}