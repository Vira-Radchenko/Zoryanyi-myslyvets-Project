"use strict";

// ===== Візуальні ефекти =====
// Ефект — це div з CSS-анімацією. JS створює його в потрібній точці,
// а через секунду видаляє (анімація вже закінчилась).

let fx = document.getElementById("fx");
let red = document.getElementById("hurt");
let gunL = document.getElementById("gunL");
let gunR = document.getElementById("gunR");

// створити ефект; left і top — рядки з одиницями: "120px" або "50%"
function addFx(className, left, top) {
    let el = document.createElement("div");
    el.classList.add(className);
    el.style.left = left;
    el.style.top = top;
    fx.append(el);
    setTimeout(function () {
        el.remove();
    }, 1000);
    return el;
}

// вибух у точці кліку
function boom(x, y) {
    addFx("boom", x + "px", y + "px");
}

// напис, що спливає і зникає
function popup(left, top, text, color) {
    let el = addFx("popup", left, top);
    el.textContent = text;
    el.style.color = color;
}

// червоні краї екрана, коли влучили в гравця
function flash() {
    red.classList.add("show");
    setTimeout(function () {
        red.classList.remove("show");
    }, 450);
}

// віддача обох гармат при пострілі
function fire() {
    gunL.classList.add("fire");
    gunR.classList.add("fire");
    setTimeout(function () {
        gunL.classList.remove("fire");
        gunR.classList.remove("fire");
    }, 150);
}
