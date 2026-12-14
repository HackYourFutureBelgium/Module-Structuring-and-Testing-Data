// Predict and explain first...

// Why will an error occur when this program runs?
// variable decimalNumber is declared twice using const within the same function scope.
// Another problem is that decimalNumber is being accessed outside the function where it was declared.

// Try playing computer with the example to work out what is going on

//function convertToPercentage(decimalNumber) {
//  const decimalNumber = 0.5;
//  const percentage = `${decimalNumber * 100}%`;
// return percentage;
//}

//console.log(decimalNumber);

// Two issues:
// decimalNumber is already declared as a function parameter. Declaring it again using const causes a SyntaxError.
// console.log(decimalNumber) tries to access decimalNumber outside the function.

// Finally, correct the code to fix the problem
// Fixed code:

function convertToPercentage(decimalNumber) {
  const percentage = `${decimalNumber * 100}%`;

  return percentage;
}

console.log(convertToPercentage(0.5));
