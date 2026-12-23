"use strict";

function Observer() {
    this.list = [];

   this.subscribe = function (callback) {
        this.list.push(callback);
    };

   this.broadcast = function (data) {
        for (let i = 0; i < this.list.length; i += 1) {
            this.list[i](data);
        }
    };
}

const shotObserver = new Observer();  
const enemyHitObserver = new Observer();   
const enemyKilledObserver = new Observer();  
const playerHitObserver = new Observer();  
const stateObserver = new Observer(); 
const levelStartObserver = new Observer(); 
const pauseObserver = new Observer(); 
const gameOverObserver = new Observer();  
const menuObserver = new Observer();  
