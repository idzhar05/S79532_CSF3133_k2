// Game state variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];

// Start the game after validating the player's name
function startGame() {
    let name = document.getElementById("playerName").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    // Display welcome message and start date/time
    document.getElementById("welcomeMsg").innerHTML = "Welcome, " + name + "!";
    document.getElementById("startTime").innerHTML = "Game started: " + Date();
    gameStarted = true;
}

// Randomly pick rock, paper, or scissors for the computer
function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];
    let randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// Capitalize the first letter for display in the history table
function formatChoice(choice) {
    return choice.charAt(0).toUpperCase() + choice.slice(1);
}

// Play a single round against the computer
function playRound(playerChoice) {
    // Prevent playing before clicking Start Game
    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();

    // Update both images using src
    document.getElementById("playerImg").src = playerChoice + ".png";
    document.getElementById("computerImg").src = computerChoice + ".png";

    let outcome = "";
    let resultElement = document.getElementById("result");

    // Determine the winner across all 9 combinations
    if (playerChoice === computerChoice) {
        outcome = "Draw";
        draws++;
        resultElement.innerHTML = "It's a Draw!";
        resultElement.style.color = "grey";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        outcome = "Win";
        wins++;
        resultElement.innerHTML = "You Win!";
        resultElement.style.color = "green";
    } else {
        outcome = "Lose";
        losses++;
        resultElement.innerHTML = "You Lose!";
        resultElement.style.color = "red";
    }

    // Store outcome and update scoreboard
    results.push(outcome);
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Append new row to the history table
    let roundNumber = results.length;
    document.getElementById("history").innerHTML +=
        "<tr>" +
        "<td>" + roundNumber + "</td>" +
        "<td>" + formatChoice(playerChoice) + "</td>" +
        "<td>" + formatChoice(computerChoice) + "</td>" +
        "<td>" + outcome + "</td>" +
        "</tr>";
}

// Calculate and display total rounds played and rounded win percentage
function showSummary() {
    if (results.length === 0) {
        document.getElementById("summary").innerHTML = "No rounds played yet.";
        return;
    }

    // Count wins using a for loop over the results array
    let winCount = 0;
    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            winCount++;
        }
    }

    let winPercent = Math.round((winCount / results.length) * 100);
    document.getElementById("summary").innerHTML =
        "You played " + results.length + " rounds and won " + winPercent + "%.";
}

// Reset scores, results array, history table, and messages
function resetGame() {
    wins = 0;
    losses = 0;
    draws = 0;
    results = [];

    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;

    // Clear history rows while keeping the header row
    document.getElementById("history").innerHTML =
        "<tr><th>Round</th><th>You</th><th>Computer</th><th>Result</th></tr>";

    // Clear result and summary messages
    document.getElementById("result").innerHTML = "";
    document.getElementById("summary").innerHTML = "";

    // Reset displayed images
    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";
}