"use strict";

// ===== Ремонт корабля (клавіша R) =====

const COST = 3;    // скільки кристалів коштує
const FIX_HP = 30; // скільки корпусу додає

function repair() {
    if (!playing) {
        return;
    }
    if (state.gems < COST) {
        popup("50%", "70%", "Недостатньо кристалів", "#ff8a8a");
        return;
    }
    if (state.hp === MAX_HP) {
        popup("50%", "70%", "Корпус і так цілий", "#8fe9ff");
        return;
    }

    state.gems -= COST;
    state.hp = Math.min(state.hp + FIX_HP, MAX_HP); // не більше максимуму
    popup("50%", "70%", "Ремонт +" + FIX_HP, "#7dff9a");
    onState.broadcast();
}

// event.code — фізична клавіша: працює і на англійській, і на українській розкладці
document.addEventListener("keydown", function (event) {
    if (event.code === "KeyR") {
        repair();
    }
});
