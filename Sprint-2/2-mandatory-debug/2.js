// Predict and explain first...

// Predict the output of the following code:
// The program will output the same last digit (3) in all three lines.

// const num = 103;

// function getLastDigit() {
//  return num.toString().slice(-1);
//}

// console.log(`The last digit of 42 is ${getLastDigit(42)}`);
// console.log(`The last digit of 105 is ${getLastDigit(105)}`);
// console.log(`The last digit of 806 is ${getLastDigit(806)}`);

// Now run the code and compare the output to your prediction
// The last digit of 42 is 3
// The last digit of 105 is 3
// The last digit of 806 is 3

// Explain why the output is the way it is
// Because the function uses the global variable num, which is set to 103.
// It does not use the numbers passed into the function calls.

// Finally, correct the code to fix the problem
// Fixed code:

function getLastDigit(num) {
  return num.toString().slice(-1);
}

console.log(`The last digit of 42 is ${getLastDigit(42)}`);
console.log(`The last digit of 105 is ${getLastDigit(105)}`);
console.log(`The last digit of 806 is ${getLastDigit(806)}`);

// This program should tell the user the last digit of each number.
// Explain why getLastDigit is not working properly - correct the problem
// The function doesn't have a parameter. It ignores that argument and uses the global variable num instead.
