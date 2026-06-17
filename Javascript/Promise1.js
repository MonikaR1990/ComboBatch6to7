//Promise States
//1. Pending (waiting)
//2. Reslove (success) - Fullfilled
//3. Reject (Failed) - Error

let myPromise = new Promise((resolve, reject)=>{
    let isDone = false;

    if(isDone)
    {
        resolve("Task Completed")
    }
    else
    {
        reject("Task failed")
    }

})

myPromise
.then((result)=>{
    console.log(result)
})
.catch((error)=>{
    console.log(error)
})

function checkAge(age)
{

    return new Promise((resolve, reject)=>{
        if(age>=18)
        {
            resolve("Eligible for Vote")
        }
        else
        {
            reject("Not Eligible for Vote")
        }
    })
}

checkAge(9)
.then((result)=>{
    console.log(result)
})
.catch((error)=>{
    console.log(error)
})


function login(username, password)
{
    if(username==="admin" && password === "admin123")
    {
        console.log("Login Success")
    }
    else
    {
        console.log("Login Failed")
    }
}

login("admin", "admin123");


function loginAs(username, password)
{
    return new Promise((resolve, reject)=>{

        setTimeout(()=>{
            if(username==="admin" && password === "admin123")
            {
                resolve("Login Success")
            }
            else
            {
                reject("Login Failed")
            }
        }, 3000)
    })
}

loginAs("admin", "admin123111")
.then((result)=>{
    console.log(result)
})
.catch((error)=>{
    console.log(error)
})



 