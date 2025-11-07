var intersection = function(nums1, nums2) {
    var mySet = new Set(nums1)
    const unique = [...new Set(nums2)];
    var output = []
    for(var i=0 ; i< unique.length ; ++i){
        if(mySet.has(unique[i])){
            output.push(unique[i])
        }
    }
    return output
};
