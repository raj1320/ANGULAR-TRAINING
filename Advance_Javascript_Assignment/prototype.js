Array.prototype.GenerateHash = function(){
    if(!this.every(n=> typeof n === Number))return "Array must contain only numbers"
    let key = '#wdwd3424328ehwjnwwd3293923442';
    return this.map((ele)=>(key+ele));
}

const nums = [1,2,3,4,5,6,7,8,9,10];

console.log(nums.GenerateHash());

