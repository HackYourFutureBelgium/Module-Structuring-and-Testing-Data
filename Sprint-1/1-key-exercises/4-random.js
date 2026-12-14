const minimum = 1;
const maximum = 100;

const num = Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
console.log(num);

// In this exercise, you will need to work out what num represents?
// Try breaking down the expression and using documentation to explain what it means
// It will help to think about the order in which expressions are evaluated
// Try logging the value of num and running the program several times to build an idea of what the program is doing

//The variable num represents a random integer between the minimum and maximum values (inclusive).
//The expression is evaluated in the following order:
//First, calculate (maximum - minimum + 1) to determine the number of possible integers in the range. Added 1 because both the minimum and maximum values should be included.
//Then, multiply by Math.random(), which generates a random decimal number between 0 (inclusive) and 1 (exclusive).
//Math.floor() rounds the result down to the nearest whole number, giving us a random integer starting from 0.
//Finally, add the minimum value to shift the range to the desired minimum and maximum values.
//Therefore, the result is a random whole number between the minimum and maximum values, including both endpoints.
