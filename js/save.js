"use strict";

let best = 0;
let menuBest = document.getElementById("menuBest");
let loseBest = document.getElementById("loseBest");

// рахунок змінився — перевірити, чи це не новий рекорд
function saveBest() {
    if (state.score > best) {
        best = state.score;
    }
}

// показати рекорд у меню і на екрані програшу
function showBest() {
    menuBest.textContent = "Рекорд: " + best;
    loseBest.textContent = "Рекорд: " + best;
}

onState.subscribe(saveBest);
onLose.subscribe(showBest);
onMenu.subscribe(showBest);
