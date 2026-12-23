"use strict";

// ===== Ремонт корабля (клавіша R) =====

const REPAIR_COST = 3;    // скільки кристалів коштує
const REPAIR_AMOUNT = 30; // скільки корпусу додає

function repair() {
    if (!gameRunning || paused) {
        return;
    }
    if (state.crystals < REPAIR_COST) {
        popup("50%", "70%", "Недостатньо кристалів", "#ff8a8a");
        return;
    }
    if (state.hull === state.maxHull) {
        popup("50%", "70%", "Корпус і так цілий", "#8fe9ff");
        return;
    }

    state.crystals -= REPAIR_COST;
    state.hull += REPAIR_AMOUNT;
    if (state.hull > state.maxHull) {
        state.hull = state.maxHull;
    }
    popup("50%", "70%", "Ремонт +" + REPAIR_AMOUNT, "#7dff9a");
    stateObserver.broadcast(state);
}

// event.code — фізична клавіша: працює і на англійській, і на українській розкладці
document.addEventListener("keydown", function (event) {
    if (event.code === "KeyR") {
        repair();
    }
});
