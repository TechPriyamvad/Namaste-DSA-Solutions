let moveZeroes = function(nums) {
    let shiftIndex = 0;
    let numsLen = nums.length
    for(let i=0;i < numsLen;i++){
        if(nums[i] != 0){
            nums[shiftIndex] = nums[i]
            shiftIndex++
        }
    }

    for(let i=shiftIndex;i < numsLen;i++){
        nums[i] = 0
    }
};