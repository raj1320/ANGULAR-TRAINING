# Hoisting

## 1. List down techniques with examples where hoisting does not work as expected in JS

### Definition of Hoisting

**Hoisting** is the process that occurs during the memory allocation phase when JavaScript code is compiled. It moves all variables and functions to the top of their scope before execution:

- Variables declared with `var` are hoisted and initialized with `undefined`
- Function declarations are hoisted with their function body
- Variables declared with `let` and `const` are hoisted but not initialized, resulting in a **Temporal Dead Zone** (the period between hoisting and initialization) where accessing these variables will cause a `ReferenceError`

---

## Techniques where hoisting does not work as expected

### 1. Hoisting with let and const

Variables declared with `let` and `const` are hoisted but cannot be accessed before initialization.

**Example:**
```javascript
console.log(a) // ReferenceError
let a = 10;
```

### 2. Function Expression Hoisting

When functions are declared as variables (function expressions), their bodies are not hoisted as with traditional function declarations. Accessing them before initialization results in an error.

**Example:**
```javascript
MyFun();
var MyFun = function(){
    console.log("Hello");
}
```

### 3. Arrow Function Hoisting

When functions are declared as Arrow functions, their bodies are not hoisted as with traditional function declarations. Accessing them before initialization results in an error.

**Example:**
```javascript
MyFun();
var MyFun = ()=>{
    console.log("Hello");
}
```

**Note:** In both cases (2, 3), we get a `TypeError` because `var` is used.

### 4. Const Function Expressions

With `const`, accessing before initialization causes `ReferenceError` instead of `TypeError`.

**Example:**
```javascript
greet();
const greet = function () {
    console.log("Hello");
}
```

### 5. Class Hoisting

Classes are also not accessible before declaration.

**Example:**
```javascript
const car = new Car();
class Car {
    constructor(){
        this.name = "BMW";
    }
}
```

### 6. Block Scope with let and const

Block-scoped variables do not behave like `var`.

**Example:**
```javascript
if(true){
    console.log(a); // ReferenceError
    let a = 10;
}
```

### 7. Hoisting with var inside blocks

`var` is function scoped, not block scoped.

**Example:**
```javascript
if(true){
    var a = 10;
}
console.log(a); // 10

function myFun(){
    var b = 10;
}

console.log(b); // ReferenceError: b is not defined
```

### 8. Hoisting inside IIFE

**Example:**
```javascript
var a = 10;
(function (){
    console.log(a); // undefined
    var a = 20;
})
```

---

## 2. Give Output

```javascript
var a = 4;
function greet() {
    b = "hello";
    console.log(b);
    var b;
}
greet();
console.log(b);
```

### Output:
```
hello
ReferenceError: b is not defined
```

### Explanation

Since `var` is function-scoped, after the `greet()` function call finishes, the entire function is popped from the call stack and all related local variables are also removed. We do not have access to variable `b` outside the `greet()` function scope, which is why it throws an error for the second `console.log(b)` line.

# Closures

## 1. Write a factorial program of given range: 0 - 10 using closure

[Go to Advanced JavaScript Folder](./factorial.js)

---

## 2. Give Output

```javascript
function calculate (x) {
    function multiply(y) {
        return x * y;
    }
    return multiply;
}

const multiply3 = calculate(3);
const multiply4 = calculate (4);

console.log(multiply3);
console.log(multiply3());
console.log(multiply3(6));
console.log(multiply4(2));
```

### Output:
```
function multiply(y) {
      return x * y;
} // or [Function: multiply]  (if we use node environment)
NaN
18
8
```

### Explanation

- In the first console, `multiply3` prints the function body (in browsers) or `[Function: multiply]` (in Node.js environment)
- In the second console, `multiply3()` is called without any argument, so `y` becomes `undefined`. Since `anything * undefined = NaN` (Not a Number), the result is `NaN`
- In the third console, `multiply3(6)` returns `3 * 6 = 18`
- In the fourth console, `multiply4(2)` returns `4 * 2 = 8`

---

## 3. Give Output

```javascript
function outest(){
    var c = 12;
    function outer (b){
        function inner(){
            console.log(a, b, c);
        }
        let a = 10; // let instead of var
        return inner;
    }
    return outer;
}

let a = 100;
var close = outest() ("Hi Closures");
close () ;
```

### Output:
```
10 Hi Closures 12
```

### Explanation

1. When `outest()` runs, it creates a variable `c = 12` and returns the function `outer`
2. Then `outer("Hi Closures")` runs, and `b` becomes `"Hi Closures"`
3. Inside `outer`, `let a = 10` is created
4. `outer` returns the function `inner`
5. The returned `inner` function remembers the variables of its outer scopes (a, b, c). This memory is called a **closure**
6. When `close()` runs, `inner` executes: `console.log(a, b, c)`
7. JavaScript finds the variables using the scope chain:
   - `a` → from `outer` → `10`
   - `b` → from `outer` parameter → `"Hi Closures"`
   - `c` → from `outest` → `12`
8. The global `a = 100` is ignored because a closer variable `a = 10` already exists

---

## 4. Give Output

```javascript
function setCount() {
   let number = 0;
   return function () {
       console.log(number++);
       console.log(++number);
    };
}
    
const counter = setCount();
counter();
counter();
counter()
```

