import {test, expect} from '@playwright/test'
import { request } from 'node:http'

test('Get All Products', async({request})=>{
    const response = await request.get("https://fakestoreapi.com/products");
    expect(response.status()).toBe(200)
    const body = await response.json()
    console.log(body)
    expect(body.length).toBe(20);
})
test('Get Single Product', async({request})=>{
    const response = await request.get("https://fakestoreapi.com/products/20")
    const body = await response.json()
    console.log(body)
    expect(response.status()).toBe(200)
    expect(body.id).toBe(1)
    expect(body.title).toBeDefined()
    expect(body.price).toBe(109.95)
    expect(body.category).toContain("men's") 
})
test('Get Limit Products', async({request})=>{
    const response = await request.get("https://fakestoreapi.com/products?limit=5")
    const body = await response.json()
    console.log(body)
    expect(response.status()).toBe(200)
    expect(body.length).toBe(5) 
})
test('Create New Product', async({request})=>{
   const response = await request.post('https://fakestoreapi.com/products',
        {
            data:
            {
                "title": "New Jewelery Studs",
                "price": 109.95,
                "description": "Your perfect pack for everyday use",
                "category": "Jewelery",
                "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
                "rating": 
                {
                "rate": 3.9,
                "count": 120
                }
            }
        }
    )
    const body = await response.json();
    console.log(body)

    expect(response.status()).toBe(201);
   
})

test('Update Product', async({request})=>{
    const response = await request.put('https://fakestoreapi.com/products/5', 
    {
        data:
        {
            "price": 700
        }
    })

    const body = await response.json()
    console.log(body)

    expect(response.status()).toBe(200)

})
test('Delete Product', async({request})=>{
    const response = await request.delete('https://fakestoreapi.com/products/2');

    expect(response.status()).toBe(200);
})
test('404 Error Check', async({request})=>{
    const response = await request.get('https://jsonplaceholder.typicode.com/invalidEndpoint');
    console.log(response.status());

    expect(response.status()).toBe(404)
})
test('400 Bad Request', async({request})=>{
    const response = await request.get('https://jsonplaceholder.typicode.com//posts?id=@@@')
    console.log(response.status());

    //expect(response.status()).toBe(400)
})


