// Time Complexity: O(N^2) in best,average and worstcase
// Space Complexity: O(1) as we are sorting the array in place
function unoptimizedBubbleSort(arr) {
    let N = arr.length
    // outer loop to traverse through all elements
    for(let i=0; i<N-1; i++) {
        // inner loop to compare adjacent elements
        for(let j=0; j<N-1-i; j++) {
            // swap if elements are in wrong order
            if(arr[j] > arr[j+1]) {
                let temp = arr[j]
                arr[j] = arr[j+1]
                arr[j+1] = temp
            }
        }
    }
    return arr
}

// Time Complexity: O(N) in best case, O(N^2) in average and worst case
// Space Complexity: O(1) as we are sorting the array in place
function optimizedBubbleSort(arr) {
    let N = arr.length
    let isSwapped = false
    // outer loop to traverse through all elements
    for(let i=0; i<N-1; i++) {
        isSwapped = false 
        // inner loop to compare adjacent elements
        for(let j=0; j<N-1-i; j++) {
            // swap if elements are in wrong order
            if(arr[j] > arr[j+1]) {
                let temp = arr[j]
                arr[j] = arr[j+1]
                arr[j+1] = temp
                isSwapped = true
            }
        }
        // if no swapping occurs, the array is already sorted and we can break out of the loop
        if(!isSwapped) {
            break
        }
    }
    return arr
}

console.log(unoptimizedBubbleSort([8,6,3,2,1])) // [1, 2, 3, 6, 8]
console.log(optimizedBubbleSort([8,6,3,2,1])) // [1, 2, 3, 6, 8]