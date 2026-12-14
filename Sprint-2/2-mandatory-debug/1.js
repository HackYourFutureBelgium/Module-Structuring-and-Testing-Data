// Predict and explain first...
// Output will be the sum of 10 and 32 is undefined

// function sum(a, b) {
//  return;
//  a + b;
//}

//console.log(`The sum of 10 and 32 is ${sum(10, 32)}`);

// Because of the semicolon after the return statement, the function ended after return.
// The expression a + b is never executed.

// Finally, correct the code to fix the problem
// Fixed code:

function sum(a, b) {
  return a + b;
}

console.log(`The sum of 10 and 32 is ${sum(10, 32)}`);
