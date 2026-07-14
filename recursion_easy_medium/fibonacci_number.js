// Iterative approach
function fib(n) {
    // F(1) -> n-1
    let firstPN = 1
    // F(0) -> n-2
    let secondPN = 0
    let fibonacci = 0
    for(let i=2;i <= n;i++){
        fibonacci = firstPN + secondPN
        secondPN = firstPN
        firstPN = fibonacci
    }

    return n>1 ? fibonacci : n
};


// Recursive approach
function fibRecursive(n) {
    // base case
    if(n <= 1)
        return n;
    // recursive case
    return fibRecursive(n-1) + fibRecursive(n-2);
}