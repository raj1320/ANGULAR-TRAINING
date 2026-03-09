function factorial(num){
   if(num > 10 && num < 0){
    console.log("pass Value in range! 0 - 10");
    return;
   }
   return function calculateFactorial(){
       
    function fact(num){
        
        if(num ===1 || num === 0) return 1;
        
        return num*fact(num-1);
    }

       return fact(num);
   }
}

var reslutFunction = factorial(5);
console.log(reslutFunction());