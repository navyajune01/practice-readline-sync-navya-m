// Import the readline-sync module
const readline = require('readline-sync');

// Step 1: Ask for the user's name
let userName = readline.question("What is your name? ");
console.log(`\nWelcome, ${userName}! Let's start the quiz on JavaScript Values, Data Types, and Operations.\n`);

// Step 2: Ask 5 questions
let q1 = readline.question("1. What data type is the value: \"Hello, world!\"? ");
let q2 = readline.question("2. What is the result of 5 + \"5\" in JavaScript? ");
let q3 = readline.question("3. What keyword represents an absence of value in JavaScript (null or undefined)? ");
let q4 = readline.question("4. Is `false` a truthy or falsy value? ");
let q5 = readline.questionInt("5. Enter a number: What is 10 divided by your number? ");

// Step 3: Calculate result for question 5
let resultQ5 = 10 / q5;

// Step 4: Print the answers back to the user
console.log("\nThanks for your answers! Here's a summary:");
console.log(`1. You answered: ${q1}`);
console.log(`2. You answered: ${q2}`);
console.log(`3. You answered: ${q3}`);
console.log(`4. You answered: ${q4}`);
console.log(`5. You entered: ${q5} → 10 / ${q5} = ${resultQ5}`);