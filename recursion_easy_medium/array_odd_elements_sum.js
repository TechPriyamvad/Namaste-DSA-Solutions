function arrayOddElementsSum(arr, n) {
    // base case
    if (n <= 0){
        if(arr[n] % 2 == 0)
            return 0;
        else
            return arr[n];
    }

    // recursive case
    if(arr[n] % 2 == 0)
        return arrayOddElementsSum(arr, n - 1)
    else
        return arr[n] + arrayOddElementsSum(arr, n - 1)
}

let arr=[4,2,6,1,3]
console.log(arrayOddElementsSum(arr, arr.length - 1)); // Output: 9