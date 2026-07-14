/**
 * using hashmap
 * @param {number[]} nums
 * @return {number}
 */
let singleNumber1 = function(nums) {
    let hash = {}
    let numsLen = nums.length
    // creating hashmap
    for(let i=0;i < numsLen;i++){
        if(hash[nums[i]])
            hash[nums[i]]++
        else
            hash[nums[i]] = 1
    }
    
    // check which element appears once in array using hashmap
    for(let i=0;i < numsLen;i++){
        if(hash[nums[i]] == 1)
            return nums[i]
    }
};

/**
 * using XOR
 * @param {number[]} nums
 * @return {number}
 */
let singleNumber2 = function(nums) {
    let numsLen = nums.length
    let xor = 0;
    for(let i=0;i < numsLen;i++)
    {
        xor = xor ^ nums[i]
    }
    return xor
};