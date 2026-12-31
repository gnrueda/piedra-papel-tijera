function getComputerChoice() {
    const random = Math.random()
    let choice;
    if (random < 1/3) {
        choice = "piedra"
    } else if (random < 2/3) {
        choice = "papel"
    } else {
        choice = "tijeras"
    }
    return choice
}

function getHumanChoice() {
    const choice = prompt("Elige una opción (piedra, papel o tijeras): ")
    return choice
}