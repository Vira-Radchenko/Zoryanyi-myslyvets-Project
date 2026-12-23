"use strict";

// Збереження
let best = Number(localStorage.getItem("hunter-best"));
let menuBest = document.getElementById("menuBest");
let loseBest = document.getElementById("loseBest");
let continueBtn = document.getElementById("continueBtn");

// рахунок змінився треба перевірити, чи це не новий рекорд
function saveBest() {
    if (state.score > best) {
        best = state.score;
        localStorage.setItem("hunter-best", best);
    }
}

// почався рівень записати стан гри
function saveGame() {
    localStorage.setItem("hunter-save", JSON.stringify(state));
}

// показати рекорд і кнопку «Продовжити», якщо є збережена гра
function showSave() {
    menuBest.textContent = "Рекорд: " + best;
    loseBest.textContent = "Рекорд: " + best;

    if (localStorage.getItem("hunter-save") === null) {
        continueBtn.classList.add("hidden");
    } else {
        continueBtn.classList.remove("hidden");
    }
}

// корабель знищено збереження видалено
function deleteSave() {
    localStorage.removeItem("hunter-save");
    showSave();
}

// Продовжити
function loadGame() {
    state = JSON.parse(localStorage.getItem("hunter-save"));
    startLvl(state.lvl);
    onState.broadcast();
}

onState.subscribe(saveBest);
onLevel.subscribe(saveGame);
onLose.subscribe(deleteSave);
onMenu.subscribe(showSave);
continueBtn.addEventListener("click", loadGame);

showSave();
