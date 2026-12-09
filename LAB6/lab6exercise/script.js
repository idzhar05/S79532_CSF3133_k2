// Array storing quiz questions, multiple-choice options, and the correct answer
const questions = [
    {
        question: "Which HTML tag is used to include an external JavaScript file?",
        options: ["<javascript>", "<script>", "<js>", "<link>"],
        answer: "<script>"
    },
    {
        question: "Which JavaScript method selects an HTML element by its ID?",
        options: [
            "document.getElementById()",
            "document.querySelectorAll()",
            "document.getElementsByClassName()",
            "document.getElement()"
        ],
        answer: "document.getElementById()"
    },
    {
        question: "What does Math.floor(Math.random() * 10) return?",
        options: [
            "A random integer from 1 to 10",
            "A random integer from 0 to 9",
            "A random decimal from 0 to 10",
            "A random integer from 0 to 10"
        ],
        answer: "A random integer from 0 to 9"
    },
    {
        question: "Which event occurs when a user clicks an HTML button?",
        options: ["onmouseover", "onchange", "onclick", "onsubmit"],
        answer: "onclick"
    },
    {
        question: "Which function checks whether a value is Not-a-Number in JavaScript?",
        options: ["isNumber()", "isNaN()", "checkNum()", "notNumber()"],
        answer: "isNaN()"
    },
    {
        question: "Which CSS property controls the space inside an element's border?",
        options: ["margin", "padding", "spacing", "border-width"],
        answer: "padding"
    },
    {
        question: "How do you prevent a form from reloading the page on submit?",
        options: [
            "Return false from the onsubmit handler",
            "Return true from the onsubmit handler",
            "Use alert() inside the function",
            "Remove the <form> tag"
        ],
        answer: "Return false from the onsubmit handler"
    },
    {
        question: "Which JavaScript property changes the text color of an element?",
        options: ["element.style.colour", "element.text.color", "element.style.color", "element.fontColor"],
        answer: "element.style.color"
    }
];

// Quiz state variables
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timerInterval = null;
let timeLeft = 15;
let answerSubmitted = false;

// Shuffle questions randomly using the Fisher-Yates algorithm
function shuffleQuestions() {
    shuffledQuestions = [...questions];

    for (let i = shuffledQuestions.length - 1; i > 0; i--) {
        let randomIndex = Math.floor(Math.random() * (i + 1));
        let temp = shuffledQuestions[i];
        shuffledQuestions[i] = shuffledQuestions[randomIndex];
        shuffledQuestions[randomIndex] = temp;
    }
}

// Start or reset the 15-second countdown timer for the current question
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 15;

    const timerElement = document.getElementById("timer");
    const timerBox = document.getElementById("timerBox");

    timerElement.textContent = timeLeft;
    timerBox.classList.remove("warning");

    timerInterval = setInterval(function () {
        timeLeft--;
        timerElement.textContent = timeLeft;

        // Highlight timer in red when 5 seconds or less remain
        if (timeLeft <= 5) {
            timerBox.classList.add("warning");
        }

        // Handle timeout automatically
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeUp();
        }
    }, 1000);
}

// Display the current question and its radio-button options
function displayQuestion() {
    answerSubmitted = false;

    const currentQ = shuffledQuestions[currentQuestionIndex];
    const questionCounter = document.getElementById("questionCounter");
    const questionText = document.getElementById("questionText");
    const optionsContainer = document.getElementById("optionsContainer");
    const feedbackSection = document.getElementById("feedbackSection");
    const submitBtn = document.getElementById("submitBtn");
    const nextBtn = document.getElementById("nextBtn");

    // Update progress counter and question text
    questionCounter.textContent =
        "Question " + (currentQuestionIndex + 1) + " of " + shuffledQuestions.length;
    questionText.textContent = currentQ.question;

    // Clear previous options and hide feedback
    optionsContainer.innerHTML = "";
    feedbackSection.classList.add("hidden");
    feedbackSection.classList.remove("correct", "incorrect");

    // Create an option card for each possible answer
    currentQ.options.forEach(function (optionText, index) {
        const label = document.createElement("label");
        label.className = "option-label";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "quizOption";
        radio.value = optionText;
        radio.id = "option" + index;

        const span = document.createElement("span");
        span.textContent = optionText;

        label.appendChild(radio);
        label.appendChild(span);
        optionsContainer.appendChild(label);
    });

    // Reset buttons for the new question
    submitBtn.disabled = false;
    nextBtn.disabled = true;
    nextBtn.textContent =
        currentQuestionIndex === shuffledQuestions.length - 1 ? "Finish Quiz" : "Next Question";
}

