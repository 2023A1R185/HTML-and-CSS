
// Question 1: Message Callback


function showMessage(callback) {
  callback();
}

showMessage(() => {
  console.log("Welcome to JavaScript Callback Functions!");
});



// Question 2: Calculation Callback


function calculate(num1, num2, callback) {
  callback(num1, num2);
}

// Named callback for Addition
function additionCallback(a, b) {
  console.log("Addition =", a + b);
}

calculate(10, 5, additionCallback);

// Anonymous callback for Multiplication
calculate(10, 5, function (a, b) {
  console.log("Multiplication =", a * b);
});

// Arrow callback for Subtraction
calculate(10, 5, (a, b) => {
  console.log("Subtraction =", a - b);
});



// Question 3: Number Checker


function checkNumber(number, callback) {
  callback(number);
}

checkNumber(12, (num) => {
  if (num % 2 === 0) {
    console.log(num + " is Even");
  } else {
    console.log(num + " is Odd");
  }
});



// Question 4: Arrow Function Practice


// Return a student name
const getStudentName = () => "Kushal";

// Add two numbers
const addTwoNumbers = (a, b) => a + b;

// Check whether a number is greater than 50
const isGreaterThan50 = (num) => num > 50;

// Return an object containing a name and age
const getStudentDetails = () => ({
  name: "Kushal",
  age: 20,
});

// Print a welcome message
const printWelcome = () => console.log("Welcome to JavaScript!");

console.log("Student Name:", getStudentName());
console.log("Sum:", addTwoNumbers(15, 25));
console.log("Greater than 50:", isGreaterThan50(60));
console.log("Student Details:", getStudentDetails());
printWelcome();



// Question 5: forEach Practice


const numberArray = [5, 10, 15, 20, 25];

// Print every number
console.log("Numbers:");
numberArray.forEach((num) => {
  console.log(num);
});

// Print whether every number is even or odd
console.log("Even/Odd:");
numberArray.forEach((num) => {
  if (num % 2 === 0) {
    console.log(num + " is Even");
  } else {
    console.log(num + " is Odd");
  }
});

// Print the square of every number
console.log("Squares:");
numberArray.forEach((num) => {
  console.log("Square of " + num + " = " + num * num);
});

// Print the item along with its index
console.log("Index and Value:");
numberArray.forEach((num, index) => {
  console.log("Index: " + index + ", Value: " + num);
});