### Output:
```
0
2
2
4
4
6
```

### Explanation

1. `setCount()` creates a variable `number = 0` and returns an inner function
2. The inner function forms a closure, so it remembers `number` even after `setCount()` finishes
3. `counter` stores that returned function and shares the same `number` variable
4. `number++` prints the current value first, then increments it
5. `++number` increments the value first, then prints it

**Trace:**
- Call 1: `number++` → prints 0, then increments to 1; `++number` → increments to 2, then prints 2
- Call 2: `number++` → prints 2, then increments to 3; `++number` → increments to 4, then prints 4
- Call 3: `number++` → prints 4, then increments to 5; `++number` → increments to 6, then prints 6

# Spread Operator

## 1. Converts a specified number to an array of digits

**Input:** `123`  
**Output:** `[1, 2, 3]`

[Go to Advanced JavaScript Folder](./arrayOfDigits.js)

---

## 2. Give Output

```javascript
var alphabets = ["A", ..."BCD", "E"];
console.log(alphabets);
```

### Output:
```
['A', 'B', 'C', 'D', 'E']
```

### Explanation

The spread operator spreads the characters of the string `"BCD"` into the `alphabets` array. Since a string is iterable, the spread operator converts each character into a separate array element. When `console.log()` displays the array, each character has its individual index.

---

## 3. Give Output

```javascript
var newArray = [...[,,]];
console.log(newArray);
```

### Output:
```
[undefined, undefined]
```

### Explanation

When we don't put any value inside an array and use the spread operator, it converts empty slots into explicit `undefined` values. This happens because empty slots in arrays are represented as `undefined`.


# Object/Array Destructuring

## 1. Give Output

```javascript
const arrValue = ['one', 'two', 'three', 'four'];
const [ ...x, y] = arrValue;
console.log(x);
```

### Output:
```
SyntaxError: Rest element must be last element
```

### Explanation

When using the rest operator `...`, it must be placed at the **last position** in the destructuring pattern. Since `y` appears after `...x`, it creates ambiguity for the JavaScript engine regarding up to which index it should wrap the elements into the array. The compiler cannot determine where the rest operator's collection should end.

---

## 2. Give Output

```javascript
// nested destructuring assignment in arrays
const arrValue = ["one", ["two", "three"]];
const [x,[y,z]] = arrValue;
console.log(x);
console.log([y,z]); 
console.log(z)
```

### Output:
```
one
['two', 'three']
'three'
```

### Explanation

- `arrValue` contains a nested array `["one", ["two", "three"]]`
- Using nested destructuring `const [x,[y,z]] = arrValue`:
  - The first element `"one"` is assigned to `x`
  - The second element `["two", "three"]` is further destructured, where `"two"` goes to `y` and `"three"` goes to `z`
- Therefore:
  - `console.log(x)` prints `"one"`
  - `console.log([y,z])` prints `["two", "three"]`
  - `console.log(z)` prints `"three"`

---

## 3. Give Output

```javascript
// assigning default value 5 and 7
let arrValue = [10];
let [x = 5,  y = 7] = arrValue;
console.log(x);
console.log(y);
```

### Output:
```
10
7
```

### Explanation

During destructuring, the array `arrValue` contains only one element `[10]`. So:
- `x` receives the first value `10` (default value `5` is ignored)
- There is no second element in the array, so `y` uses the default value `7`

---

## 4. Give Output

```javascript
const [a, b, ...[ length ]] = [1, 2, 3];
console.log(a, b, length);
```

### Output:
```
1 2 3
```

### Explanation

- In the array `[1, 2, 3]`, destructuring assigns `a = 1` and `b = 2`
- The rest operator `...` collects the remaining elements into an array: `[3]`
- Then `[length]` destructures that array and assigns its first element `3` to the variable `length`
- Since `length` is a variable name (not the array property), it simply stores the value `3`

---

## 5. Give Output

```javascript
const [a, b, ...{ length }] = [1, 2, 3];
console.log(a, b, length);
```

### Output:
```
1 2 1
```

### Explanation

- In `[1, 2, 3]`, destructuring first assigns `a = 1` and `b = 2`
- The rest operator `...` collects the remaining elements into an array: `[3]`
- Then `{ length }` performs **object destructuring** on that rest array
- Since arrays are objects and have a `length` property, the array `[3]` has `length = 1`
- Therefore, the variable `length` receives `1`

# Call, Apply and Bind

## Define a program with two objects person1 and person2

Define a program with two objects `person1` and `person2`. Both have `firstname` and `lastname` properties.

Add a function `fullname` in `person1` with two arguments (`prefix`, `suffix`), which prints the person's full name using `firstname`, `lastname` and adds `prefix` and `suffix` accordingly if present.

**Note:** The `fullname` function is present in object `person1` only.

Using `call`, `apply`, and `bind`, print the `fullname` of `person2` with proper parameters passed.

[Go to Advanced JavaScript Folder](./person.js)

---

# Prototype

## Define a program that creates a custom method for the Array or Object prototype

Define a program that creates a custom method for the Array or Object prototype, then calls that method on its instance.

[Go to Advanced JavaScript Folder](./prototype.js)