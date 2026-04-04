import{CTX, GAME_WIDTH, GAME_HEIGHT} from "./canvas.js";
import{drawPlayer, movePlayer, keys, playerCollide} from "./player.js";
import{spawnBullets, moveBullets, drawBullets, collide} from "./bullets.js";
import {drawEnemy1, enemy1Behavior, spawnEnemy1, e1BeenHit} from "./enemy1.js";
import {drawEnemy2, e2BeenHit, enemy2Behavior, spawnEnemy2 } from "./enemy2.js";
import {BOSS, spawnBoss,drawBoss, phase1, phase2, moveBossBullets, drawBossBullets, bossBeenHit} from "./bossEnemy.js";
import { instruction, restartButton, gameOver, complete, restartButtonClicked, restartGame } from "./UI.js";

export const GAME = {
    running: true,
    complete: false,
    over: false
}

const canvas = CTX.canvas;

canvas.addEventListener('click', (e) => {
    if(!GAME.running && restartButtonClicked(e.offsetX, e.offsetY)){
        restartGame();
    }
});

window.addEventListener(`keydown`, (e) => keys[e.key] = true);
window.addEventListener(`keyup`, (e) => keys[e.key] = false);

let gameTime = 0;
let lastTime = 0;

let enemy1Interval = null;
let enemy2Interval = null;
BOSS.spawned = false;

runGame();

function runGame(timeStamp = 0){
    const delta = timeStamp - lastTime;
    lastTime = timeStamp;
    gameTime += delta;

    if (gameTime < 15000) {
        if (!enemy1Interval) enemy1Interval = spawnEnemy1();
    } 
    else if (gameTime < 290000) {
        if (enemy1Interval) { 
            clearInterval(enemy1Interval); 
            enemy1Interval = null; 
        }
        if (!enemy2Interval) enemy2Interval = spawnEnemy2();
    } 
    else {
        if (enemy2Interval) { 
            clearInterval(enemy2Interval); 
            enemy2Interval = null; 
        }
    }
    if(gameTime >= 29000 && !BOSS.spawned){
        BOSS.spawned = true;
        spawnBoss();
    }
    if(BOSS.spawned){
        spawnBoss();
        phase1();
    }

    CTX.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    if(!GAME.running){
        if(GAME.complete){
            instruction();
            complete();
        }
        else if(GAME.over){
            instruction();
            gameOver();
        }

        restartButton();
        requestAnimationFrame(runGame);
        return;
    }
    else{
        moveBossBullets();
        movePlayer();
        spawnBullets();
        playerCollide();

        // BEHAVIORS
        enemy1Behavior();
        enemy2Behavior();

        // COLLISION
        e1BeenHit();
        e2BeenHit();
        bossBeenHit();
        collide();

        // // DRAW
        drawPlayer();
        drawEnemy1();
        drawEnemy2();
        moveBullets();
        drawBullets();
        drawBoss();
        drawBossBullets();

        requestAnimationFrame(runGame);
    }
}
//FIX THE SEQUENCE THEY COME IN