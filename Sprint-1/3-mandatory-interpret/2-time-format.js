const movieLength = 8784; // length of movie in seconds

const remainingSeconds = movieLength % 60;
const totalMinutes = (movieLength - remainingSeconds) / 60;

const remainingMinutes = totalMinutes % 60;
const totalHours = (totalMinutes - remainingMinutes) / 60;

const result = `${totalHours}:${remainingMinutes}:${remainingSeconds}`;
console.log(result);

// For the piece of code above, read the code and then answer the following questions

// a) How many variable declarations are there in this program?
// a) There are 6 variable declarations: lines 1, 3, 4, 6, 7 and 9.
// b) How many function calls are there?
// b) There is 1 function call: console.log on line 10.
// c) Using documentation, explain what the expression movieLength % 60 represents
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Arithmetic_Operators
// c) % gives the remainder of a division. movieLength % 60 gives the seconds left after taking out the full minutes (24).
// d) Interpret line 4, what does the expression assigned to totalMinutes mean?
// d) It removes the leftover seconds and divides by 60, so it gives the total number of full minutes (146).
// e) What do you think the variable result represents? Can you think of a better name for this variable?
// e) result is the movie length in hours:minutes:seconds. A better name could be formattedTime.
// f) Try experimenting with different values of movieLength. Will this code work for all values of movieLength? Explain your answer
// f) It works for positive whole numbers. But it does not add zeros, for example 3661 gives "1:1:1" instead of "01:01:01".
