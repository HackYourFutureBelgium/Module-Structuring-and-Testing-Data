// Predict and explain first...

// The program will display two outputs:
// 320
// The result of multiplying 10 and 32 is undefined

// function multiply(a, b) {
//  console.log(a * b);
//}

//console.log(`The result of multiplying 10 and 32 is ${multiply(10, 32)}`);

// 320 because multiply(10, 32) calculates 10 × 32 and prints the result using console.log().
// The result of multiplying 10 and 32 is undefined because the function does not have a return statement.

// Finally, correct the code to fix the problem
//  Fixed code:

function multiply(a, b) {
  return a * b;
}

console.log(`The result of multiplying 10 and 32 is ${multiply(10, 32)}`);
