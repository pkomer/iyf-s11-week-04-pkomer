// Variables 

let name = "Purity";
let age = 25;
let isStudent = true;
let favoriteColors = ["Blue", "Green", "Purple"];
let todayDate = new Date();


console.log("My name is:", name);

console.log("My age is:", age);

console.log("Am I a student?", isStudent);

console.log("My favorite colors are:", favoriteColors);

console.log("Today's date is:", todayDate);

// Data Types & Operators

// Number Operations 

let a = 10;
let b = 3;

console.log(a + b);
console.log(a -b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b)

// Increment/Decrement
let count = 0;
count++;
count--;

//  String Operations

let firstName = "Thomas";
let lastName = "Miller";

// Concatenation

let fullName = " " + lastName;

console.log=(fullName);

// Template literals (preferred)

let greeting = `Hello. ${firstName}!`;
 
console.log(greeting);

// String methods

console.log(fullName.toUpperCase ());

console.log(fullName.toLowerCase());

console.log(firstName.chartArt(0));

console.log(fullName.includeds("Thomas"));

// Comparison & Logical Operators

let a = 7;
let b = 2;

console.log(a > b);
console.log(a < b);

console.log(7 > 2);    
console.log(7 < 2);  

let a = 7;
let b = "7";

console.log(a == "b");

console.log(7 == "7");

let a = 7;
let b = 7;
console.log(7 === 7);  


let a = 7;
let b = 2;
console.log(7 !== 2); 


// Logical

let age = 25;
let hasID = true;

console.log(age >= 18 && hasID);

console.log(true && true); 

let age = 16;
let hasID = true;

console.log(age >= 18 && hasID);
console.log(true || false); 

let isLoggedIn = true;

console.log(!isLoggedIn);
console.log(!true); 

// Challenge: Calculate and display

let age = 21;
let currentYear = 2026;

let ageInDays = age * 365;
let ageInHours = age * 365 * 24;
let yearsTo100 = 100 - age;
let yearTurn100 = currentYear + yearsTo100;


console.log("Age in days:", ageInDays);
console.log("Age in hours:", ageInHours);
console.log("Year you'll turn 100:", yearTurn100);

// Functions

// Function declaration

function greet(name) {

    return `Hello, ${name}!`;

}

console.log(greet("Rose"));


// Function expression

const add = function(a, b) {

    return a + b;

};

console.log(add(10, 5));

// Arrow function

const multiply = (a, b) => a * b;
     return a * b

console.log(multiply(8, 6));


// Arrow function with body

const divide = (a, b) => {

    if (b === 0) {

        return "Cannot divide by zero";

    }

    return a / b;

}; 
console.log(divide(20, 4));

// Build Functions

 const calculateArea = function (width, height) {
    
    return width * height;

console.log(calculateArea(4, 2));
}

const celsiusToFahrenheit = (celsius) 

    (celsius * 9 / 5) + 32;

console.log(celsiusToFahrenheit(25));

const isEven = function (number) {
    return number % 2 === 0;

console.log(isEven(4));
}

const getInitials = function (fullName) {
    const names = fullName.split(" ");

    return names[0][0] + names[1][0];

console.log(getInitials("John Doe"));
}


const reverseString = (str) => {
    return str.split("").reverse().join("");
}


// Defualt Function declaration

function greet(name = "Guest", welcome = "Home") {
    return `${welcome}, ${name}!`;
}

console.log(greet());
console.log(greet("Alice"));
console.log(greet("Bob", "Welcome"));


//  Build: A function (Calculate Tip)

const calculateTip = function (bill, tipPercent = 15) {

    return bill * tipPercent / 100;

};

console.log(calculateTip(100));

// Control Flow

// If/Else Statements

function getGrade(score) {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
}

console.log(getGrade(95)); 
console.log(getGrade(85)); 
console.log(getGrade(75)); 
console.log(getGrade(65)); 
console.log(getGrade(45));

// Switch Statement

function getDayName(dayNumber) {

    switch (dayNumber) {

        case "0": 
            return "Sunday";
        case "1":
            return "Monday";
        case "2":
            return "Tuesday";
        case "3":
            return "Wednesday";
        case "4":
            return "Thursday";
        case "5":
            return "Friday";
        case "6":
            return "Saturday";
    
        default:
            return "Invalid day";
    }
}

// Loops

// For loop

for (let i = 0; i <= 5; i++) {

    console.log(i); 
    
}

// While loop

let number = 1;

while (number <= 5) {
    console.log(number);
    number++;
}

// Build Programs

// Print numbers 1-100

