/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
    
    
    const HashMap= new Map();
    
    for(word of strs){
       let key= word.split("").sort().join("")
       if(!HashMap.has(key)){
        HashMap.set(key,[] )
       }
        HashMap.get(key).push(word)
        
    }
    return [...HashMap.values()];
};