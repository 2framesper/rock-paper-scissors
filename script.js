// functions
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

function getHumanChoice() {
    let choice = prompt("Choose rock, paper, or scissors");

    return choice;
}



function playGame(){

    // score variables
    let humanScore = 0;
    let computerScore = 0;

    // play a single round
    function playRound(humanChoice, computerChoice) {
        humanChoice = getHumanChoice().toLowerCase();
        computerChoice = getComputerChoice();

        if (humanChoice === "rock" && computerChoice === "paper") {
            computerScore++;
            console.log("You lose! Rock loses to paper");
            return computerScore;
        }
        if (humanChoice === "rock" && computerChoice === "scissors") {
            humanScore++;
            console.log("You win! Rock beats scissors");
            return humanScore
        }
        if (humanChoice === "paper" && computerChoice === "scissors") {
            computerScore++;
            console.log("You lose! Paper loses to scissors");
            return computerScore;
        }
        if (humanChoice === "paper" && computerChoice === "rock") {
            humanScore++;
            console.log("You win! Paper beats rock");
            return humanScore
        }
        if (humanChoice === "scissors" && computerChoice === "rock") {
            computerScore++;
            console.log("You lose! Scissors loses to rock");
            return computerScore;
        }
        if (humanChoice === "scissors" && computerChoice === "paper") {
            humanScore++;
            console.log("You win! Scissors beats paper");
            return humanScore
        }
        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
            return computerScore;
        }
    }

    for (let i = 0; i < 5; i++) {
        playRound();
        console.log("Your Score: " + humanScore);
        console.log("Computer's Score: " + computerScore);
    }

    if (humanScore > computerScore) {
        console.log("Wow, you won the game!");
    } else if (humanScore < computerScore){
        console.log("Damn, you lost");
    } else {
        console.log("Looks like it's a tie")
    }
}

// This runs the game
playGame()