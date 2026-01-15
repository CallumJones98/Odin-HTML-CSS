var num_one = 150;
var num_two = 15;

console.log(num_one + num_two);

var a = 10;
console.log(a);

// reassign a
a = 27;
console.log(a);

var b = 7 * a;
console.log(b);

// Declare a const variable

const max = 57;
const actual = max - 13;
const percentage = actual / max;

console.log(percentage);

// Strings
const string = "The revolution will be televised.";
console.log(string);

const name = "Chris";
const greeting = `Hello ${name}`;
console.log(greeting);

// Concatenation
const greeting2 = "Hello";
const name2 = "Bob";
console.log(greeting2 + ", " + name2); // 'Hello, Bob'

// Embedded Concatenation
const greeting3 = "Howdy";
const name3 = "Ramesh";
console.log(`${greeting3}, ${name3}`);

// Expressions in string
const song = "Fight the Youth";
const score = 9;
const highestScore = 10;
const output = `I like the song ${song}. I gave it a score of ${
  (score / highestScore) * 100
}%.`;
console.log(output);

// Numbers vs Strings
const coolBandName = "Front ";
const number = 242;
console.log(coolBandName + number); // "Front 242"

// Converts string into a number (if possible)
const myString = "123";
const myNum = Number(myString);
console.log(typeof myNum);

// Converts to string (is possible)
const myNum2 = 123;
const myString2 = String(myNum2);
console.log(typeof myString2);

// Extracting string characters
let text = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let length = text.length;
console.log(length);

var text_two = "Hello World";
var char = text_two.charAt(0);
console.log(char);

var code_point = text_two.codePointAt(0);
console.log(code_point);

// string concat() method
var text_v1 = "Hello";
var text_v2 = "World!";
var combined_text = text_v1.concat(" ", text_v2);
console.log(combined_text);

// Slicing string
var sliced_name = "Jason";
var letter = sliced_name[2]; // Should return s
console.log(letter);

var a = "Apple, Banana, Kiwi";
var part_a = a.slice(0, 5); // Should return just Apple
console.log(part_a);

// Converting to upper and lower case
var base = "Hello World!";
var upper_base = base.toUpperCase();
var lower_base = base.toLowerCase();
console.log(upper_base, lower_base);

// Trim white space from string
var to_trim = "    Hello World! "; // trim only from start = trimStart() or from end only is trimEnd()
var trimmed_text = to_trim.trim();
console.log(trimmed_text);

// Pad start
var hour = "5";
var formatted_time = hour.padStart(2, "0");
console.log(formatted_time); // return 05

// pad with int
var hour = 5;
var hour_to_string = hour.toString();
var formatted_time = hour_to_string.padStart(2, "0");
console.log(formatted_time);

// Can also pad end which will add elements to the end of a string

// String repeat()
var repeated = "Hello! ";
var to_repeat = repeated.repeat(4);
console.log(to_repeat);

// Replace string
var to_replace = "Hello my name is Josh!";
var new_text = to_replace.replace("Josh", "Adam");
console.log(new_text);

// Convert string into an array
var string_split = "Hello my name is Callum";
console.log(string_split.split(" ")); // split into array = ['Hello', 'my', 'name', 'is', 'Callum']

// Logical operators
result = a || b; // || represents OR

if (1 || 0) {
  // works just like if( true || false )
  alert("truthy!");
}

// OR operator
let hour_new_new = 9;

if (hour_new_new < 10 || hour_new_new > 18) {
  alert("The office is closed.");
}

// AND operator (&&)
let hour_new = 12;
let minute = 30;

if (hour_new == 12 && minute == 30) {
  alert("The time is 12:30");
}

// If condition
var test_age = 17;
if (test_age >= 14 && test_age <= 90);

const temp = 20;
if (temp >= 20 && temp <= 30) {
  console.log("The weather is good today!");
} else {
  console.log("The weather is bad today!");
}
