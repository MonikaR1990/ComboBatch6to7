const myPromise = new Promise((resolve, reject)=>{
    let sucess = true
    if(sucess)
    {
        resolve("Task Completed")
    }
    else
    {
        reject("Task Incompleted")
    }
});

myPromise
.then(result=>console.log(result))
.catch(result=>console.log(result))

