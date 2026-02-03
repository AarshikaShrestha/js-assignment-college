// Question 1:
// Check if a number is positive or negative using if/else
let number = -5;

if (number > 0) {
    console.log("The number is positive.");
} else if (number < 0) {
    console.log("The number is negative.");
} else {
    console.log("The number is zero.");
}
  
// Question 2:
// Check if a user is eligible to vote (18 or older)
let age = 20;

if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}

// Question 3:
// Determine the day of the week using switch case
// (1 = Sunday, 7 = Saturday)
let dayNumber = 5;

switch (dayNumber) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid day number");
}

// Question 4:
// Check if a string is longer than 10 characters
let inputString = "Hello, World!";

if (inputString.length > 10) {
    console.log("The string is longer than 10 characters.");
} else {
    console.log("The string is 10 characters or shorter.");
}

// Question 5:
// Determine grade based on exam score (0–100)
let score = 78;
let grade;

if (score >= 90) {
    grade = "A";
} else if (score >= 80) {
    grade = "B";
} else if (score >= 70) {
    grade = "C";
} else if (score >= 60) {
    grade = "D";
} else {
    grade = "F";
}

console.log("Grade:", grade);

// Question 6:
// Get number of days in a month using switch case
function getDaysInMonth(monthNumber) {
    switch (monthNumber) {
        case 2:
            return 28;
        case 4:
        case 6:
        case 9:
        case 11:
            return 30;
        default:
            return 31;
    }
}

console.log("Days in month:", getDaysInMonth(7));

// Question 7:
// Check if a year is a leap year
let year = 2024;

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log(year + " is a leap year.");
} else {
    console.log(year + " is not a leap year.");
}


// Question 8:
// Check if a variable is an array using if/else
let data = [1, 2, 3];

if (Array.isArray(data)) {
    console.log("The variable is an array.");
} else {
    console.log("The variable is not an array.");
}


// Question 9:
// Calculate discount using switch case
// Less than 100 → 5%
// 100 or more → 10%
function calculateDiscount(purchaseAmount) {
    switch (true) {
        case purchaseAmount < 100:
            return purchaseAmount * 0.05;
        default:
            return purchaseAmount * 0.10;
    }
}

console.log("Discount:", calculateDiscount(120));

// Question 10:
// Determine the type of a variable using if/else
function getType(variable) {
    if (typeof variable === "string") {
        return "string";
    } else if (typeof variable === "number") {
        return "number";
    } else if (typeof variable === "boolean") {
        return "boolean";
    } else if (typeof variable === "undefined") {
        return "undefined";
    } else if (typeof variable === "object") {
        if (variable === null) {
            return "null";
        } else {
            return "object";
        }
    } else {
        return "unknown";
    }
}

console.log("Type:", getType("Hello"));
