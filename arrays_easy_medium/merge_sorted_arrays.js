/*
Time complexity: O((m+n) log(m+n))
Space complexity: O(1)
*/
let mergeApproach1 = function(nums1, m, nums2, n) {
    for(let i=0;i<n;i++){
        nums1[i+m] = nums2[i]
    }
    console.log(nums1)
    nums1.sort((a, b) => a - b)  // Fixed: numeric sort instead of string sort
};



/*
Time complexity: O(m+n)
Space complexity: O(m)
*/
let mergeApproach2 = function(nums1, m, nums2, n) {
    let nums1Copy = nums1.slice(0, m); // Copy only the first m elements
    let p1 = 0; // Pointer for nums1Copy
    let p2 = 0; // Pointer for nums2
    for(let p=0;p < m + n;p++){
        if(p2 >= n || (p1 < m && nums1Copy[p1] <= nums2[p2])){
            nums1[p] = nums1Copy[p1];
            p1++;
        } else {
            nums1[p] = nums2[p2];
            p2++;
        }
    }
}



/*
Time complexity: O(m+n)
Space complexity: O(1)
*/
let mergeApproach3 = function(nums1, m, nums2, n) {
    let p1 = m - 1; // Pointer for nums1
    let p2 = n - 1; // Pointer for nums2
    for(let i = m + n - 1;i >= 0;i--){
        // p2 is invalid or (nums1 array element is greater than nums2 and p1 is valid) 
        if((p2 < 0) || ((p1 >= 0) && (nums1[p1] >= nums2[p2]))){
            nums1[i] = nums1[p1]
            p1--
        }
        // p2 is valid or (nums1 array element is smaller than nums2 and p1 is invalid)
        else{
            nums1[i] = nums2[p2]
            p2--
        }
    }
}