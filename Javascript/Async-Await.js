function placeOrder(isSuccess)
{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("Placing Order")
        

        if(isSuccess)
        {
            resolve("Food Delivered")
        }
        else
        {
            reject("Food is not available")
        }
        }, 3000)
    }) 
}

placeOrder(false)
.then((result)=>{
    console.log(result)
})
.catch((error)=>{
    console.log(error)
})

async function orderFood()
{
   const result = await placeOrder(true)
   console.log(result)
}

orderFood();


