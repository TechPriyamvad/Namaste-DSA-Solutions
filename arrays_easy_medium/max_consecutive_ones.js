/**
 * @param {number[]} nums
 * @return {number}
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 */
let findMaxConsecutiveOnes = function(nums) {
    let currentConsecutiveOneCount = 0;
    let maxConsecutiveOneCount = 0;

    for(let i=0;i < nums.length;i++){
        if(nums[i] != 0)
            currentConsecutiveOneCount += 1
        else{
            maxConsecutiveOneCount = maxConsecutiveOneCount < currentConsecutiveOneCount? currentConsecutiveOneCount :  maxConsecutiveOneCount
            currentConsecutiveOneCount = 0
        }
    }
    maxConsecutiveOneCount = maxConsecutiveOneCount < currentConsecutiveOneCount? currentConsecutiveOneCount :  maxConsecutiveOneCount
    return maxConsecutiveOneCount
};