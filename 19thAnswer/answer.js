/**********************************
 1. Template Literals + Expressions 
************************************/

// a)
console.log(`5 + 7 = ${5 + 7}`);

// b)
const multiLine = `Line 1
Line 2
Line 3`;
console.log(multiLine);

// c)
const firstName = "John";
const lastName = "Doe";
console.log(`Full Name: ${firstName} ${lastName}`);


/************************* 
 2. Arrow Functions & this
**************************/

// a)
const square = n => n * n;

// b)
// Arrow functions do NOT bind their own "this"
// so "this.value" does NOT refer to obj, it refers to global scope
const obj = {
  value: 50,
  test: () => console.log(this.value)
};
obj.test();

// c) Fix using normal function
const obj2 = {
  value: 50,
  test() { console.log(this.value); }
};
obj2.test();


/********************************
 3. Rest, Spread & Copying Objects
**********************************/

// a) Shallow copy using spread
const product = { name: "Pen", price: 10 };
const copyProduct = { ...product };

// b) Merge objects
const a = { x: 1 };
const b = { y: 2 };
const merged = { ...a, ...b };

// c) Rest operator (find max)
const maxValue = (...nums) => Math.max(...nums);


/************************************
 4. Destructuring & Optional Chaining
*************************************/

// a)
const arr = [10, 20, 30];
const [a1, b1] = arr;

// b)
const laptop = { brand: "Dell", ram: "8GB" };
const { brand } = laptop;

// c)
const info = {};
console.log(info?.details?.value); // undefined, no error


/********************** 
 5. Scoping (let/var/const)
**********************/

// a)
for (var i = 0; i < 3; i++) {}
console.log(i);

// b)
for (let j = 0; j < 3; j++) {}
// console.log(j); // ReferenceError (let is block-scoped)

// c)
// const prevents reassignment, ensuring values remain constant


/********************** 
 6. Ternary Operator 
**********************/

// a)
let speed;
speed = kmph > 60 ? "Fast" : "Normal";

// b)
const ageCheck = age >= 18 ? "Adult" : "Minor";

// c) Nested ternary
const numStatus = n > 0 ? "Positive" : n === 0 ? "Zero" : "Negative";


/************************
 7. Spread, Rest & Arrays
************************/

// a)
const nums = [1, 2, 3];
const nums2 = [...nums, 4, 5];

// b)
const arrA = ["x", "y"];
const arrB = ["z"];
const combined = [...arrA, ...arrB];

// c)
const printNames = (...names) => names;


/***********************************
 8. Object Destructuring & Shorthand 
************************************/

// a)
const user = { id: 101, status: "active" };
const { id, status } = user;

// b)
const role = "admin";
const user2 = { id, role };

// c)
const name = "Sam";
const student = {
  name,
  greet() {
    return "Hello!";
  }
};


/********************** 
 9. Template Literals
**********************/

// a)
console.log(`Today's date is: ${new Date().toDateString()}`);

// b)
const NAME = "Alice";
const SCORE = 95;
console.log(`Hello ${NAME}, your score is ${SCORE}/100`);


/*****************************
 10. Arrow Function Shorthands
******************************/

// a)
const add = (a, b) => a + b;

// b)
const isAdult = age => age >= 18;

// c)
const double = n => n * 2;


/**********************
 11. Spread Operator
**********************/

// a)
const orig = [1, 2, 3];
const cloned = [...orig];

// b)
const with100 = [100, ...orig];

// c)
const objA = { x: 1 };
const objB = { x: 9, y: 2 };
const mergedObj = { ...objA, ...objB };


/*********************
 12. Optional Chaining
**********************/

const userOC = {
  name: "Alex",
  address: { city: "Bangalore" }
};

// a)
console.log(userOC?.address?.city);

// b)
console.log(userOC?.job?.title);

// c)
const item = {};
console.log(item?.details?.info);
