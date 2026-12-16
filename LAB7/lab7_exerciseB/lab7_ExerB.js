// Coach contact button toggle
const contactBtn = document.getElementById("contact-btn");
const coachContact = document.getElementById("coach-contact");

contactBtn.addEventListener("click", function () {
    if (coachContact.textContent === "") {
        coachContact.textContent = "Email: coach.amirul@kampusfit.edu.my | Tel: 013-9876543";
    } else {
        coachContact.textContent = "";
    }
});

// Form progress bar logic (25% per completed field)
const formFields = [
    document.getElementById("fullname"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

const formBar = document.getElementById("form-bar");
const progressPercent = document.getElementById("progress-percent");
const readyMessage = document.getElementById("ready-message");

function updateFormProgress() {
    let filledCount = 0;

    // Count how many of the 4 fields currently have a value
    formFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    const percent = filledCount * 25;
    formBar.style.width = percent + "%";
    progressPercent.textContent = percent + "%";

    // Show message only when all 4 fields are filled
    if (percent === 100) {
        readyMessage.textContent = "Ready to submit!";
    } else {
        readyMessage.textContent = "";
    }
}

// Listen for typing, clearing, and dropdown selection changes
formFields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// Handle form submission without reloading the page
const signupForm = document.getElementById("signup-form");
const submitStatus = document.getElementById("submit-status");

signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    submitStatus.textContent = "Registration received! See you at the next KampusFit session.";
});