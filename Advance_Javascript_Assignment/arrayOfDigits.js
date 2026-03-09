function ArrayOfDigits(nums){  
   return nums.toString()
              .split('')
              .map((ele)=>Number(ele));
}
console.log(ArrayOfDigits(123));