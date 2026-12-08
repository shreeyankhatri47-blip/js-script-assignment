
// JavaScript Strings Assignment
// Class Assignment

// Task 1: Store first name, last name and city using const
const firstName = "shreeyan";
const lastName = "khatri";
const city = "Kathmandu";

// Print using concatenation (+)
console.log(firstName + " " + lastName + " lives in " + city + ".");

// Print using template literal
console.log(`${firstName} ${lastName} lives in ${city}.`);


// Task 2: Find the length of full name
const fullName = firstName + " " + lastName;

console.log("Full Name:", fullName);
console.log("Number of characters:", fullName.length);

// Comment: Yes, the space between the first name and last name
// is also counted as one character.


// Task 3: Create strings using different quotation marks
const doubleQuote = "Hello World";
const singleQuote = 'Hello World';
const backtickString = `Hello World`;

console.log(typeof doubleQuote);
console.log(typeof singleQuote);
console.log(typeof backtickString);


// Task 4: Use += to add strings
let message = "Welcome";

message += " to";
message += " Techspire";

console.log(message);


// Task 5: Predict and print the results

// Prediction 1: 105 (string concatenation)
console.log("10" + 5);

// Prediction 2: 5 (subtraction converts the string to a number)
console.log("10" - 5);

// Prediction 3: 15 (Number converts the string into a number)
console.log(Number("10") + 5);

// Comment: The first two results are different because
// the + operator joins strings, while the - operator
// converts numeric strings into numbers and subtracts them.


// Task 6: Student Information Card
const studentName = "shreeyan";
const rollNumber = 19;
const semester = "I";
const college = "Techspire";

console.log(`Name: ${studentName} | Roll No: ${rollNumber} | Semester: ${semester} | College: ${college}`);


// Task 7: Item price and delivery charge
const itemName = "Notebook";
const itemPrice = 150;

console.log(`You bought a ${itemName} for Rs. ${itemPrice}`);
console.log(`Price after delivery: Rs. ${itemPrice + 20}`);


// Bonus: Convert full name into uppercase and lowercase
console.log("Uppercase:", fullName.toUpperCase());
console.log("Lowercase:", fullName.toLowerCase());
