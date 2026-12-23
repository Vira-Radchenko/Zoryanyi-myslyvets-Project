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

onShot.subscribe(function () {
    sfx("sounds/shot.mp3", 0.6);
});

onHit.subscribe(function () {
    sfx("sounds/hit.mp3", 0.3);
});

onKill.subscribe(function () {
    sfx("sounds/explosion.mp3", 0.7);
});

onHurt.subscribe(function () {
    sfx("sounds/hit.mp3", 0.2);
});

onLose.subscribe(function () {
    stopMusic();
    sfx("sounds/explosion.mp3", 1);
});

onLevel.subscribe(playMusic);
onPause.subscribe(pauseMusic);
onMenu.subscribe(stopMusic);

