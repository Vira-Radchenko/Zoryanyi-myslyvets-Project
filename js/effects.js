"use strict";

// ===== Візуальні ефекти =====
// Ефект — це div з CSS-анімацією. JS створює його в потрібній точці,
// а через секунду видаляє (анімація вже закінчилась).

let fxLayer = document.getElementById("fx");
let hurtEl = document.getElementById("hurt");
let cannonL = document.getElementById("cannonL");
let cannonR = document.getElementById("cannonR");

// створити ефект; left і top — рядки з одиницями: "120px" або "50%"
function spawnFx(className, left, top) {
    let el = document.createElement("div");
    el.classList.add(className);
    el.style.left = left;
    el.style.top = top;
    fxLayer.append(el);
    setTimeout(function () {
        el.remove();
    }, 1000);
    return el;
}

// вибух у точці кліку
function explosion(x, y) {
    spawnFx("boom", x + "px", y + "px");
}

// напис, що спливає і зникає
function popup(left, top, text, color) {
    let el = spawnFx("popup", left, top);
    el.textContent = text;
    el.style.color = color;
}

// червоні краї екрана, коли влучили в гравця
function flashHurt() {
    hurtEl.classList.add("show");
    setTimeout(function () {
        hurtEl.classList.remove("show");
    }, 450);
}

// віддача обох гармат при пострілі
function cannonFire() {
    cannonL.classList.add("fire");
    cannonR.classList.add("fire");
    setTimeout(function () {
        cannonL.classList.remove("fire");
        cannonR.classList.remove("fire");
    }, 150);
}
