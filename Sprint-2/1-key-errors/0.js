// Predict and explain first...
// I predict that the function will produce an error because the variable str is declared twice using let within the same function scope.

// call the function capitalise with a string input
// interpret the error message and figure out why an error is occurring
// SyntaxError: Identifier 'str' has already been declared

// function capitalise(str) {
//  let str = `${str[0].toUpperCase()}${str.slice(1)}`;
//  return str;
//}

// JavaScript does not allow declaration of the same variable twice in the same scope using let.
// To fix the error, we can either rename the second variable or remove the declaration of the second variable and just assign a new value to the existing variable.
// Here's a corrected version of the function:

function capitalise(str) {
  str = `${str[0].toUpperCase()}${str.slice(1)}`;
  return str;
}

console.log(capitalise("hello"));
