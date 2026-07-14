function arrayOddElementsSum(arr, n) {
    // base case
    if (n <= 0){
        if(arr[n] % 2 == 0)
            return arr[n];
        else
            return 0;
    }

    // recursive case
    if(arr[n] % 2 == 0)
        return arr[n] + arrayOddElementsSum(arr, n - 1)
    else
        return arrayOddElementsSum(arr, n - 1)
}

let arr=[5,2,6,1,3]
console.log(arrayOddElementsSum(arr, arr.length - 1)); // Output: 12