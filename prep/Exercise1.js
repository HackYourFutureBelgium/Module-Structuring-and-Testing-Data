const startDay = 1;
const endDay = 7;
const randomDay = Math.floor(Math.random() * (endDay - startDay + 1)) + startDay;
console.log(`Your lucky day number is: ${randomDay}`);
//what does Math.random() return? It returns a random number between 0 and 1 but never including 1.
//what does Math.floor() do? Why do we need it here? Math.floor() rounds a number down to the nearest integer. We need it here to ensure that the random day number is a whole number between 1 and 7, inclusive.
//what does the expression (endDay - startDay + 1) represent? It represents the range of possible values for the random day number, which is 7 in this case (from 1 to 7 inclusive).
//Why do we need to add 1 to the expression (endDay - startDay)? We add 1 to include the endDay in the range of possible values, ensuring that the random number can be any integer from startDay to endDay, inclusive.
//what range of numbers can randomDay take? The variable randomDay can take any integer value from 1 to 7, inclusive.
//what pattern do you notice? The pattern I notice is that the code is generating a random integer within a specified range (from startDay to endDay) and then logging that value to the console. The use of Math.random() and Math.floor() together allows for the creation of a random whole number within the defined limits.
//how could we modify this program to randomly pick a month (1-12) or a dice roll(1-6)? To modify this program to randomly pick a month, we could change the startDay and endDay variables to represent the range of months (1 to 12). For a dice roll, we would set startDay to 1 and endDay to 6. The rest of the code would remain the same, as it already handles generating a random integer within the specified range.
//what do you think will happen if you remove the +startDay? If you remove the +startDay from the expression, the randomDay variable will always be a number between 0 and (endDay - startDay), which in this case would be between 0 and 6. This means that the randomDay could potentially be 0, which is not a valid day number in this context. By adding +startDay, we ensure that the randomDay is always within the desired range of 1 to 7.
//what is the purpose of using template literals in this code? The purpose of using template literals in this code is to easily embed the value of the randomDay variable into a string for output. Template literals allow for more readable and convenient string interpolation compared to traditional string concatenation methods.
let dayName;
if (randomDay === 1) {dayName = "Monday";}
else if (randomDay === 2) {dayName = "Tuesday";}
else if (randomDay === 3) {dayName = "Wednesday";}
else if (randomDay === 4) {dayName = "Thursday";}
else if (randomDay === 5) {dayName = "Friday";}
else if (randomDay === 6) {dayName = "Saturday";}
else if (randomDay === 7) {dayName = "Sunday";} 
console.log(`Your lucky day is ${dayName}`);

const fileName = "mydocument.pdf";
const documentName = fileName.split(".")[0];
const extension = fileName.split(".")[1];
console.log(`Your file name is ${documentName} and the extension is ${extension}`);


const totalSecondsCoded = 9365; // total time spent coding in seconds

const remainingSeconds = totalSecondsCoded % 60;
const totalMinutes = (totalSecondsCoded - remainingSeconds) / 60;

const remainingMinutes = totalMinutes % 60;
const totalHours = (totalMinutes - remainingMinutes) / 60;

const codingTimeFormatted = `${totalHours}h ${remainingMinutes}m ${remainingSeconds}s`;
console.log(codingTimeFormatted);