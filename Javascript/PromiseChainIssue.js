function placeOrder(isSuccess)
{
       return new Promise((resolve, reject)=>{
        console.log("Placing Order")
        setTimeout(()=>{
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

function makePayment(order)
{
    return new Promise((resolve, reject)=>{
        console.log("Payment is Processing")
        setTimeout(()=>{
        const paymentSuccess = true;
        if(paymentSuccess)
        {
            resolve("Amount Paid")
        }
        else
        {
            reject("Payment Failed")
        }
        }, 3000)
    })
}

function confirmOrder(payment)
{
    return new Promise((resolve, reject)=>{
        console.log("Confirming Order")
        setTimeout(()=>{
            const confirmed = true
            if(confirmed)
            {
                resolve("Food Delivered")
            }
            else
            {
                reject("Ordere Reject")
            }
        }, 3000)
        
    })
}


// placeOrder(true)
// .then((order)=>{
//     return makePayment(order)
// })
// .then((payment)=>{
//     return confirmOrder(payment)
// })
// .then((delivery)=>{
//     console.log("Delivery")
// })
// .catch((error)=>{
//     console.log(error)
// })

async function foodDelivery()
{   
    try
    {
    const order = await placeOrder(true);
    const payment = await makePayment(order);
    const delivey = await confirmOrder(payment);
    console.log(delivey);
    }
    catch(error)
    {
        console.log(error)
    }

}

foodDelivery();