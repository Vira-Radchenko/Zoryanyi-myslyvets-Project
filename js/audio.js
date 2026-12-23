"use strict";

// фонова музика
let music = new Audio();
music.volume = 0.5;

// трек грає по колу
music.addEventListener("ended", function () {
    music.currentTime = 0;
    music.play();
});

// новий Audio на кожен звук щоб звуки накладувались
function sfx(file, volume) {
    let sound = new Audio(file);
    sound.volume = volume;
    sound.play();
}

// у кожного рівня своя музика: music-1.mp3, music-2.mp3, music-3.mp3
function playMusic(level) {
    music.src = "sounds/music-" + (level + 1) + ".mp3";
    music.play();
}

function stopMusic() {
    music.pause();
}

// на паузі музика зупиняється, після продовження грає далі з того самого місця
function pauseMusic(paused) {
    if (paused) {
        music.pause();
    } else {
        music.play();
    }
}

