"use strict";

// Вороги 
 

let layer = document.getElementById("enemies"); // шар
let enemies = []; 
let timer;        
let turn = 0;  


function addEnemy(data) {
    let info = TYPES[data.type];
    let hp = info.hp + (state.lap - 1) * BONUS; 

    let el = document.createElement("div");
    el.classList.add("enemy", data.type);
    el.style.left = data.x + "%";
    el.style.top = data.y + "%";

    // смужка життя
    let bar = document.createElement("div");
    bar.classList.add("hp");
    let fill = document.createElement("div");
    fill.classList.add("hp-fill");
    let text = document.createElement("span");
    text.classList.add("hp-text");
    bar.append(fill);
    bar.append(text);
 
    let img = document.createElement("img");
    img.setAttribute("src", "img/enemies/" + data.type + ".webp");
    img.setAttribute("alt", "ворог");

    el.append(bar);
    el.append(img);
    layer.append(el);

    let enemy = {
        hp: hp,
        max: hp,
        score: info.score,
        el: el,
        fill: fill,
        text: text
    };
    drawBar(enemy);
    enemies.push(enemy);
}

function spawn(index) {
    clear();
    let list = levels[index].enemies;
    for (let i = 0; i < list.length; i += 1) {
        addEnemy(list[i]);
    }
}

// очистити шар
function clear() {
    layer.innerHTML = "";
    enemies = [];
}
// смужка життя
function drawBar(enemy) {
    enemy.fill.style.width = enemy.hp / enemy.max * 100 + "%";
    enemy.text.textContent = enemy.hp + "/" + enemy.max;
}

// знайти живого 
function getEnemy(el) {
    for (let i = 0; i < enemies.length; i += 1) {
        if (enemies[i].el === el) {
            return enemies[i];
        }
    }
}


function hit(enemy, x, y) {
    enemy.hp -= 1;
    drawBar(enemy);
    popup(x + "px", y + "px", "-1", "#ffd84a"); // цифра урону підлітає вгору


    enemy.el.classList.add("hit");
    setTimeout(function () {
        enemy.el.classList.remove("hit");
    }, 100);

    onHit.broadcast();
    if (enemy.hp === 0) {
        kill(enemy, x, y);
    }
}

function kill(enemy, x, y) {
    // прибрати ворога 
    let alive = [];
    for (let i = 0; i < enemies.length; i += 1) {
        if (enemies[i] !== enemy) {
            alive.push(enemies[i]);
        }
    }
    enemies = alive;

    enemy.el.classList.add("dead");
    boom(x, y);
    state.score += enemy.score;

    setTimeout(function () {
        enemy.el.remove(); // анімація зникнення 
    }, 500);

    onKill.broadcast(enemy);
    onState.broadcast();
}
// Атаки ворогів

function startAtk() {
    timer = setInterval(attack, 2000);
}

function stopAtk() {
    clearInterval(timer);
}

// живий ворог атакує
function attack() {
    turn = (turn + 1) % enemies.length;
    let enemy = enemies[turn];

    enemy.el.classList.add("attack");
    setTimeout(function () {
        enemy.el.classList.remove("attack");
    }, 400);
    hurt(DMG);
}

