"use strict";

// ===== Механіка: підбір кристалів =====
// Зі збитого ворога випадає кристал. Його треба встигнути клікнути,
// поки він не зник. Кристали потрібні для ремонту (repair.js).

const GEM_TIME = 3000; // скільки мілісекунд кристал лежить

// кристал з'являється там, де був ворог
function dropGem(enemy) {
    let gem = document.createElement("img");
    gem.setAttribute("src", "img/items/crystal.webp");
    gem.setAttribute("alt", "кристал");
    gem.classList.add("crystal");
    gem.style.left = enemy.el.style.left;
    gem.style.top = enemy.el.style.top;

    gem.addEventListener("click", function () {
        pickGem(gem);
    });
    layer.append(gem);

    // не встигли — кристал зникає
    setTimeout(function () {
        gem.remove();
    }, GEM_TIME);
}

function pickGem(gem) {
    gem.remove();
    state.gems += 1;
    popup(gem.style.left, gem.style.top, "+1 💎", "#8fe9ff");
    onState.broadcast();
}

// старі кристали прибирає clear (новий рівень, меню, програш)
onKill.subscribe(dropGem);
