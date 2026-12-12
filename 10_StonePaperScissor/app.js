// Selecting HTML elements
let choices = document.querySelectorAll(".choice");

let userScorePara = document.querySelector("#user-score");
let compScorePara = document.querySelector("#computer-score");

let resultMessage = document.querySelector("#resultMessage");
let resetBtn = document.querySelector("#RstBtn");

// Initial scores
let userScore = 0;
let compScore = 0;

// Computer randomly selects Stone, Paper, or Scissors
const genCompChoice = () => {
    let options = ["stone", "paper", "scissor"];

    let randIdx = Math.floor(Math.random() * 3);

    return options[randIdx];
};

// Determine the winner
const playGame = (userChoice) => {
    let compChoice = genCompChoice();

    console.log("Your choice:", userChoice);
    console.log("Computer choice:", compChoice);

    if (userChoice === compChoice) {
        resultMessage.innerText = "It's a draw!";
        resultMessage.style.backgroundColor = "#6b7280";
    } 
    else if (
        (userChoice === "stone" && compChoice === "scissor") ||
        (userChoice === "paper" && compChoice === "stone") ||
        (userChoice === "scissor" && compChoice === "paper")
    ) {
        userScore++;
        userScorePara.innerText = userScore;

        resultMessage.innerText = `You win! ${userChoice} beats ${compChoice}.`;
        resultMessage.style.backgroundColor = "#16a34a";
    } 
    else {
        compScore++;
        compScorePara.innerText = compScore;

        resultMessage.innerText = `Computer wins! ${compChoice} beats ${userChoice}.`;
        resultMessage.style.backgroundColor = "#dc2626";
    }
};

// Add click events to all three choices
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        let userChoice = choice.getAttribute("id");

        playGame(userChoice);
    });
});

// Reset the game
resetBtn.addEventListener("click", () => {
    userScore = 0;
    compScore = 0;

    userScorePara.innerText = 0;
    compScorePara.innerText = 0;

    resultMessage.innerText = "Play your move!";
    resultMessage.style.backgroundColor = "#202b3c";
});