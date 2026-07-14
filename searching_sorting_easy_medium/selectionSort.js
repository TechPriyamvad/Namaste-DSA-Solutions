function selectionSort(arr){
    let N=arr.length
    // outer loop to traverse through all elements
    for(let i=0;i<N-1;i++){
        let minIndex=i
        let isMinimum = false
        // inner loop to find the index of minimum element in the unsorted part of the array
        for(let j=i+1;j<N;j++){
            if(arr[j]<arr[minIndex]){
                minIndex=j
                isMinimum = true
            }
        }
        if(isMinimum){
            // swap the minimum element with the first element of the unsorted part of the array
            let temp=arr[i]
            arr[i]=arr[minIndex]
            arr[minIndex]=temp
        }
        else{
            // if no minimum element is found, it means the array is already sorted and we can break out of the loop
            break
        }
    }
    return arr
}

console.log(selectionSort([8,6,3,2,1])) // [1, 2, 3, 6, 8]