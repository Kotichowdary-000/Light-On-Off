// ------- var keyword (older version) ---------
// var is a function scoped and it can be reassign but we cant redeclare same varilable
/*
var a = 10;
a = 20; // here we are redassigning the variable
console.log(a); // it will print the updated value as 20
function case1() {
  console.log(a); //20
}
case1();
console.log(a); //20
*/

// -------- let keyword (ES6) --------
/*
function case2() {
  let b = 30;
  console.log(b);
}

// console.log(b);// Referance error we will get here because let is a block scoped we cant access it outside the function
*/
// -------- const keyword (ES6) --------
// const keyword is also a block scoped we cant redassign or redeclare
/*
function case3() {
  const c = 40;
  // c=50; //  Type Error will come because we cannot reassign 
  console.log(c);
}
case3();
*/
