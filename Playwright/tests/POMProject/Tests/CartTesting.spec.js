import {test, expect} from '@playwright/test'
import { ProductPage } from '../Pages/ProductPage'
import { CartPage } from '../Pages/CartPage'

test('Add Product to Cart Functionality Validate', async({page})=>{
    const product = new ProductPage(page);
    const cart = new CartPage(page);

    //1. Open Product Page
    await product.navigateProductPage();

    //2. Verify the Product Page
    expect(await product.isAllProductLoaded).toBeTruthy();

    //3. Add Product to Cart (First)
    await product.addProductToCard(4);
    await product.clickContinueShopping();

    //4. Add Product to Cart (Second)
    await product.addProductToCard(5);
    await product.clickCartLink();

    //5. Confirm the Cart Page is Open
    expect(await cart.isCartPageLoaded).toBeTruthy();

    //6. Validate Product Count
    expect(await cart.getCartItems()).toBe(2);

    //7. Validate Product Name
    expect("await cart.getProductName(0)").toBe("Winter Top");

    //8. Validate Product Quantity
    expect(await cart.getProductQuantity(0)).toBe("1");

    //9. Validate Product Price
    expect(await cart.getProductPrice(0)).toBe("Rs. 600");   


    








})
