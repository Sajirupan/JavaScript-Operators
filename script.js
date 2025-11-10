// 1.Arithmetic Operators

let z = 10, y = 3;

console.log(z + y);  // 13 (Addition)
console.log(z - y);  // 7 (Subtraction)
console.log(z * y);  // 30 (Multiplication)
console.log(z / y);  // 3.333... (Division)
console.log(z % y);  // 1 (Modulus/Remainder)
console.log(z ** y); // 1000 (Exponentiation)

// Increment/Decrement
let d = 5;
console.log(d++); // 5 (Post-increment)
console.log(++d); // 7 (Pre-increment)

let e = 8;
console.log(e--); // 8 (Post-decrement)
console.log(--e); // 6 (Pre-decrement)


// 2.Assignment Operators

let x = 10;  // Simple assignment

console.log(x += 5);  // x = x + 5 → 15
console.log(x -= 3);  // x = x - 3 → 12
console.log(x *= 2);  // x = x * 2 → 24
console.log(x /= 4);  // x = x / 4 → 6
console.log(x %= 4);  // x = x % 4 → 2
console.log(x **= 3); // x = x ** 3 → 8


// 3.Comparison Operators

let a = 5, b = 10, c = 5;

console.log(a == c);   // true (Equal value)
console.log(a === c);  // true (Equal value and type)
console.log(a != b);   // true (Not equal)
console.log(a !== c);  // false (Not equal value or type)
console.log(a < b);    // true (Less than)
console.log(a > b);    // false (Greater than)
console.log(a <= 5);   // true (Less than or equal)
console.log(b >= 10);  // true (Greater than or equal)


// 4.Logical Operators

let isAdult = true;
let hasLicense = false;
let AGE = 25;

// AND (&&) - both conditions must be true
console.log(isAdult && hasLicense); // false

// OR (||) - at least one condition must be true
console.log(isAdult || hasLicense); // true

// NOT (!) - inverts the boolean value
console.log(!isAdult); // false

// Complex conditions
console.log(AGE  >= 18 && AGE  <= 65); // true
console.log(AGE  < 18 || AGE > 65);   // false



// 5.Conditional Operators

let Age = 20;
let canVote = Age >= 18 ? "Yes" : "No";
console.log(canVote); // "Yes"

// Multiple conditions
let score = 85;
let Grade = score >= 90 ? "A" : 
            score >= 80 ? "B" : 
            score >= 70 ? "C" : "F";
console.log(Grade); // "B"


// 6.Type Operators

let name = "Kapi";
let age = 30;
let isStudent = true;
let person = {name: "Kapi", age: 30};

console.log(typeof name);      // "string"
console.log(typeof age);       // "number"
console.log(typeof isStudent); // "boolean"
console.log(typeof person);    // "object"
console.log(typeof undefined); // "undefined"

// instanceof - checks if object is instance of a class
let now = new Date();
console.log(now instanceof Date); // true


// 7.Condition Statements

// 01.if-else Statement


let temperature = 25;

if (temperature > 30) {
    console.log("It's hot outside");
} else if (temperature > 20) {
    console.log("It's warm outside");
} else if (temperature > 10) {
    console.log("It's cool outside");
} else {
    console.log("It's cold outside");
}
// Output: "It's warm outside"

// 02.switch Statement

let day = "Monday";
let message;

switch (day) {
    case "Monday":
        message = "Start of work week";
        break;
    case "Friday":
        message = "Weekend is coming!";
        break;
    case "Saturday":
    case "Sunday":
        message = "Weekend!";
        break;
    default:
        message = "Regular weekday";
}
console.log(message); // "Start of work week"


// 03.Practical Examples

// User authentication example
let username = "admin";
let password = "12345";
let isLoggedIn = false;

if (username === "admin" && password === "12345") {
    isLoggedIn = true;
    console.log("Login successful!");
} else {
    console.log("Invalid credentials!");
}

// Grade calculator
let marks = 78;
let grade;

if (marks >= 90) grade = "A";
else if (marks >= 80) grade = "B";
else if (marks >= 70) grade = "C";
else if (marks >= 60) grade = "D";
else grade = "F";

console.log(`Marks: ${marks}, Grade: ${grade}`);

// Shopping cart discount
let cartTotal = 150;
let discount = cartTotal > 100 ? cartTotal * 0.1 : 0;
let finalAmount = cartTotal - discount;

console.log(`Total: $${cartTotal}`);
console.log(`Discount: $${discount}`);
console.log(`Final Amount: $${finalAmount}`);