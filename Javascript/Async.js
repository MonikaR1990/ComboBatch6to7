// // //syncronous

// // console.log("Start");
// // console.log("Process");
// // console.log("End");


// console.log("Start")

// setTimeout(()=>{
//     console.log("Process")
// }, 3000)

// console.log("End");

// setTimeout(()=>{
//     console.log("Training")
// }, 3000) //Minium delay

// //Callback

// // a fucntion is an argument of another function 

// function greet(callback)
// {
//     console.log("Hello ");
//     callback()
// }

// function sayBye()
// {
//     console.log("Bye!")
// }

// greet(sayBye);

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


function calculate(a, b, operation)
{
    return operation(a, b)
}

function add(x,y)
{
    return x + y;
}

console.log(calculate(5, 3, add));

//callback hell problem

function placeOrders(callback)
{
    setTimeout(()=>{
        console.log("Place Order")
    }, 2000)
}

function prepareFood(callback)
{
    setTimeout(()=>{
        console.log("Food Prepared")
    }, 2000)
}

function packFood(callback)
{
    setTimeout(() => {
        console.log("Food Packed")
    }, 2000);
}

function deliveredFood(callback)
{
    setTimeout(()=>{
        console.log("Food Delivered")
    }, 2000)
}

placeOrders(() => {
    prepareFood(() => {
        packFood(() => {
            deliveredFood(() => {
                console.log("Order Completed");
            });
        });
    });
});