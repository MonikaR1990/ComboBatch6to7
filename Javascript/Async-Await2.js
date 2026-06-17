function getData(isSuccess)
{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if(isSuccess)
            {
                resolve("Data Loaded Successfully")
            }
            else
            {
                reject("Data Not Found")
            }
        }, 3000)
    })
}

async function fetchData()
{   
    try
    {
    const result = await getData(false)
    console.log(result)
    }
    catch(error)
    {
        console.log(error)
    }

}

fetchData()