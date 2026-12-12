// Function to display output on webpage and console

function display(message) {
    console.log(message);
    document.getElementById("output").textContent += message + "\n";
}


// 1. JAVASCRIPT TOKENS

display("===== JAVASCRIPT TOKENS =====");

// Identifiers: studentName, studentAge, marks
// Keywords: let, const, var
// Literals: "Sai", 21, 85
// Operators: =, +, >=
// Separators: ; , ( ) { }

let studentName = "Sai";
let studentAge = 21;
let marks = 85;
const collegeName = "SRGEC";

display("Student Name: " + studentName);
display("Student Age: " + studentAge);
display("College Name: " + collegeName);
display("Marks: " + marks);
display("Total Marks: " + (marks + 5));
display("Passed: " + (marks >= 35));


// 2. VARIABLES

display("\n===== VARIABLES =====");

// var - Reassignment and Redeclaration

var course = "Java";
display("Original Course: " + course);

course = "JavaScript";
display("Reassignment: " + course);

var course = "TypeScript";
display("Redeclaration: " + course);


// let - Reassignment allowed

let rollNo = 101;
display("Original Roll Number: " + rollNo);

rollNo = 102;
display("Reassignment: " + rollNo);

// let rollNo = 103; // Redeclaration not allowed


// const - Reassignment and Redeclaration not allowed

const studentId = 1001;
display("Student ID: " + studentId);

// studentId = 1002; // Reassignment not allowed
// const studentId = 1003; // Redeclaration not allowed


// 3. HOISTING

display("\n===== HOISTING =====");

// var hoisting

display("Before Declaration: " + rollNumber);

var rollNumber = 27;

display("After Declaration: " + rollNumber);


// let hoisting

try {
    display(studentCourse);
} catch (error) {
    display("let: " + error.name);
}

let studentCourse = "Information Technology";

display("After Declaration: " + studentCourse);


// const hoisting

try {
    display(department);
} catch (error) {
    display("const: " + error.name);
}

const department = "IT";

display("After Declaration: " + department);


// 4. DATA TYPES

display("\n===== DATA TYPES =====");

// Number

let age = 21;
display("Number: " + age);
display("Type: " + typeof age);

// String

let name = "Sai";
display("String: " + name);
display("Type: " + typeof name);

// Boolean

let isPassed = true;
display("Boolean: " + isPassed);
display("Type: " + typeof isPassed);

// Undefined

let grade;
display("Undefined: " + grade);
display("Type: " + typeof grade);

// Null

let result = null;
display("Null: " + result);
display("Type: " + typeof result);

// BigInt

let registrationNumber = 12345678901234567890n;
display("BigInt: " + registrationNumber);
display("Type: " + typeof registrationNumber);

// Symbol

let uniqueId = Symbol("StudentID");
display("Symbol: " + String(uniqueId));
display("Type: " + typeof uniqueId);

// Object

let student = {
    name: "Sai",
    age: 21,
    course: "IT",
    marks: 85
};

display("Object: " + JSON.stringify(student));
display("Type: " + typeof student);


// 5. ARRAYS

display("\n===== STUDENT ARRAY =====");

let students = [
    "Sai", "Ram", "Ravi", "Kiran", "Arjun",
    "Vijay", "Suresh", "Mahesh", "Ajay", "Rahul"
];

display("Original Array: " + students);


// 1. push() - Adds an element at the end

display("\n===== PUSH =====");

display("Before: " + students);

students.push("Krishna");

display("After: " + students);


// 2. pop() - Removes the last element

display("\n===== POP =====");

display("Before: " + students);

students.pop();

display("After: " + students);


// 3. shift() - Removes the first element

display("\n===== SHIFT =====");

display("Before: " + students);

students.shift();

display("After: " + students);


// 4. unshift() - Adds an element at the beginning

display("\n===== UNSHIFT =====");

display("Before: " + students);

students.unshift("Sai");

display("After: " + students);


// 5. slice() - Extracts a portion of an array

display("\n===== SLICE =====");

display("Before: " + students);

let selectedStudents = students.slice(0, 4);

display("After: " + selectedStudents);


// 6. splice() - Adds, removes or replaces elements

display("\n===== SPLICE =====");

display("Before: " + students);

students.splice(2, 1, "Pavan");

display("After: " + students);


// 7. indexOf() - Returns the index of an element

display("\n===== INDEXOF =====");

display("Students: " + students);

display("Index of Kiran: " + students.indexOf("Kiran"));


// 8. includes() - Checks whether an element exists

display("\n===== INCLUDES =====");

display("Students: " + students);

display("Sai Exists: " + students.includes("Sai"));
display("John Exists: " + students.includes("John"));


// 9. join() - Converts array into a string

display("\n===== JOIN =====");

display("Before: " + students);

let studentList = students.join(" - ");

display("After: " + studentList);


// 10. concat() - Combines two arrays

display("\n===== CONCAT =====");

let newStudents = ["Anil", "Sunil"];

display("Before: " + students);
display("New Students: " + newStudents);

let allStudents = students.concat(newStudents);

display("After: " + allStudents);


// 11. reverse() - Reverses the array

display("\n===== REVERSE =====");

display("Before: " + students);

students.reverse();

display("After: " + students);


// 12. sort() - Sorts the array alphabetically

display("\n===== SORT =====");

display("Before: " + students);

students.sort();

display("After: " + students);


// 13. forEach() - Displays every element

display("\n===== FOREACH =====");

display("Before: " + students);

students.forEach((student, index) => {
    display((index + 1) + ". " + student);
});


// 14. map() - Transforms every element

display("\n===== MAP =====");

display("Before: " + students);

let upperCaseNames = students.map(
    student => student.toUpperCase()
);

display("After: " + upperCaseNames);


// 15. filter() - Returns matching elements

display("\n===== FILTER =====");

display("Before: " + students);

let filteredStudents = students.filter(
    student => student.length > 4
);

display("After: " + filteredStudents);


// 16. find() - Returns the first matching element

display("\n===== FIND =====");

display("Before: " + students);

let foundStudent = students.find(
    student => student.startsWith("S")
);

display("After: " + foundStudent);


display("\n===== APPLICATION COMPLETED =====");