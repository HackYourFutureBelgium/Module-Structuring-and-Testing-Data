const minimum = 1;
const maximum = 100;

const num = Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;

// In this exercise, you will need to work out what num represents?
// Try breaking down the expression and using documentation to explain what it means
// It will help to think about the order in which expressions are evaluated
// Try logging the value of num and running the program several times to build an idea of what the program is doing
// num is a variable that stores a random integer between the minimum and maximum values in this case 1 and 100.
// the math.floor() method rounds a number down to the nearest integer, and the math.random() method generates a random number between 0 (inclusive) and 1 (exclusive). The expression (maximum - minimum + 1) calculates the range of possible values, and adding minimum shifts the range to start at the minimum value.
console.log(num);
