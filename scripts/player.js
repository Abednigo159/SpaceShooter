import{CTX, GAME_WIDTH, GAME_HEIGHT} from "./canvas.js";
import { ENEMIES1, ENEMY1_WIDTH, ENEMY1_HEIGHT } from "./enemy1.js";
import {ENEMIES2, PARTS_WIDTH, PARTS_HEIGHT} from "./enemy2.js";
import {BOSS, BOSS_BULLETS, BOSS_BULLET_WIDTH, BOSS_BULLET_HEIGHT} from "./bossEnemy.js";
import { GAME } from "./stage1.js";

const PLAYER = new Image();
PLAYER.src = "../assets/Jet.png";
const PLAYER_WIDTH = 37 * 1.5;
const PLAYER_HEIGHT = 53 * 1.5;
const PLAYER_SPEED = 5;

const player = {
    x: GAME_WIDTH / 2 - PLAYER_WIDTH / 2,
    y: GAME_HEIGHT - PLAYER_HEIGHT
}

const keys = {};

PLAYER.onload = function(){
    drawPlayer();
}

function drawPlayer(){
    CTX.drawImage(PLAYER, player.x, player.y, PLAYER_WIDTH, PLAYER_HEIGHT);
}

function movePlayer(event){
    if(keys[`w`] || keys[`W`]) player.y -= PLAYER_SPEED;
    if(keys[`a`] || keys[`A`]) player.x -= PLAYER_SPEED;
    if(keys[`s`] || keys[`S`]) player.y += PLAYER_SPEED;
    if(keys[`d`] || keys[`D`]) player.x += PLAYER_SPEED;

    if(player.x < 0) player.x = 0;
    if(player.x > GAME_WIDTH - PLAYER_WIDTH) player.x = GAME_WIDTH - PLAYER_WIDTH;
    if(player.y < 0) player.y = 0;
    if(player.y > GAME_HEIGHT - PLAYER_HEIGHT) player.y = GAME_HEIGHT - PLAYER_HEIGHT;
}

// PLAYER COLLISION

function playerCollide(){
    for(let i = 0; i < ENEMIES1.length; i++){
        const E1 = ENEMIES1[i];
        
        // COLLIDE WITH ENEMY1
        if(
            player.x > E1.x + ENEMY1_WIDTH ||
            player.x + PLAYER_WIDTH < E1.x ||
            player.y > E1.y + ENEMY1_HEIGHT ||
            player.y + PLAYER_HEIGHT < E1.y
        ) continue;

        GAME.running = false;
        GAME.over = true;
    }

    // COLLIDE WITH ENEMY2
    for(let i = 0; i < ENEMIES2.length; i++){
        const E2 = ENEMIES2[i];
        for(let j = 0; j < E2.length; j++){
            const PARTS = E2[j];

            if(!PARTS) continue;

            if(
                player.x > PARTS.x + PARTS_WIDTH ||
                player.x + PLAYER_WIDTH < PARTS.x ||
                player.y > PARTS.y + PARTS_HEIGHT ||
                player.y + PLAYER_HEIGHT < PARTS.y
            ) continue;

            GAME.running = false;
            GAME.over = true;
        }
    }

    for(let i = 0; i < BOSS_BULLETS.length; i++){
        const BB = BOSS_BULLETS[i];
        if(
            player.x > BB.x + BOSS_BULLET_WIDTH ||
            player.x + PLAYER_WIDTH < BB.x ||
            player.y > BB.y + BOSS_BULLET_HEIGHT ||
            player.y + PLAYER_HEIGHT < BB.y
        ) continue;
        GAME.running = false;
        GAME.over = true;
    }

    if(
        player.x < BOSS.x + BOSS.width &&
        player.x + PLAYER_WIDTH > BOSS.x &&
        player.y < BOSS.y + BOSS.height &&
        player.y + PLAYER_HEIGHT > BOSS.y

    ){
        GAME.running = false;
        GAME.over = true;
    }
    else{
        return;
    };
}

export{drawPlayer, movePlayer, keys, player, PLAYER_WIDTH, PLAYER_HEIGHT, PLAYER_SPEED, playerCollide};