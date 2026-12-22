"use strict";

// Вороги


let layer = document.getElementById("enemies"); 
let enemies = []; 
let timer;        
let turn = 0;    

// створити ворога 
function addEnemy(data) {
    let info = TYPES[data.type];
    let hp = info.hp + (state.lap - 1) * BONUS; 

    let el = document.createElement("div");
    el.className = "enemy " + data.type;
    el.style.left = data.x + "%";
    el.style.top = data.y + "%";
    el.innerHTML = '<div class="hp"><div class="hp-fill"></div><span class="hp-text"></span></div>' +
        '<img src="img/enemies/' + data.type + '.webp" alt="ворог">';
    layer.append(el);

    let enemy = {
        hp: hp,
        max: hp,
        score: info.score,
        el: el
    };
    drawBar(enemy);
    enemies.push(enemy);
}

//  всі ворогів рівня
function spawn(index) {
    clear();
    for (const data of levels[index].enemies) {
        addEnemy(data);
    }
}

function clear() {
    layer.innerHTML = "";
    enemies = [];
}

// смуга життя
function drawBar(enemy) {
    enemy.el.querySelector(".hp-fill").style.width = enemy.hp / enemy.max * 100 + "%";
    enemy.el.querySelector(".hp-text").textContent = enemy.hp + "/" + enemy.max;
}

// знайти живого ворога  
function getEnemy(el) {
    for (const enemy of enemies) {
        if (enemy.el === el) {
            return enemy;
        }
    }
}

function hit(enemy, x, y) {
    enemy.hp -= 1;
    drawBar(enemy);
    popup(x + "px", y + "px", "-1", "#ffd84a"); 

    enemy.el.classList.add("hit");
    setTimeout(function () {
        enemy.el.classList.remove("hit");
    }, 100);

    onHit.broadcast();
    if (enemy.hp === 0) {
        kill(enemy, x, y);
    }
}

// ворога знищено и вибух очки (кристал в crystals.js через оbserver)
function kill(enemy, x, y) {
    enemies.splice(enemies.indexOf(enemy), 1); 
    enemy.el.classList.add("dead");
    boom(x, y);
    state.score += enemy.score;

    setTimeout(function () {
        enemy.el.remove(); 
    }, 500);

    onKill.broadcast(enemy);
    onState.broadcast();
}
// атаки ворогів


function startAtk() {
    timer = setInterval(attack, 2000);
}

function stopAtk() {
    clearInterval(timer);
}

function attack() {
    turn = (turn + 1) % enemies.length;
    let enemy = enemies[turn];

    enemy.el.classList.add("attack");
    setTimeout(function () {
        enemy.el.classList.remove("attack");
    }, 400);
    hurt(DMG);
}

