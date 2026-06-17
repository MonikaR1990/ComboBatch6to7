

let myPromise = new Promise((resolve, reject)=>{

    let suceess = true;

    if(suceess)
    {
        resolve("Completed")
    }
    else
    {
        reject("Not Completed")
    }

})

myPromise.then((result)=>{
    console.log(result)
})
.catch((error)=>{
    console.log(error)
})