// Check the selected answer, show real-time feedback, and update the score
function checkAnswer() {
    if (answerSubmitted) {
        return;
    }

    const selectedRadio = document.querySelector('input[name="quizOption"]:checked');

    // Require the user to pick an option first
    if (!selectedRadio) {
        alert("Please select an answer before submitting.");
        return;
    }

    answerSubmitted = true;
    clearInterval(timerInterval);

    const userAnswer = selectedRadio.value;
    const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;
    const feedbackSection = document.getElementById("feedbackSection");
    const feedbackText = document.getElementById("feedbackText");

    // Disable all radio inputs and highlight the correct/wrong choices
    lockOptionsAndHighlight(userAnswer, correctAnswer);

    if (userAnswer === correctAnswer) {
        score++;
        feedbackText.textContent = "Correct! Well done.";
        feedbackSection.classList.add("correct");
    } else {
        feedbackText.textContent = "Incorrect. The correct answer is: " + correctAnswer;
        feedbackSection.classList.add("incorrect");
    }

    feedbackSection.classList.remove("hidden");
    document.getElementById("submitBtn").disabled = true;
    document.getElementById("nextBtn").disabled = false;
}

// Lock options and show feedback if the countdown hits zero
function handleTimeUp() {
    if (answerSubmitted) {
        return;
    }

    answerSubmitted = true;

    const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;
    const feedbackSection = document.getElementById("feedbackSection");
    const feedbackText = document.getElementById("feedbackText");

    lockOptionsAndHighlight(null, correctAnswer);

    feedbackText.textContent = "Time's up! The correct answer is: " + correctAnswer;
    feedbackSection.classList.add("incorrect");
    feedbackSection.classList.remove("hidden");

    document.getElementById("submitBtn").disabled = true;
    document.getElementById("nextBtn").disabled = false;
}

// Helper to disable radio buttons and apply green/red highlights
function lockOptionsAndHighlight(userAnswer, correctAnswer) {
    const allRadios = document.querySelectorAll('input[name="quizOption"]');

    allRadios.forEach(function (radio) {
        radio.disabled = true;
        const parentLabel = radio.parentElement;

        if (radio.value === correctAnswer) {
            parentLabel.classList.add("correct-option");
        } else if (radio.value === userAnswer) {
            parentLabel.classList.add("wrong-option");
        }
    });
}

// Move to the next question or finish the quiz and display the final score in the footer
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < shuffledQuestions.length) {
        displayQuestion();
        startTimer();
    } else {
        clearInterval(timerInterval);

        const total = shuffledQuestions.length;
        const percentage = Math.round((score / total) * 100);

        document.getElementById("quizSection").classList.add("hidden");
        document.getElementById("feedbackSection").classList.add("hidden");

        document.getElementById("scoreDisplay").textContent =
            "Quiz Completed! Final Score: " + score + " / " + total + " (" + percentage + "%)";
        document.getElementById("restartBtn").classList.remove("hidden");
    }
}

// Initialize the quiz: shuffle questions, reset state, show first question, and start timer
function startQuiz() {
    shuffleQuestions();
    currentQuestionIndex = 0;
    score = 0;

    document.getElementById("startSection").classList.add("hidden");
    document.getElementById("quizSection").classList.remove("hidden");
    document.getElementById("feedbackSection").classList.add("hidden");
    document.getElementById("restartBtn").classList.add("hidden");
    document.getElementById("scoreDisplay").textContent =
        "Quiz in progress... Your final score will appear here at the end.";

    displayQuestion();
    startTimer();
}