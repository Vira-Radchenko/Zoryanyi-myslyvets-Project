"use strict";

let music = null; // фонова музика поточного рівня

// новий Audio на кожен звук
function playSound(file, volume) {
  const sound = new Audio(file);
  sound.volume = volume;
  sound.play();
}

function playMusic(levelIndex) {
  stopMusic();
  const track = new Audio("sounds/music-" + (levelIndex + 1) + ".mp3");
  track.volume = 0.5;
  // трек грає по колу
  track.addEventListener("ended", function () {
    track.currentTime = 0;
    track.play();
  });
  track.play();
  music = track;
}

function stopMusic() {
  if (music !== null) {
    music.pause();
    music = null;
  }
}

// на паузі музика зупиняється
function pauseMusic(isPaused) {
  if (music === null) {
    return;
  }
  if (isPaused) {
    music.pause();
  } else {
    music.play();
  }
}

shotObserver.subscribe(function () {
  playSound("sounds/shot.mp3", 0.6);
});

enemyHitObserver.subscribe(function () {
  playSound("sounds/hit.mp3", 0.3);
});

enemyKilledObserver.subscribe(function () {
  playSound("sounds/explosion.mp3", 0.7);
});

playerHitObserver.subscribe(function () {
  playSound("sounds/hit.mp3", 0.2);
});

gameOverObserver.subscribe(function () {
  stopMusic();
  playSound("sounds/explosion.mp3", 1);
});

levelStartObserver.subscribe(playMusic);
pauseObserver.subscribe(pauseMusic);
menuObserver.subscribe(stopMusic);
