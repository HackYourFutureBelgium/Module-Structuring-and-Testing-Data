function pad(num) {
  return num.toString().padStart(2, "0");
}

function formatTimeDisplay(seconds) {
  const remainingSeconds = seconds % 60;
  const totalMinutes = (seconds - remainingSeconds) / 60;
  const remainingMinutes = totalMinutes % 60;
  const totalHours = (totalMinutes - remainingMinutes) / 60;

  return `${pad(totalHours)}:${pad(remainingMinutes)}:${pad(remainingSeconds)}`;
}

console.log(formatTimeDisplay(61)); // 00:01:01

// You will need to play computer with this example - use the Python Visualiser https://pythontutor.com/visualize.html#mode=edit
// to help you answer these questions

// Questions

// a) When formatTimeDisplay is called how many times will pad be called?
// 3 times, once for each of totalHours, remainingMinutes, and remainingSeconds

// Call formatTimeDisplay with an input of 61, now answer the following:

// b) What is the value assigned to num when pad is called for the first time?
// 0

// c) What is the return value of pad is called for the first time?
// 00

// d) What is the value assigned to num when pad is called for the last time in this program?  Explain your answer
// 1 because the last time pad is called, it is called with the value of remainingSeconds.
// which is 1 when formatTimeDisplay is called with an input of 61.

// e) What is the return value assigned to num when pad is called for the last time in this program?  Explain your answer
// 01 because the last time pad is called, it is called with the value of remainingSeconds.
// which is 1 when formatTimeDisplay is called with an input of 61.
// The pad function pads the number 1 with a leading zero, resulting in "01".
