import {CTX, GAME_HEIGHT, GAME_WIDTH} from "./canvas.js";
import {player, PLAYER_WIDTH} from "./player.js";
import {BULLETS, BULLET_WIDTH, BULLET_HEIGHT} from "./bullets.js";
import {GAME} from "./stage1.js";

const BOSS_ENEMY = new Image();
BOSS_ENEMY.src = "../assets/Boss_enemy.png";
const BOSS_BULLET = new Image();
BOSS_BULLET.src = "../assets/boss_bullet.png";
const BOSS_WHITE = new Image();
BOSS_WHITE.src = "../assets/Boss_white.png";
const BULLET_SPEED = 4;
export const BOSS_BULLET_WIDTH = 16 * 1.25;
export const BOSS_BULLET_HEIGHT = 16 * 1.25;

export const BOSS = {
    width: 96 * 2,
    height: 64 * 2,
    speed: 1.5,
    life: 500,
    direction: "rightward",
    spawning: true,
    scanning: false,
    charge: false,
    dash: false,
} 

export const BOSS_BULLETS = [];

export function drawBoss(){
    if(BOSS.charge){
        CTX.drawImage(BOSS_WHITE, BOSS.x, BOSS.y, BOSS.width, BOSS.height);
    }
    else{
        CTX.drawImage(BOSS_ENEMY, BOSS.x, BOSS.y, BOSS.width, BOSS.height);
    }
}

export function spawnBoss(){
    if(BOSS.x === undefined) BOSS.x = Math.random() * (GAME_WIDTH - BOSS.width);
    if(BOSS.y === undefined) BOSS.y = -BOSS.height;

    if(BOSS.y < 10){
        BOSS.spawned = false;
        BOSS.y += BOSS.speed;
        BOSS.scanning = false;
        BOSS.lockStart = null;
        BOSS.charge = false;
        BOSS.dash = false;
        BOSS.pullBack = false;
        return;        
    }
    else if(BOSS.y >= 10 && !BOSS.pullBack){
        BOSS.scanning = true;
    }
        
    if(BOSS.charge) return;
    if(BOSS.dash) return;
    if(BOSS.direction === "rightward"){
        BOSS.x += BOSS.speed;
        if(BOSS.x + BOSS.width >= GAME_WIDTH){
            BOSS.direction = "leftward";
        }
    }
    if(BOSS.direction === "leftward"){
        BOSS.x -= BOSS.speed;
        if(BOSS.x <= 0){
            BOSS.direction = "rightward";
        }
    }
};

export function phase1(){
    // scanning and attacking
    if(BOSS.scanning && player.x <= BOSS.x + BOSS.width && player.x + PLAYER_WIDTH >= BOSS.x){
        BOSS.charge = true;
        if(!BOSS.lockStart) BOSS.lockStart = performance.now();
    }
    else{
            BOSS.lockStart = null;
    }

    //Charge state
    if(BOSS.charge){
        if(performance.now() - BOSS.lockStart >= 500){
            BOSS.dash = true;
            BOSS.charge = false;
        }
    }

    //Dash state
    if(BOSS.dash){
        BOSS.scanning = false;
        BOSS.y += BOSS.speed * 8;
        if(BOSS.y + BOSS.height >= GAME_HEIGHT){
            BOSS.dash = false;
            BOSS.pullBack = true; 
        }
    }

    //Pullback state
    if(BOSS.pullBack){
        BOSS.y -= BOSS.speed * 2;
        if(BOSS.y  <= 10){
            BOSS.scanning = true;
            BOSS.pullBack = false;
        }
    }

    if(BOSS.life <= 250){
        phase2();
    }
}
//PHASE 1 COMPLETE

let  startTime = 0;

export function phase2(){
    const now = performance.now();

    if(now - startTime >= 5000){
        spawnBossBullets();
        startTime = now;
    }
};

function spawnBossBullets(){
    const bulletIndex = [-1, 0, 1];

    for(let i = 0; i < bulletIndex.length; i++){
        BOSS_BULLETS.push({
            x: BOSS.x + BOSS.width / 2 - BOSS_BULLET_WIDTH / 2,
            y: BOSS.y + BOSS.height,
            dx: bulletIndex[i]
        })
    }
    
}

export function moveBossBullets(){
    for(let i = 0; i < BOSS_BULLETS.length; i++){
        BOSS_BULLETS[i].y += BULLET_SPEED;
        BOSS_BULLETS[i].x += BOSS_BULLETS[i].dx;
    }

    //Delete bullet if out of bounds
    for(let i = BOSS_BULLETS.length - 1; i >= 0; i--){
        if(BOSS_BULLETS[i].y > GAME_HEIGHT) BOSS_BULLETS.splice(i, 1);
    }
}

export function drawBossBullets(){
    for(let i = 0; i < BOSS_BULLETS.length; i++){
        CTX.drawImage(BOSS_BULLET, BOSS_BULLETS[i].x, BOSS_BULLETS[i].y, BOSS_BULLET_WIDTH, BOSS_BULLET_HEIGHT);
    }
}
//PHASE 2 COMPLETE

export function bossBeenHit(){
    for(let i = 0; i < BULLETS.length; i++){
        const B = BULLETS[i];

        if(
            B.x <= BOSS.x + BOSS.width &&
            B.x + BULLET_WIDTH >= BOSS.x &&
            B.y < BOSS.y + BOSS.height &&
            B.y + BULLET_HEIGHT > BOSS.y
        ){
            BOSS.life--;
            if(BOSS.life < 1){
                GAME.running = false;
                GAME.complete = true;
            }
        }
    }
}