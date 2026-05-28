const coinsEl = document.getElementById("coins");
const energyEl = document.getElementById("energy");
const btn = document.getElementById("btn");

let coins = 0;
let energy = 200;

function updateColors() {
    if (coins >= 100) {
        btn.style.background = "#6010c0";
        btn.style.borderColor = "#9b30ff";
    } else if (coins >= 50) {
        btn.style.background = "#107020";
        btn.style.borderColor = "#30c040";
    } else {
        btn.style.background = "#2020c0";
        btn.style.borderColor = "#3a3af0";
    }
}

function handleClick() {
    if (energy <= 0) return;

    coins += 10;
    energy -= 5;

    coinsEl.textContent = coins;
    energyEl.textContent = energy;

    updateColors();
}

btn.addEventListener("click", handleClick);