/**
 * @param {number[]} nums
 * @return {number}
 */
let missingNumber1 = function(nums) {
    let numsLen = nums.length;
    for(let i=0;i<=numsLen;i++){
        let missingNumber=i;
        for(let j=0;j<numsLen;j++){
            if(i==nums[j]){
                missingNumber = -Infinity
                break;
            }
        }
        if(missingNumber > -Infinity)
            return missingNumber
    }
};

let missingNumber2 = function(nums) {
    let numsLen = nums.length;
    let sumOfArray=0;
    // sum of range numbers
    let sumOfRange=(numsLen*(numsLen+1))/2;

    // sum of array elements
    for(let i=0;i < numsLen;i++){
        sumOfArray += nums[i]
    }

    return sumOfRange-sumOfArray
};