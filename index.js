//console.log("hello world");
// var is used to declare variables in JavaScript. It is function-scoped, can be redeclared and reassigned, and is hoisted with an initial value of undefined. In modern JavaScript,
//  let and const are generally preferred over var.
// keywords in js are var let const
//Feature	var	let	const
//Redeclare	✅ Yes	❌ No	❌ No
//Reassign	✅ Yes	✅ Yes	❌ No
//Scope	Function	Block	Block
//Hoisted	Yes	Yes (TDZ)	Yes (TDZ)
//var vs const vs let
//var a=45;
//a=50; // reassigned and redeclared latest value will come and executed globally
//console.log(a);
//let b=78;//reassigned latest value will come
// cannot be redeclared it works on a block scope 
//b=80;
//console.log(b);
//const c=10;
// value cannot be reassigned and redeclared 
//console.log(c);
//var name= "4 achievers";
//Operators are symbols used to perform operations on values and variables. 
// Common use cases include arithmetic calculations (+, -), assigning values (=),
//  comparing data (==, ===, >, <),
//  combining conditions (&&, ||), and making decisions using the ternary operator (? :).
//Hoisting is JavaScript's behavior of moving variable and function declarations to the top of
//  their scope before execution.
//arithmetic operators
// let a=4;
// let b=56;
// let res1=a+b;
// console.log(res1);
// let res2=a-b;
// console.log(res2);
// let res3=a/b;
// console.log(res3);
// let res4=a*b;
// console.log(res4);
// let res5=a%b;
// console.log(res5);
// //comparison operator
// let res= a===b;// value,data type should be equal
// console.log(res);
// //let res6= a!=b;
// //let res6= a!==b;
// //console.log(res6)
// let res6= a<=b;
// console.log(res6)
// let a =66;
// //console.log(a++,a,a++,a,a,a,a,a++,a++, a++,a);

// console.log(a++,a++,++a,++a,a,a,a);
// console.log(a++ + ++a);
// let a=5 ;
// let b=5 ;
// let c=8;
// console.log(a==b && b==c);
// console.log(a==b || b==c);
// console.log(!(c==b));
// console.log((a==b)? "y":"n");
//task 1
let a=5;
let b=5;
console.log(a+b);
console.log(a<10 && a>b);
console.log(a/10 && b/10);
console.log(!(a/10 && b/10));
console.log(a/10 || b/10);
console.log(a%10);
let c=2;
let d=8;
console.log(c*d);
let math=100;
let science=80;
let english=90;
let sum=math+english+science;
console.log(sum);
let percentage=(sum*100)/300;
console.log(percentage);
let num=4567;
num=num%10;

console.log(num);
let num1=4567;
num1= Math.floor(num1/10);
num1= Math.floor(num1/10);
num1= Math.floor(num1/10);


console.log(num1);

