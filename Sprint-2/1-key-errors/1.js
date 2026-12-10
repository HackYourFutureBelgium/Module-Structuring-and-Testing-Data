// Predict and explain first...

// Why will an error occur when this program runs?
// =============> write your prediction here:I think there will be an error because decimalNumber is created two times.

// Try playing computer with the example to work out what is going on

function convertToPercentage(decimalNumber) {
  
  const percentage = `${decimalNumber * 100}%`;

  return percentage;
}

console.log(convertToPercentage(0.5));

// =============> write your explanation here:decimalNumber is created two times, on line 8 and line 9.

// Finally, correct the code to fix the problem
// =============> write your new code here:I removed line 9 and changed line 15.
