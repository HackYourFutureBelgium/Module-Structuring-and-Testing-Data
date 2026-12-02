// Currently trying to print the string "I was born in Bolton" but it isn't working...
// what's the error ?
const cityOfBirth = "Bolton";
console.log(`I was born in ${cityOfBirth}`);
// The error happened because console.log used cityOfBirth before it was created. I moved the const line above console.log.