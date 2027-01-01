// 1. Lowercase Name
function lowercaseName(name) {
  return name.toLowerCase();
}
console.log(lowercaseName("AHMED")); // ahmed

// 2. Uppercase Shouting
function shout(text) {
  return text.toUpperCase();
}
console.log(shout("hello")); // HELLO

// 3. Count Characters (spaces are counted too)
function countCharacters(text) {
  return text.length;
}
console.log(countCharacters("JavaScript")); // 10

// 4. First Character
function firstCharacter(text) {
  return text.charAt(0);
}
console.log(firstCharacter("Computer")); // C

// 5. Last Character
function lastCharacter(text) {
  return text.charAt(text.length - 1);
}
console.log(lastCharacter("Computer")); // r

// 6. Find Position of Word (returns -1 if not found)
function findApple(sentence) {
  return sentence.indexOf("apple");
}
console.log(findApple("I like apple juice")); // 7

// 7. Extract First Word
function firstWord(sentence) {
  const space = sentence.indexOf(" ");
  if (space === -1) {
    return sentence; // only one word
  }
  return sentence.slice(0, space);
}
console.log(firstWord("Learning is fun")); // Learning

// 8. Replace a Word (replaces only the first match)
function replaceBad(sentence) {
  return sentence.replace("bad", "good");
}
console.log(replaceBad("This is a bad idea")); // This is a good idea

// 9. Replace All Vowels
function hideVowels(text) {
  return text.replaceAll(/[aeiou]/gi, "*"); // g = all, i = any case
}
console.log(hideVowels("Education")); // *d*c*t**n

// 10. Split Sentence into Words
function splitWords(sentence) {
  return sentence.split(" ");
}
console.log(splitWords("I love coding")); // ['I', 'love', 'coding']

// 11. Capitalize First Letter
function capitalizeFirst(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
console.log(capitalizeFirst("pakistan")); // Pakistan

// 12. Find Second Word
function secondWord(sentence) {
  const words = sentence.split(" ");
  return words[1]; // undefined if there is no second word
}
console.log(secondWord("We are students")); 
// **************************************************************


// 1. Round a Number
console.log(Math.round(4.7)); // 5

// 2. Ceil a Decimal
console.log(Math.ceil(5.3)); // 6

// 3. Floor a Decimal
console.log(Math.floor(8.9)); // 8

// 4. Random Number (0 up to, but not including, 1)
function randomNumber() {
  return Math.random();
}
console.log(randomNumber());

// 5. Random Integer (0-9)
function randomDigit() {
  return Math.floor(Math.random() * 10);
}
console.log(randomDigit());

// 6. Random Integer (1-100)
function randomHundred() {
  return Math.floor(Math.random() * 100) + 1;
}
console.log(randomHundred());

// 7. Convert String to Integer
console.log(parseInt("42", 10)); //

// 8. Convert String to Float
console.log(parseFloat("3.14159")); // 

// 9. Round User Input: see round_input.html

// 10. Dice Simulator (1-6)
function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}
console.log(rollDice());

// 11. Temperature Rounding
function roundTemperature(temp) {
  return Math.round(temp);
}
console.log(roundTemperature(36.6)); 