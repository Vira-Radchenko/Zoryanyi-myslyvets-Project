"use strict";

// ===== Механіка: підбір кристалів =====
// Зі збитого ворога випадає кристал. Його треба встигнути клікнути,
// поки він не зник. Кристали потрібні для ремонту (repair.js).

const CRYSTAL_LIFE = 3000; // скільки мілісекунд кристал лежить

// кристал з'являється там, де був ворог
function dropCrystal(enemy) {
    let crystal = document.createElement("img");
    crystal.src = "img/items/crystal.webp";
    crystal.alt = "кристал";
    crystal.classList.add("crystal");
    crystal.style.left = enemy.el.style.left;
    crystal.style.top = enemy.el.style.top;

    crystal.addEventListener("click", function () {
        pickCrystal(crystal);
    });
    enemiesLayer.append(crystal);

    // не встигли — кристал зникає
    setTimeout(function () {
        crystal.remove();
    }, CRYSTAL_LIFE);
}

function pickCrystal(crystal) {
    crystal.remove();
    state.crystals += 1;
    popup(crystal.style.left, crystal.style.top, "+1 💎", "#8fe9ff");
    stateObserver.broadcast(state);
}

// прибрати всі кристали (новий рівень, меню, програш)
function clearCrystals() {
    let list = document.querySelectorAll(".crystal");
    for (let i = 0; i < list.length; i += 1) {
        list[i].remove();
    }
}

enemyKilledObserver.subscribe(dropCrystal);
levelStartObserver.subscribe(clearCrystals);
menuObserver.subscribe(clearCrystals);
gameOverObserver.subscribe(clearCrystals);
