function arrayElementsSum(arr, n) {
    // base case
    if (n <= 0)
        return 0;
    // recursive case
    return arr[n - 1] + arrayElementsSum(arr, n - 1);
}