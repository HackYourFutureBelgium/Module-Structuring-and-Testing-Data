// Predict and explain first...
//  =============> write your prediction here:I think there will be an error because str is created two times.

// call the function capitalise with a string input
// interpret the error message and figure out why an error is occurring

function capitalise(str) {
  str = `${str[0].toUpperCase()}${str.slice(1)}`;
  return str;
}
console.log(capitalise("hello"));
// =============> write your explanation here:str is created two times, on line 7 and line 8.
// =============> write your new code here:I removed let on line 8.
