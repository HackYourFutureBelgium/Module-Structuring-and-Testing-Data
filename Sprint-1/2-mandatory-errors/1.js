// trying to create an age variable and then reassign the value by 1

let age = 33;
age = age + 1;
// The error happened because age was declared with const, and a const variable cannot be changed. I changed const to let.
console.log(age);