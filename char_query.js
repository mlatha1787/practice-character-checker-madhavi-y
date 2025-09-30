const readline = require('readline-sync');

// Prompt user for a word or phrase
const input = readline.question('Enter a word or phrase: ');

// Prompt user for an index number
const idxRaw = readline.question('Enter an index (0-based) to retrieve the character at that position: ');

// Try to convert the provided index to a number
const index = Number(idxRaw);

if (!Number.isInteger(index)) {
  console.log('\nThat does not look like a valid integer index. Please run the program again and enter a whole number.');
  process.exit(1);
}

// Use bracket notation to access the character
const char = input[index];

if (char === undefined) {
  console.log(`\nIndex ${index} is out of range for the string you provided (length ${input.length}).`);
} else {
  console.log(`\nCharacter at index ${index}: '${char}'`);
}