let number = 1;

while (number <= 100) {

    console.log(number);
    
    number++;
}

// Print only even numbers 1-50

let number = 2;

while (number <= 50){

    console.log(number);

    number += 2;
}

// FizzBuzz

for (let i = 1; i <= 100; i++) {

    if (i % 3 === 0 && i % 5 === 0) {

        console.log("FizzBuzz");

    } else if (i % 3 === 0) {

        console.log("Fizz");

    } else if (i % 5 === 0) {

        console.log("Buzz");

    } else {

        console.log(i);

    }

}

// Print a triangle of stars

let stars = "*" ;

for(let i = 1; i <= 5; i++) {

     console.log(stars);
}

 // Arrays

const names = ["Alex", "Ann", "Grace"];

for (const name of names) {

    console.log(name);

}

// Build an Interactive Calculator 

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {

    if (b === 0) {
        return "Error: Cannot divide by zero";
    }

    return a / b;
}

function modulus(a, b) {
    return a % b;
}

function power(a, b) {
    return a ** b;
}

function calculate(num1, operator, num2) {

    switch (operator) {

        case "+":
            return add(num1, num2);

        case "-":
            return subtract(num1, num2);

        case "*":
            return multiply(num1, num2);

        case "/":
            return divide(num1, num2);

        case "%":
            return modulus(num1, num2);

        case "**":
            return power(num1, num2);

        default:
            return "Invalid operator";
    }
}

console.log(calculate(10, "+", 5));
console.log(calculate(10, "-", 5));
console.log(calculate(10, "*", 5));
console.log(calculate(10, "/", 5));
console.log(calculate(10, "/", 0));
console.log(calculate(10, "%", 3));
console.log(calculate(2, "**", 4));
console.log(calculate(10, "@", 5));

// Array Basics

// Creating arrays

const fruits = ["apple", "banana", "orange"];
     return 2;
     console.log(fruits[banana]);

const numbers = [1, 2, 3, 4, 5];
     return 2;
     console.log(fruits[3]);
    
const mixed = ["hello", 42, true, null];
    console.log(mixed);
    
// Accessing elements

let fruits = ["apple", "banana", "orange"];

    console.log(fruits[0]); 
    
    console.log(fruits.length)

// Modifying arrays

let fruits = ["apple", "banana", "orange"];
      
    fruits.push ("grape");
  
    fruits.unshift("mango");
      
    fruits.fruits.pop ("orange");
      
    fruits.shift ("apple");

console.log(fruits);
              
 // Array Methods

    // forEach
const numbers = [1, 2, 3, 4, 5];

numbers.forEach(function(num) {
    console.log(num * 2);
});

console.log(number);


     // map

 const numbers = [1, 2, 3, 4, 5];
 
 let doublebNumber = (function (number) {

    return number * 2;

}); 

console.log(doubleNumber);

     // filter

 const numbers = [1, 2, 3, 4, 5];

 let evenNumbers = numbers.filter (function (number) {

    return number % 2 === 0;

}); 

console.log(evenNumbers);
     
    // find

 const numbers = [1, 2, 3, 4, 5];


 let firstEven = numbers.find (function (number) {

    return number % 2 === 0;

}); 

console.log(firstEven);

// reduce

const numbers = [1, 2, 3, 4, 5];

let sum = numbers.reduce(total, num)= (function (number){ 

     return number (total + num, 0) ;

}); 

console.log(total);


// includes

const numbers = [1, 2, 3, 4, 5];

let sum = numbers.reduce(function(total, num) {

    return total + num;

}, 0);

console.log(sum);

// Build: Use array methods

let numbers = [1, 2, 3, 4];

let doubleNumbers = numbers.map (function (number) {

    return number * 2;
});

console.log(doubledNumbers);

let numbers = [-5,10,15,20];

console.log(number(filterNegative));


let numbers = [3, 6, 9, 15, 20];

let greaterThan= numbers.find (function(number) {

    return number > 10;
});

console.log(number(greaterThan));


// Objetcs

// Object Basics

const person = {

    firstName: "Ann",
    lastName: "Happy",
    age: 25,
    isStudent: false,
    hobbies: ["reading", "singing", "keeping fit"],
    
    address: {

        city: "Nairbi",
        country: "Kenya"
    }
};

console.log(person.firstName);         
console.log(person["lastName"]);     
console.log(person.address.city); 

// Modifying properties

person.age = 30;
person.email = "annn@example.com";   
delete person.isStudent;

//  Object Methods

