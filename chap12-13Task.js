// let char = prompt("Enter a single character (number or letter):");
// let ascii = char.charCodeAt(0);

// if (ascii >= 48 && ascii <= 57) {
//     console.log(char + " is a number.");
// } else if (ascii >= 65 && ascii <= 90) {
//     console.log(char + " is an uppercase letter.");
// } else if (ascii >= 97 && ascii <= 122) {
//     console.log(char + " is a lowercase letter.");
// } else {
//     console.log(char + " is a special character or invalid input.");
// }

// let num1 = parseInt(prompt("Enter the first integer:"));
// let num2 = parseInt(prompt("Enter the second integer:"));

// if (num1 > num2) {
//     console.log(num1 + " is larger than " + num2);
// } else if (num2 > num1) {
//     console.log(num2 + " is larger than " + num1);
// } else if (num1 === num2) {
//     console.log("Both integers are equal.");
// } else {
//     console.log("Invalid input. Please enter valid integers.");
// }


// let number = Number(prompt("Enter a number:"));

// if (number > 0) {
//     console.log("The number is positive.");
// } else if (number < 0) {
//     console.log("The number is negative.");
// } else if (number === 0) {
//     console.log("The number is zero.");
// } else {
//     console.log("Invalid input. Please enter a valid number.");
// }



// function isVowel(char) {
//     if (char.length !== 1) {
//         return false; // Ensures input is a single character
//     }
    
//     let lowerChar = char.toLowerCase();
    
//     if (lowerChar === 'a' || lowerChar === 'e' || lowerChar === 'i' || lowerChar === 'o' || lowerChar === 'u') {
//         return true;
//     } else {
//         return false;
//     }
// }

// let inputChar = prompt("Enter a single character:");
// console.log(isVowel(inputChar));



// let correctPassword = "MySecretPassword123";
// let userPassword = prompt("Please enter your password:");


// if (userPassword === "" || userPassword === null) {
//     alert("Please enter your password");
// } else if (userPassword === correctPassword) {
//     alert("Correct! The password you entered matches the original password");
// } else {
//     alert("Incorrect password");
// }


// var greeting;
// var hour = 13;

// if (hour < 18) {
//     greeting = "Good day";
// } else {
//     greeting = "Good evening";
// }


// let time = parseInt(prompt("Enter time in 24-hour format (e.g., 1900 for 7pm):"));

// if (time >= 0 && time < 1200) {
//     console.log("Good morning!");
// } else if (time >= 1200 && time < 1700) {
//     console.log("Good afternoon!");
// } else if (time >= 1700 && time < 2100) {
//     console.log("Good evening!");
// } else if (time >= 2100 && time <= 2359) {
//     console.log("Good night!");
// } else {
//     console.log("Invalid time format. Please enter a value between 0000 and 2359.");
// }