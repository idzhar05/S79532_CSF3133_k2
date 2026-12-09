// Error 1 (grade.html, Line 9): Missing "return" in onsubmit="checkMark()", which makes the page reload after clicking submit. Changed to onsubmit="return checkMark()".
// Error 2 (grade.html, Line 17): Wrong capitalization in showtable(). Changed to showTable() to match the function name in grade.js.
// Error 3 (grade.html, Line 19): Wrong script file name ("grades.js"). Changed to "grade.js" so the file actually links.
// Error 4 (grade.js, Line 3): Used a closing parenthesis in ["mark") instead of a square bracket. Changed to ["mark"].
// Error 5 (grade.js, Line 5): Used "=" instead of "===" when checking for an empty name, so blank names were accepted. Changed to name === "".
// Error 6 (grade.js, Line 9): Misspelled isNaN() as isNan(). Fixed the capital "N" so the number check works.
// Error 7 (grade.js, Line 14): Used "&&" instead of "||" in the range check, which can never be true at the same time. Changed to "||" to catch marks below 0 or above 100.
// Error 8 (grade.js, Line 28): Capital "D" in getElementByID causes a console error. Changed to getElementById.
// Error 9 (grade.js, Line 29): Missing quotes around " got grade ". Added quotation marks so the output text joins properly.
// Error 10 (grade.js, Line 30): Used British spelling "colour" in style.colour. Changed to style.color.
// Error 11 (grade.js, Line 31): Returning true submits the form and makes the result disappear right away. Changed to return false.
// Error 12 (grade.js, Line 38): Loop starts at i = 1, which skips grade A. Changed to i = 0 so all four grades appear in the table.
// Error 13 (grade.js, Line 42): Wrong capitalization in innerHtml. Changed to innerHTML so the table displays on the page.

function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let mark = document.forms["gradeForm"]["mark"].value.trim();

    // Check for empty name
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // New: Check for empty mark field
    if (mark === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Check if mark is not a number
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    mark = parseInt(mark);

    // Check if mark is outside 0 to 100
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine grade and result text colour
    let grade;
    let color;

    if (mark >= 80) {
        grade = "A";
        color = "green";
    } else if (mark >= 65) {
        grade = "B";
        color = "green";
    } else if (mark >= 50) {
        grade = "C";
        color = "orange"; // New: orange for C
    } else {
        grade = "F";
        color = "red";    // New: red for F
    }

    // Display grade result and current date/time below it
    let resultEl = document.getElementById("result");
    resultEl.innerHTML = name + " got grade " + grade + "<br>Checked on: " + Date();
    resultEl.style.color = color;

    // Prevent form submission so the result stays on the page
    return false;
}

// New: Generate a random whole number from 0 to 100 and put it in the mark field
function randomMark() {
    let randomNum = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = randomNum;
}

// Display the full grade table (A, B, C, F)
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    // Added table header row for clean presentation
    let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";

    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}