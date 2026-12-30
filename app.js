
function calculateTotal(english, math, computer, physics, chemistry) {
    return english + math + computer + physics + chemistry;
}

const calculatePercentage = function(totalMarks) {
    return (totalMarks / 500) * 100;
};

function calculateGrade(percentage) {
    if (percentage >= 90) {
        return "A+";
    }
    else if (percentage >= 80) {
        return "A";
    }
    else if (percentage >= 70) {
        return "B";
    }
    else if (percentage >= 60) {
        return "C";
    }
    else if (percentage >= 50) {
        return "D";
    }
    else {
        return "Fail";
    }
}

const checkResult = function(percentage) {
    if (percentage >= 50) {
        return "Pass";
    }
    else {
        return "Fail";
    }
};

function getValidMarks(subject) {
    let marks;

    do {
        marks = Number(prompt("Enter marks for " + subject + " (0-100):"));

        if (isNaN(marks) || marks < 0 || marks > 100) {
            alert("Invalid marks! Please enter marks between 0 and 100.");
        }

    } while (isNaN(marks) || marks < 0 || marks > 100);

    return marks;
}

function displayResult(name, english, math, computer, physics, chemistry) {

    let total = calculateTotal(
        english, math, computer, physics, chemistry
    );

    let percentage = calculatePercentage(total);

    let grade = calculateGrade(percentage);

    let result = checkResult(percentage);

    let output = `
Student Name: ${name}

English: ${english}
Math: ${math}
Computer: ${computer}
Physics: ${physics}
Chemistry: ${chemistry}

Total Marks: ${total} / 500

Percentage: ${percentage}%

Grade: ${grade}

Result: ${result}
`;

    alert(output);
    console.log(output);
}



// Taking Student Name
let firstName = prompt("Enter Student First Name:");
let lastName = prompt("Enter Student Last Name:");

let fullName = firstName + " " + lastName;

// Taking Subject Marks
let english = getValidMarks("English");
let math = getValidMarks("Math");
let computer = getValidMarks("Computer");
let physics = getValidMarks("Physics");
let chemistry = getValidMarks("Chemistry");



displayResult(
    fullName,
    english,
    math,
    computer,
    physics,
    chemistry
);