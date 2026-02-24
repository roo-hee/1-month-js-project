// STUDENT MARKS CARD

// Day 1: Variables (let, const)
let students = [
    { name: "Noor ", marks: 85, subject: "Programming" },
    { name: "Fatima", marks: 42, subject: "Assembly" },
    { name: "Siddique", marks: 91, subject: "Software" },
    { name: "Sami", marks: 38, subject: "Physics" }
];
const PASSING_MARKS = 40;

// Day 2: Data Types + typeof
let schoolName = "The Educators School JPJ";  // string

let isSchoolOpen = true;  // boolean
let totalStudents = students.length;  // number

 console.log(typeof schoolName);  


// Day 3-4: Operators (== vs ===, arithmetic)
function MarksCheck(marks) {
    if (marks === 100) {  // strict equality
        return "Great!!!";
    } else if (marks >= PASSING_MARKS) {
        return "Pass";
    } else {
        return "Fail";
    }
}

// Day 5: Ternary Operator
function getStatus(marks) {
    return marks >= PASSING_MARKS ? "PASS" : "FAIL";
}

// Day 6-7: Control Flow (if/else)
function giveResult() {
    console.log("\nSTUDENT RESULTS ");
    for (let i = 0; i < students.length; i++) {
        let s = students[i];
        let status = MarksCheck(s.marks);
        console.log(`${s.name}: ${s.marks} - ${status}`);
    }
}

// Day 8-9: Loops (for, while)
function calculatetheAverage() {
    let total = 0;
    
    // for loop
    for (let i = 0; i < students.length; i++) {
        total = total + students[i].marks;
    }
    
    // while loop demo k lye 
    let count = 0;

    while (count < 3) {
        console.log(`⭐`);
        count++;
    }
    
    return total / students.length;
}

// Day 10-12: Functions + Parameters + Return
function addStudent(name, marks, subject = "General") {  // default parameter de diya
    let newCandidate = {
        name: name,
        marks: marks,
        subject: subject
    };
    students.push(newCandidate);
    return newCandidate;  
}

// Day 13: Arrow Functions
const findTopper = () => {
    let topper = students[0];
    students.forEach(s => {  // arrow function
        if (s.marks > topper.marks) {
            topper = s;
        }
    });
    return topper;
};

// Day 14: Calculator wale project ka logic
function calculateStats() {
    let sum = 0;
   
    let min = students[0].marks;

     let max = students[0].marks;
    
    students.forEach(s => {
        sum += s.marks;
        if (s.marks > max) max = s.marks;
        if (s.marks < min) min = s.marks;
    });
    
    return { sum, max, min, avg: sum/students.length };
}

// Day 15-16: Array + map()
function getAllNames() {
    return students.map(s => s.name);  // map use
}

function doubleMarks() {
    return students.map(s => ({
        name: s.name,
        original: s.marks,
        doubled: s.marks * 2
    }));
}

// Day 17: filter()
function getPassStudents() {
    return students.filter(s => s.marks >= PASSING_MARKS);
}

function getFailStudents() {
    return students.filter(s => s.marks < PASSING_MARKS);
}

// Day 18: reduce()
function getTotalMarks() {
    return students.reduce((total, s) => total + s.marks, 0);
}

// Day 19: find(), some(), every()
function findStudent(name) {
    return students.find(s => s.name === name);
}

function hasAnyFail() {
    return students.some(s => s.marks < PASSING_MARKS);
}

function allPassed() {
    return students.every(s => s.marks >= PASSING_MARKS);
}

// Day 20: Array Project (similar)

// Day 21: AI Debuging (comments mein bugs fix kiye)

// Day 22: Objct Literals (already using)

// Day 23: Nested Objcts + this
let school = {
    name: "The Educators School JPJ",
    students: students,
    
    getInfo() {  // this ka use
        return `${this.name} has ${this.students.length} students`;
    }
};

// Day 24: Destructuring
function printStudent({ name, marks, subject }) {  // destructuring in params
    console.log(`${name} scored ${marks} in ${subject}`);
}

// Day 25: Spread & Rest
function mergeClasses(...newStudents) {  // rest operator
    students = [...students, ...newStudents];  // spread operator
}

// Day 26: Template Literals
function showReport() {
    let stats = calculateStats();
      let report = `

    STUDENT REPORT CARD         

 Total Students: ${students.length}
 Total Marks: ${stats.sum}
 Highest: ${stats.max}
Lowest: ${stats.min}
 Average: ${stats.avg.toFixed(2)}

 Pass Status: ${allPassed() ? " All Pass" : "Some Failed"}`;
    console.log(report);
}

// Day 27: Project (yehi project hai)
function runProject() {
    console.log(" Starting Student Marks Card Project");
    console.log("=".repeat(50));  //space hatao yr ,error issi lye arha tha
    
    // turn 2 testttt

    giveResult();showReport();
    
    console.log("\n All Names:", getAllNames());
    console.log("Topper:", findTopper().name);
    console.log(" Pass Students:", getPassStudents().map(s => s.name));
    
    // Nested object use
    console.log("\n", school.getInfo());
    // Destructuring use
    console.log("\n Student Details:");
    students.forEach(printStudent);
}

// Project run karna hhhhh
runProject();