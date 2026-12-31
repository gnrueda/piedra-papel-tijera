function getComputerChoice() {
    const random = Math.random()
    let choice;
    if (random < 1 / 3) {
        choice = "piedra"
    } else if (random < 2 / 3) {
        choice = "papel"
    } else {
        choice = "tijeras"
    }
    return choice
}

function getHumanChoice() {
    const choice = prompt("Elige una opción (piedra, papel o tijeras): ")
    return choice.toLowerCase().trim()
}

let humanScore = 0
let computerScore = 0

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log("¡Es un empate!")
    } else if (
        (humanChoice === "piedra" && computerChoice === "tijeras") ||
        (humanChoice === "tijeras" && computerChoice === "papel") ||
        (humanChoice === "papel" && computerChoice === "piedra")
    ) {
        console.log("¡Ganaste!")
        humanScore++
    } else {
        console.log("Gana la computadora")
        computerScore++
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
