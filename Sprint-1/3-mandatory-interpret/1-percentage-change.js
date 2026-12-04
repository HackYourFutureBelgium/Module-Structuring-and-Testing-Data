let carPrice = "10,000";
let priceAfterOneYear = "8,543";

carPrice = Number(carPrice.replaceAll(",", ""));
priceAfterOneYear = Number(priceAfterOneYear.replaceAll(",", ""));

const priceDifference = carPrice - priceAfterOneYear;
const percentageChange = (priceDifference / carPrice) * 100;

console.log(`The percentage change is ${percentageChange}`);

// Read the code and then answer the questions below

// a) How many function calls are there in this file? Write down all the lines where a function call is made
// There are 5 function calls in this file. The lines where function calls are made are:
// Line 4: carPrice.replaceAll(",", "")
// Line 4: Number(carPrice.replaceAll(",", ""))
// Line 5: priceAfterOneYear.replaceAll(",", "")
// Line 5: Number(priceAfterOneYear.replaceAll(",", ""))
// Line 10: console.log(`The percentage change is ${percentageChange}`)

// b) Run the code and identify the line where the error is coming from - why is this error occurring? How can you fix this problem?
// The error is occurring on line 5: priceAfterOneYear = Number(priceAfterOneYear.replaceAll("," "")).
// The error is due to a missing comma in the replaceAll method. It should be priceAfterOneYear.replaceAll(",", "").
// To fix this problem, add the missing comma so that the line reads: priceAfterOneYear = Number(priceAfterOneYear.replaceAll(",", "")).

// c) Identify all the lines that are variable reassignment statements
// There are 2 variable reassignment statements:
// Line 4: carPrice = Number(carPrice.replaceAll(",", ""));
// Line 5: priceAfterOneYear = Number(priceAfterOneYear.replaceAll(",", ""));

// d) Identify all the lines that are variable declarations
// There are 2 variable declarations:
// Line 1: let carPrice = "10,000";
// Line 2: let priceAfterOneYear = "8,543";

// e) Describe what the expression Number(carPrice.replaceAll(",","")) is doing - what is the purpose of this expression?
// The expression Number(carPrice.replaceAll(",", "")) is first using the replaceAll method to remove all commas from the string value of carPrice.
// Then converts it from a formatted string (e.g., "10,000") to a plain numeric string (e.g., "10000"). Then, the Number function converts this numeric string into an actual number type.
// The purpose is to convert the formatted string representation of the car price into a numerical value that can be used for calculations.
