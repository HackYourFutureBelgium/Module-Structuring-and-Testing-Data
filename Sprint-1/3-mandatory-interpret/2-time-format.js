const movieLength = 8784; // length of movie in seconds

const remainingSeconds = movieLength % 60;
const totalMinutes = (movieLength - remainingSeconds) / 60;

const remainingMinutes = totalMinutes % 60;
const totalHours = (totalMinutes - remainingMinutes) / 60;

const result = `${totalHours}:${remainingMinutes}:${remainingSeconds}`;
console.log(result);

// For the piece of code above, read the code and then answer the following questions

// a) How many variable declarations are there in this program?
// There are 6 variable declarations:
// Line 1: const movieLength = 8784;
// Line 3: const remainingSeconds = movieLength % 60;
// Line 4: const totalMinutes = (movieLength - remainingSeconds) / 60;
// Line 6: const remainingMinutes = totalMinutes % 60;
// Line 7: const totalHours = (totalMinutes - remainingMinutes) / 60;
// Line 9: const result = ${totalHours}:${remainingMinutes}:${remainingSeconds};

// b) How many function calls are there?
// There is 1 function call.
// Line 10: console.log(result);

// c) Using documentation, explain what the expression movieLength % 60 represents
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Arithmetic_Operators
// The expression movieLength % 60 is using the modulus operator (%) to calculate the remainder of the division of movieLength by 60.
// In this case, it is used to find the remaining seconds after converting the total movie length from seconds to minutes.
// Since there are 60 seconds in a minute, this expression gives us the number of seconds that do not make up a full minute in the movie length.

// d) Interpret line 4, what does the expression assigned to totalMinutes mean?
// The expression assigned to totalMinutes is calculating the total number of minutes in the movie length by first subtracting the remaining seconds from the total movie length (movieLength - remainingSeconds) and then dividing that result by 60.

// e) What do you think the variable result represents? Can you think of a better name for this variable?
// The variable result represents the formatted string of the movie length in hours, minutes, and seconds (HH:MM:SS).
// A better name for this variable could be formattedMovieLength or movieDurationFormatted, as it more clearly describes the purpose of the variable.

// f) Try experimenting with different values of movieLength. Will this code work for all values of movieLength? Explain your answer
// The code will work for all non-negative integer values of movieLength, as it correctly calculates the hours, minutes, and seconds based on the total length in seconds.
// However, if movieLength is negative or not an integer, the calculations may not produce meaningful results.
// For example, a negative value would not make sense in the context of a movie length, and a non-integer value could lead to unexpected behavior when performing arithmetic operations.
// Therefore, it is important to ensure that movieLength is a non-negative integer for the code to function as intended.
