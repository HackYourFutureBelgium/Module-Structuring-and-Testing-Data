// Predict and explain first...

// Predict the output of the following code:
// =============> Write your prediction here: It will show 3 for all three numbers.

const num = 103;

function getLastDigit(num) {
  return num.toString().slice(-1);
}

console.log(`The last digit of 42 is ${getLastDigit(42)}`);
console.log(`The last digit of 105 is ${getLastDigit(105)}`);
console.log(`The last digit of 806 is ${getLastDigit(806)}`);

// Now run the code and compare the output to your prediction
// =============> write the output here: The last digit of 42 is 3, The last digit of 105 is 3, The last digit of 806 is 3
// Explain why the output is the way it is
// =============> write your explanation here: The brackets in getLastDigit() are empty, so the function always uses num = 103 from line 6. The last digit of 103 is 3.
// Finally, correct the code to fix the problem
// =============> write your new code here: I put num inside the brackets on line 8: function getLastDigit(num) {

// This program should tell the user the last digit of each number.
// Explain why getLastDigit is not working properly - correct the problem
