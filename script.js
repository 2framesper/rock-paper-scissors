// score variables
let humanScore = 0;
let computerScore = 0;

let results = document.querySelector("#results");
document.body.appendChild(results);

let score = document.querySelector("#score");
score.textContent = `Your Score: ${humanScore}, Computer Score: ${computerScore}`
document.body.appendChild(score);

// A button to reset the game, initially hidden
const resetButton = document.createElement("button");
resetButton.textContent = "Play Again";
resetButton.style.display = "none";
document.body.appendChild(resetButton);

// get a randomized computer choice
function getComputerChoice(){
    let randomNum = Math.random() * 3;
    if (randomNum <= 1) {
        return "rock"
    } else if (randomNum <= 2) {
        return "paper"
    } else {
        return "scissors"
    }
}


// play a single round
function playRound(humanChoice, computerChoice) {
    let roundResult = ""; // Variable to hold the result of the round

    // Determine the winner and update scores
    if (humanChoice === "rock" && computerChoice === "paper") {
        computerScore++;
        roundResult = "You lose! Rock loses to paper";
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore++;
        roundResult = "You win! Rock beats scissors";
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++;
        roundResult = "You lose! Paper loses to scissors";
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore++;
        roundResult = "You win! Paper beats rock";
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore++;
        roundResult = "You lose! Scissors loses to rock";
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++;
        roundResult = "You win! Scissors beats paper";
    } else if (humanChoice === computerChoice) {
        roundResult = "It's a tie!";
    }

    // Always update the display after the game logic runs
    results.textContent = `${roundResult}`;
    score.textContent = `Your Score: ${humanScore}, Computer's Score: ${computerScore}`;

    // Check for a winner
    if (humanScore === 5 || computerScore === 5) {
        if (humanScore > computerScore) {
            results.textContent = `WOW, YOU WON THE GAME! Final score: ${humanScore}:${computerScore}`;
        } else {
            results.textContent = `DAMN, YOU LOST! Final score: ${humanScore}:${computerScore}`;
        }
        // Show the reset button
        resetButton.style.display = "block";
    }
}

// Function to reset the game state
function resetGame() {
    humanScore = 0;
    computerScore = 0;
    results.textContent = "Game reset! Choose rock, paper, or scissors to start.";
    score.textContent = `Your Score: ${humanScore}, Computer's Score: ${computerScore}`;
    resetButton.style.display = "none";
}

// Attach the reset function to the reset button
resetButton.addEventListener("click", resetGame);

// This runs the game
function playGame() {
    const rockBtn = document.querySelector("#rock-btn");
    const papBtn = document.querySelector("#pap-btn");
    const sciBtn = document.querySelector("#sci-btn");

    rockBtn.addEventListener("click", () => playRound("rock", getComputerChoice()));
    papBtn.addEventListener("click", () => playRound("paper", getComputerChoice()));
    sciBtn.addEventListener("click", () => playRound("scissors", getComputerChoice()));
}

// Run the game
playGame();