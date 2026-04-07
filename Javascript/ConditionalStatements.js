//if
//if..else
//if..else..if
//Switch case

// let age = 16;

// if(age>=18)
// {
//     console.log("Eligible");
// }
// else
// {
//     console.log("Not Eligible");
// }

let mark = 95; //multiple condition check

if(mark>=90)
{
    console.log("A Grade");
}
else if(mark>=75)
{
    console.log("B Grade");
}
else if(mark>=65)
{
    console.log("C Grade")
}
else if(mark>=50)
{
    console.log("D Grade")
}
else if(mark>=35)
{
    console.log("E Grade")
}
else
{
    console.log("Fail")
}

//Switch statement

let day = 5;

switch(5)
{
    case 1:
    console.log("Monday");
    break;
    case 2:
    console.log("Tuesday");
    break;
    case 3:
    console.log("Wednesday");
    break;
    case 4:
    console.log("Thursday");
    break;
    case 5:
    console.log("Friday");
    break;
    case 6:
    console.log("Saturday");
    break;
    case 7:
    console.log("Sunday");
    break;
    default:
        console.log("Invalid Number");

}


let paymentMode = "Cash On Delivery";

switch(paymentMode)
{
    case "Credit Card":
        console.log("Processing CreditCard Payment");
        break;
    case "Debit Card":
        console.log("Processing DebitCard Payment");
        break;
    case "UPI":
        console.log("Processing UPI Payment");
        break;
    case "Net Banking":
    console.log("Processing NetBanking Payment");
        break;
    default:
        console.log("Invalid Payment Mode");

}

//Nested if

let age = 17;
let hasVoterId = false;

if(age>=18)
{
    if(hasVoterId)
    {
    console.log("Able to Vote")
    }
    else
    {
    console.log("Not able to Vote")
    }
}
else
{
    console.log("Not Eligible for Vote")
}