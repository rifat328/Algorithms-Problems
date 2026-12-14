/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function(nums, k) {
    
 let map = new Map();
 for(let i=0; i<nums.length; i++){
    let key= nums[i]
    if(! map.has(key)){
        map.set(key, 1)
    }else{
        let valueOfKey = map.get(key)
        map.set(key, valueOfKey + 1)
    }
 }
 // Bucket sort on that hash map 
    let bucket = Array.from({length: nums.length +1}, ()=>[])
    for(const [key, value] of map.entries()){
        bucket[value].push(key);
    }
    let output= [];
    for(let i=bucket.length-1; i>0; i--){
       for(const num of bucket[i]){
        output.push(num)
        if(output.length == k) return output;
       }

       
        
    }
    return output;
}
   