const calculator = {

    add: function(a, b) {

        return a + b;

    },

    Subtract(a, b) {
        
        return (a - b);

    },

    multiply: (a, b) => a * b 
    
    
                    
};

console.log(calculator.add(10, 3));
console.log(calculator.subtract(10, 3));
console.log(calculator.multiply(10, 3));

// Object  Iteration 

const scores = {

    football: 95,
    hockey: 88,
    Rugby: 92,

};

console.log(object.key(scores));
console.log(object.values(scores));
console.log(object.entities(scores));
 

// Loop through


for (const [sudjec, score] of Object.entries(games)) {
    console.log(`${subject}: ${score}`);
}

// Array of Objects

// Working with Real Data

const students = [

    { name: "Alice", age: 22, grade: 85, major: "CS" },
    { name: "Bob", age: 20, grade: 72, major: "Math" },
    { name: "Charlie", age: 23, grade: 90, major: "CS" },
    { name: "Diana", age: 21, grade: 88, major: "Physics" },
    { name: "Eve", age: 22, grade: 95, major: "CS" }
];

// Student Names

const names = students.map(function(student) {
   
    return student.name;

});

console.log(names);


// Get students with grade > 80
 
const higherAchievers = students.filter(function(student){
   
    return student.grade > 80;

});

console.log(higherAchievers);
    

 // Student named "Charlie"

const Charlie = students.find(function(student) {

  return student.name === "Charlie";

 });

console.log(Charlie);

// Average grade

const totalGrades = students.reduce(function(total, student) {
    
    return total + student.grade;

}, 0);

const avgGrade = totalGrades / students.length;

console.log(avgGrade);


  // Get CS majors only

const csMajors = students.filter(function(student) {
  
    return students.majors === "CS";

});

console.log(csMajors);

// Sort by grade (csMajors)

const sortedByGrade = [...students].sort(function(a, b) {

    return b.grade - a.grade;
});

console.log(sortedByGrade);

// Check if any student has grade > 90

const hasTopStudent = students.some(function(student) {
  
   return studen.grade > 90;

});

console.log(hasTopStudent);


// Check if all students are passing (grade >= 60)
   
 const allPassing = students.every(function(students) {

        return student.grade >= 60;

 });

 console.log(allPassing);

// Mini-Project: Student Grade Tracker 

// Build a student grade management system

// A student grade management system

const gradeTracker = {

    students: [],


// Add a new student 

    addStudent(name, grades) {

        this.students.push({
            name: name,
            grades: grades
        });

    },

// Get a student by name

    getStudent(name) {

        return this.students.find(function(student){

            return student.name === name;

        }) || null;

    },

// Calculate a student's average

    getStudentAverage(name) {

        const student = this.getStudent(name);

        if(!student){

            return null;

        }

        const grades = Object.values(student.grades);

        const total = grades.reduce(function(sum, grade){

            return sum + grade;

        },0);

        return total / grades.length;

    },

// Get class average for a subject

    getSubjectAverage(subject){

        const total = this.students.reduce(function(sum,student){

            return sum + student.grades[subject];

        },0);

        return total / this.students.length;

    },

// Get top performer

    getTopStudent(){

        return this.students.reduce((top,current)=>{

            return this.getStudentAverage(current.name)>
                   this.getStudentAverage(top.name)
                   ? current
                   : top;

        });

    },

// Get students needing help (average < 70)

    getStrugglingStudents(){

        return this.students.filter((student)=>{

            return this.getStudentAverage(student.name)<70;

        });

    },

  // Get letter grade

    getLetterGrade(score){

        if(score>=90) return "A";

        if(score>=80) return "B";

        if(score>=70) return "C";

        if(score>=60) return "D";

        return "F";

    },

 // Generate report card

    generateReportCard(name){

        const student=this.getStudent(name);

        const average=this.getStudentAverage(name);

        return `
        Name: ${student.name}

        Math: ${student.grades.math}

        English: ${student.grades.english}

        Science: ${student.grades.science}

       Average: ${average.toFixed(2)}

    Letter Grade: ${this.getLetterGrade(average)}
`;

    }

};

gradeTracker.addStudent("Alice",{math:95,english:88,science:92});
gradeTracker.addStudent("Bob",{math:72,english:85,science:78});
gradeTracker.addStudent("Charlie",{math:60,english:65,science:58});

console.log(gradeTracker.getStudentAverage("Alice"));
console.log(gradeTracker.getSubjectAverage("math"));
console.log(gradeTracker.getTopStudent());
console.log(gradeTracker.getStrugglingStudents());
console.log(gradeTracker.generateReportCard("Alice"));



