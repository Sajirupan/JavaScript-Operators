// TASKS

 // Student marks
let mark1 = 80;
let mark2 = 65;
let mark3 = 75;
let mark4 = 70;

// Total and average calculation using arithmetic operators
let total = mark1 + mark2 + mark3 + mark4;
let average = total / 4;

// Pass/Fail decision using comparison & logical operators
let isPass = (average >= 50) && (mark1 >= 35 && mark2 >= 35 && mark3 >= 35 && mark4 >= 35);

// Print result
console.log("Average Mark: " + average);
console.log("Result: " + (isPass ? "Pass" : "Fail"));

// Feedback using if-else
if (average >= 75) {
    console.log('Feedback: "Excellent!"');
} else if (average >= 60) {
    console.log('Feedback: "Good Job!"');
} else if (average >= 50) {
    console.log('Feedback: "Work Hard!"');
} else {
    console.log('Feedback: "Needs Improvement"');
}


// QUEASTIONS

// 1. Compare two student scores (ternary operator)
let s1 = 75;
let s2 = 82;
let result = (s1 > s2) ? "Student 1 Passed" : "Student 2 Passed";
console.log(result);

// 2. Loan eligibility (logical operators &&, ||)
let income = 45000;
let age = 25;
let eligibility = (income >= 30000 && age >= 21) ? "Eligible" : "Not Eligible";
console.log(eligibility);

// 3. Nullish coalescing operator (??)
let username = null;
let finalName = username ?? "DefaultUser";
console.log(finalName);

// 4. Optional chaining (?.)
let student = {
    details: { name: "Saji" },
    address: { city: "Colombo" }
};
console.log(student.address?.city);
console.log(student.details?.name);

// 5. Grading system using if…else (A/B/C/D/F)
let mark = 72;
let grade;
if (mark >= 80) grade = "A";
else if (mark >= 70) grade = "B";
else if (mark >= 60) grade = "C";
else if (mark >= 50) grade = "D";
else grade = "F";
console.log("Grade:", grade);

// 6. Evaluate multiple expressions and log result + type
let a = 10 + 5;
let b = 10 * 2;
let c = true && false;
console.log(a, typeof a);
console.log(b, typeof b);
console.log(c, typeof c);
