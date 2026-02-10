import {CTX, GAME_HEIGHT, GAME_WIDTH} from "./canvas.js";
import {player, PLAYER_WIDTH} from "./player.js";
import {ENEMIES1, ENEMY1_WIDTH, ENEMY1_HEIGHT} from "./enemy1.js";
import {ENEMIES2, PARTS_WIDTH, PARTS_HEIGHT} from "./enemy2.js";
import {BOSS} from "./bossEnemy.js";

const BULLET = new Image();
BULLET.src = "../assets/bullet.png";
export const BULLETS = [];
export const BULLET_WIDTH = 8 * 1.5;
export const BULLET_HEIGHT = 10 * 4;
const BULLET_SPEED = 10;

let spawnBulletTimer = 0;

export function spawnBullets(){
    const now = performance.now();
    if(now - spawnBulletTimer >= 100){
        BULLETS.push({
            x: player.x + PLAYER_WIDTH / 2 - BULLET_WIDTH / 2,
            y: player.y - BULLET_HEIGHT
        });
        spawnBulletTimer = now;
    }
}

export function moveBullets(){
    for(let i = 0; i < BULLETS.length; i++){
        BULLETS[i].y -= BULLET_SPEED;
    }

    for(let i = BULLETS.length - 1; i >= 0; i--){
        if(BULLETS[i].y < - BULLET_HEIGHT) BULLETS.splice(i, 1); 
    }
}

export function drawBullets(){
    for(let i = 0; i < BULLETS.length; i++){
        CTX.drawImage(BULLET, BULLETS[i].x, BULLETS[i].y, BULLET_WIDTH, BULLET_HEIGHT);
    }
}

// COLLISIONS OF BULLETS TO ENEMIES
export function collide(){
    for(let i = BULLETS.length - 1; i >= 0; i--){
        const bullet = BULLETS[i];

        // COLLIDE WITH ENEMY1
        for(let j = 0; j < ENEMIES1.length; j++){
            const enemy1 = ENEMIES1[j];
            if(
                bullet.x + BULLET_WIDTH > enemy1.x &&
                bullet.x < enemy1.x + ENEMY1_WIDTH &&
                bullet.y <= enemy1.y + ENEMY1_HEIGHT
            ){  
                BULLETS.splice(i, 1);
                break;
            }
        }

        // COLLIDE WITH ENEMY2
        for(let j = 0; j < ENEMIES2.length; j++){
            const enemy2 = ENEMIES2[j];
            for(let k = 0; k < enemy2.length; k++){
                const parts = enemy2[k];
                if(
                    bullet.x + BULLET_WIDTH > parts.x &&
                    bullet.x < parts.x + PARTS_WIDTH &&
                    bullet.y <= parts.y + PARTS_HEIGHT &&
                    bullet.y + BULLET_HEIGHT >= parts.y
                ){
                    BULLETS.splice(i, 1);
                    break;
                }
            }
        }

        //COLLIDE WITH BOSS
        if(
            bullet.x <= BOSS.x + BOSS.width &&
            bullet.x + BULLET_WIDTH >= BOSS.x &&
            bullet.y < BOSS.y + BOSS.height &&
            bullet.y + BULLET_HEIGHT > BOSS.y
        )
        {
            BULLETS.splice(i, 1);
            break;
        }
    }
}