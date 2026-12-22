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
