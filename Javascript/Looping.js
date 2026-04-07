//Looping

//for
//while
//do..while

//for(initilization; condition; increment/decremnet)
//{
    //code
//}

// for(let i = 1; i<=5; i++)
// {
//     console.log(i);
// }

//while

// let i = 7;

// while(i<=5)
// {
//     console.log(i);
//     i++;
// }

//do..while

let i = 7;

do
{
    console.log(i);   //7
    i++;   //8
}
while(false); 

//sum of numbers

let sum = 0;

for(let i = 1; i<=5; i++)
{
    sum += i; // sum = sum + i;    
}

console.log(sum);

let num = 5;

for(let i = 1; i<=10; i++)
{
    console.log(i + " X " + num + " = " + (i*num));
}

for(let i = 10; i>=1; i--)
{
    console.log(i);
}

for(let i = 1; i<=3; i++) //outer loop  
{
    for(let j = 1; j<=2; j++) //inner loop
    {
        console.log("i:"+ i, "j:"+j)
    }
}







