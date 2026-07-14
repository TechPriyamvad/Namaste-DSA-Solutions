let reverseString = function(s) {
    let sLen = s.length;
    for(let i=0;i < Math.floor(sLen/2);i++){
        // swap 2 values
        let temp = s[i]
        s[i] = s[sLen-1-i]
        s[sLen-1-i] = temp
    }
    return s
};

 