"use strict";

// localStorage
// Зберігаємо на початку рівня: рівень, коло, корпус, кристали, рахунок.
// У форматі JSON.

let continueBtn = document.getElementById("continueBtn");
let menuBest = document.getElementById("menuBest");
let gameOverBest = document.getElementById("gameOverBest");

function saveProgress() {
  let data = {
    level: state.levelIndex,
    lap: state.lap,
    hull: state.hull,
    crystals: state.crystals,
    score: state.score,
  };
  localStorage.setItem("hunter-save", JSON.stringify(data));
}

function hasSave() {
  return localStorage.getItem("hunter-save") !== null;
}

function deleteSave() {
  localStorage.removeItem("hunter-save");
}

function loadProgress() {
  let data = JSON.parse(localStorage.getItem("hunter-save"));
  state.lap = data.lap;
  state.hull = data.hull;
  state.crystals = data.crystals;
  state.score = data.score;
  startLevel(data.level);
}

// Рекорд
function getBest() {
  let best = localStorage.getItem("hunter-best");
  if (best === null) {
    return 0; // якщо перший запуск
  }
  return Number(best);
}

function updateBest() {
  if (state.score > getBest()) {
    localStorage.setItem("hunter-best", state.score);
  }
}

// кнопка Продовжити лише якщо є збереження; рекорд у меню і після програшу
function showSaveInfo() {
  if (hasSave()) {
    continueBtn.classList.remove("hidden");
  } else {
    continueBtn.classList.add("hidden");
  }
  menuBest.textContent = "Рекорд: " + getBest();
  gameOverBest.textContent = "Рекорд: " + getBest();
}

// Якщо програш лише рекорд зберігається
function onGameOver() {
  updateBest();
  deleteSave();
  showSaveInfo();
}

levelStartObserver.subscribe(saveProgress);
stateObserver.subscribe(updateBest);
gameOverObserver.subscribe(onGameOver);
menuObserver.subscribe(showSaveInfo);
continueBtn.addEventListener("click", loadProgress);

showSaveInfo();
