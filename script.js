// 1. Write a JavaScript statement that reverses a string supplied to it.
const word = "Hello";
const wordArray = [...word];
console.log(wordArray); //outputs: [H, e, l, l, o]

const reversedArray = wordArray.reverse();
console.log(reversedArray); // [o, l, l, e, H]

const reversedWord = reversedArray.join("");
console.log(reversedWord); //outputs: olleH

// 2. Write short notes on the following data types and give 3 methods that can be used with them:
// a. String data type
const stringMeaning =
  "A string is a data type that comprises of characters and must be enclosed in a single quote or double quote to be recognised as one.";

const name = "Daniella";

const stringMethod1 = name.toUpperCase();
console.log(stringMethod1); //DANIELLA

const stringMethod2 = name.toLowerCase();
console.log(stringMethod2); //daniella

const stringMethod3 = name.charAt(5);
console.log(stringMethod3); //l

// b. Number data type
const numberMeaning =
  "A number is a data type that comprises of digits. It is generalistic of float, double, etc. In javascript, they are all referred to as numbers.";

const favNumber = 3.14159;

const numberMethod1 = favNumber.toFixed(2)
console.log(numberMethod1); //output: 3.14

const numberMethod2 = favNumber.toString()
console.log(numberMethod2); //output: "3.14159"

const numberMethod3 = favNumber.toPrecision(2)
 console.log(numberMethod3); //output: 3.1

// 3
const comment = (grade) => {
  if (grade < 0 || grade > 100) {
    return "Invalid score";
  } else if (grade >= 70) {
    return "Excellent";
  } else if (grade >= 60) {
    return "Very good";
  } else if (grade >= 50) {
    return "Good"
  } else if (grade >= 40) {
    return "Poor";
  } else {
    return "Very Poor";
  }
};
console.log(comment(50))