
// Predict and explain first BEFORE you run any code...

// this function should square any number but instead we're going to get an error

// Error because using a number as a parameter

function square(3) {
    return num * num;
}

// SyntaxError: Unexpected number

// The error occurs because the parameter name in the function definition is a number (3), which is not valid syntax. 
// Function parameters must be valid identifiers (variable names), not literal values like numbers.

// Finally, correct the code to fix the problem

// Fixed code:
function square(num) {
    return num * num;
}


