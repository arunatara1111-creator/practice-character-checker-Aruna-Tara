const readlineSync = require('readline-sync');

// Prompt user for a string
let str = readlineSync.question("Enter a string: ");

// Prompt user for an index
let index = readlineSync.question("Enter an index number: ");

// Convert index to a number
index = Number(index);

// Access character using bracket notation
let char = str[index];

// Print the character
if (index < 0 || index >= str.length) {
    console.log("Invalid index!");
  } else {
    console.log("Character:", str[index]);
  }