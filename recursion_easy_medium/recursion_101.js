// printing numbers from n to 1 using recursion
// command to adjust stack size in nodejs
// node --stack-size=16000 recursion_101.js

function printNto1(num)
{
    // base case
    if(num==0)
        return;

    console.log(num)

    // recursive case
    printNto1(num-1)
}

printNto1(5);


function print1toN(num,x){
    // base case
    if(x > num)
        return;
    
    console.log(x)

    // recursive case
    print1toN(num,x+1)
}