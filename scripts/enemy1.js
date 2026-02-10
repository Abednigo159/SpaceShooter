import {CTX, GAME_WIDTH, GAME_HEIGHT} from "./canvas.js";
import {PLAYER_WIDTH, PLAYER_HEIGHT, player, PLAYER_SPEED} from "./player.js";
import {BULLETS, BULLET_WIDTH, BULLET_HEIGHT} from "./bullets.js";

const ENEMY1 = new Image();
ENEMY1.src = "../assets/enemy1.png";
const ENEMY1_WHITE = new Image();
ENEMY1_WHITE.src = "../assets/enemy1_white.png";
const ENEMIES1 = [];
const ENEMY1_WIDTH = 59 * 1.5;
const ENEMY1_HEIGHT = 53 * 1.5;
const ENEMY1_SPEED = 4;

let startTimer = 0;

function spawnEnemy1(){
    const now = performance.now();
    if(now - startTimer >= 7000){
        ENEMIES1.push({
            x: Math.floor(Math.random() * (GAME_WIDTH - ENEMY1_WIDTH)),
            y: - ENEMY1_HEIGHT,
            scanning: false,
            targetLocked: false,
            life: 50
        });
        startTimer = now;
    }
}

function drawEnemy1(){
    ENEMIES1.forEach((enemy) => {
        if(!enemy.blink){
        CTX.drawImage(ENEMY1, enemy.x, enemy.y, ENEMY1_WIDTH, ENEMY1_HEIGHT);
        }else{
            CTX.drawImage(ENEMY1_WHITE, enemy.x, enemy.y, ENEMY1_WIDTH, ENEMY1_HEIGHT);
        }
    })
}

function enemy1Behavior(){
    for(let i = 0; i < ENEMIES1.length; i++){
        const E1 = ENEMIES1[i];

        if(!E1.scanning) E1.y += ENEMY1_SPEED;

        if(E1.y >= GAME_HEIGHT / 7.5){
            E1.scanning = true;
            scan(E1);
        }

        attack(E1);
        cooldown(E1);
    }
}

function scan(E1){
    if(E1.targetLocked || E1.cooldown) return; 

    if(player.x + PLAYER_WIDTH >= E1.x && player.x <= E1.x + ENEMY1_WIDTH && !E1.blinkStart){
        E1.blink = true;
        E1.blinkStart = performance.now();
    }

    if(!E1.blinkStart) return;
    
    if(performance.now() - E1.blinkStart > 1000){
        E1.blink = false;
        E1.targetLocked = true;
    }
}

function attack(E1){
    if(!E1.targetLocked) return;
    E1.y += ENEMY1_SPEED * 4;
    if(E1.y >= GAME_HEIGHT - ENEMY1_HEIGHT){
        E1.cooldown = true;
        E1.targetLocked = false;
        E1.blinkStart = null;
    }
}

function cooldown(E1){
    if(!E1.cooldown) return;
    E1.y -= ENEMY1_SPEED;
    if(E1.y <= GAME_HEIGHT / 7){
        E1.cooldown = false;
        E1.scanning = true;
        E1.blinkStart = null;
    } 
}

function e1BeenHit(){
    for(let i = ENEMIES1.length - 1; i >= 0; i--){
        const E1 = ENEMIES1[i];
        for(let j = BULLETS.length - 1; j >= 0; j--){
            const B = BULLETS[j];

            if(B.x < E1.x + ENEMY1_WIDTH && B.x + BULLET_WIDTH > E1.x && B.y <= E1.y + ENEMY1_HEIGHT){
                E1.life--;
                if(E1.life < 1){
                    ENEMIES1.splice(i, 1);
                }
            }
        }
    }
}

export{ENEMIES1, ENEMY1_WIDTH, ENEMY1_HEIGHT, drawEnemy1, spawnEnemy1, enemy1Behavior, e1BeenHit};

// ---DONE---