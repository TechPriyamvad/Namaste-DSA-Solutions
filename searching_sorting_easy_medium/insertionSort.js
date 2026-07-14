function insertionSort(arr){
    let N=arr.length
    // outer loop to traverse through all elements
    for(let i=1;i < N;i++){
        let currentElement=arr[i]
        let prevIndex=i-1
        while(prevIndex >= 0 && arr[prevIndex] > currentElement){
            arr[prevIndex+1]=arr[prevIndex]
            prevIndex--
        }
        arr[prevIndex+1]=currentElement
    }
    return arr
}