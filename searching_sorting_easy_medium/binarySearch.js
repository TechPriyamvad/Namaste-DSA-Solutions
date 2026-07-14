/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
let binarySearch = function(nums, target) {
    let left = 0
    let right = nums.length-1
    while(left <= right){
        let middle = Math.floor((left+right)/2)
        if(nums[middle]==target)
            return middle
        // search in right half
        else if(nums[middle] < target)
            left = middle + 1
        // search in left half
        else
            right = middle - 1
    }
    return -1
};

console.log(binarySearch([-1,0,3,5,9,12], 9)) // 4
console.log(binarySearch([-1,0,3,5,9,12], 2)) // -1