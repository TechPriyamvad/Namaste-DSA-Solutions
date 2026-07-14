// Approach 1: Recursion
let isPowerOfTwo = function(n) {
    if(n==1)
        return true
    if(n < 1)
        return false
    return isPowerOfTwo(n/2)
};


// Approach 2: Bit Manipulation
function isPowerOfTwoBitManipulation(n) {
    return n > 0 && (n & (n - 1)) === 0;
}

console.log(isPowerOfTwo(16)) // true
console.log(isPowerOfTwo(18)) // false
console.log(isPowerOfTwo(5))  // false