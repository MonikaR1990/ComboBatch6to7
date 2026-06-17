// console.log("Start");
// console.log("Processing");
// console.log("End");

console.log("Start")

setTimeout(() => {
    console.log("Processing")
}, 3000);

console.log("End")

setTimeout(()=>{
    console.log("hi")
}, 3000)

function greet(callback)
{
    console.log("Hello")
    callback;
}

function sayHi()
{
    console.log("Hi...")
}

 greet(sayHi);

 function placeOrder(order, callback)
{
    console.log("Order Placed: " + order);

    setTimeout(()=>{
        console.log("Food is being prepared");
        callback();
    }, 5000)
}

function orderReady()
{
    console.log("Order Delivered");
}

placeOrder("Pizza", orderReady)