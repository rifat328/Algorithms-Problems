
var MinStack = function() {
    this.stack = [];
};

/** 
 * @param {number} value
 * @return {void}
 */
MinStack.prototype.push = function(value) {
   let currentMin = this.stack.length ==0 ? value :
   Math.min(value, this.stack[this.stack.length -1].min ) 
    // Push both the value and the running minimum
   this.stack.push({val: value, min: currentMin })
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function() {
    let removed = this.stack.pop();
    
};

/**
 * @return {number}
 */
MinStack.prototype.top = function() {
    return this.stack[this.stack.length -1].val
};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function() {
     return this.stack[this.stack.length -1].min
};

/** 
 * Your MinStack object will be instantiated and called as such:
 * var obj = new MinStack()
 * obj.push(value)
 * obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.getMin()
 */