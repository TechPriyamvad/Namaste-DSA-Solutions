function mergeSort(arr){
    // base condition
    if(arr.length <= 1)
        return arr

    // split the array into 2 halves
    let mid  = Math.floor(arr.length/2)

    // recursively sort left halve
    let left = mergeSort(arr.slice(0,mid))

    // recursively sort right halve
    let right = mergeSort(arr.slice(mid))

    // merge the sorted halves
    return merge(left,right)
}


function merge(left,right){
    let sortedArray = []
    let i=0,j=0

    while(i < left.length && j < right.length){
        if(left[i] < right[j]){
            sortedArray.push(left[i])
            i++
        }
        else{
            sortedArray.push(right[j])
            j++
        }
    }

    // push remaining elements of left array
    while(i < left.length){
        sortedArray.push(left[i])
        i++
    }

    // push remaining elements of right array
    while(j < right.length){
        sortedArray.push(right[j])
        j++
    }

    return sortedArray;
}

// test cases
console.log(mergeSort([38, 27, 43, 3, 9, 82, 10])) // [3, 9, 10, 27, 38, 43, 82]
console.log(mergeSort([5, 2, 9, 1, 5, 6])) // [1, 2, 5, 5, 6, 9]