import { BULLET_HEIGHT, BULLET_WIDTH, BULLETS } from "./bullets.js";
import {CTX, GAME_WIDTH, GAME_HEIGHT} from "./canvas.js";

const ENEMY_PART = new Image();
ENEMY_PART.src = "../assets/centipede.png";
export const PARTS_WIDTH = 32;
export const PARTS_HEIGHT = 32;
const FRAMES_BACK = 32;

const SOUTH_EAST = Math.PI / -2;
const SOUTH_WEST = 0;
const NORTH_WEST = Math.PI / 2;
const NORTH_EAST = Math.PI / 1;

export const ENEMIES2 = [];

const yPos = PARTS_HEIGHT;

let startTimer = 0;

export function spawnEnemy2(){
    const now = performance.now();
    if(now - startTimer >= 10000){
        const PARTX = Math.floor(Math.random() * (GAME_WIDTH - PARTS_WIDTH));

        ENEMIES2.push([
            {x: PARTX + 0 * PARTS_WIDTH, y: yPos - PARTS_HEIGHT, dx: 1, dy: 1, rotation: 0, directionX: false, directionY: false, life: 20},
            {x: PARTX + 1 * PARTS_WIDTH, y: yPos - PARTS_HEIGHT * 2, rotation: 0, directionX: false, directionY: false, life: 20},
            {x: PARTX + 2 * PARTS_WIDTH, y: yPos - PARTS_HEIGHT * 3, rotation: 0, directionX: false, directionY: false, life: 20},
            {x: PARTX + 3 * PARTS_WIDTH, y: yPos - PARTS_HEIGHT * 4, rotation: 0, directionX: false, directionY: false, life: 20},
            {x: PARTX + 4 * PARTS_WIDTH, y: yPos - PARTS_HEIGHT * 5, rotation: 0, directionX: false, directionY: false, life: 20}
        ]);
        startTimer = now;
    }
}

export function enemy2Behavior() {
    ENEMIES2.forEach((enemy) => {

        enemy.forEach(seg => {
            if (!seg.history) seg.history = [];
        });

        const head = enemy[0];
        head.x -= head.dx;
        head.y += head.dy;

        // LEFT WALL
        if (head.x <= 0){
            head.dx *= -1;
            head.directionX = true;

            if(head.directionY == true){
                head.rotation = NORTH_EAST;
            }
            else if(head.directionY == false){
                head.rotation = SOUTH_EAST;
            }
        }

        // RIGHT WALL
        else if (head.x + PARTS_WIDTH >= GAME_WIDTH) {
            head.x = GAME_WIDTH - PARTS_WIDTH;
            head.dx *= -1;
            head.directionX = false;

            if(head.directionY == true){
                head.rotation = NORTH_WEST;
            }
            else if(head.directionY == false){
                head.rotation = SOUTH_WEST;
            }
        }

        // TOP WALL
        else if(head.y < 0){
            head.dy *= -1;
            head.directionY = false;
            
            if(head.directionX == false){
                head.rotation = SOUTH_WEST;
            }
            else if(head.directionX == true){
                head.rotation = SOUTH_EAST;
            }
        }

        // BOTTOM WALL
        else if (head.y + PARTS_HEIGHT >= GAME_HEIGHT) {
            head.dy *= -1;
            head.directionY = true;

            if (head.directionX == false) {
                head.rotation = NORTH_WEST;      // 180°
            }
            else if (head.directionX == true) {
                head.rotation = NORTH_EAST;            // facing up
            }
        }

        head.history.push({ x: head.x, y: head.y, rotation: head.rotation});

        for (let i = 1; i < enemy.length; i++) {
            const frontSeg = enemy[i - 1];
            const seg = enemy[i];

            seg.history.push({ x: frontSeg.x, y: frontSeg.y , rotation: frontSeg.rotation});

            if (seg.history.length > FRAMES_BACK) {
                const targetPos = seg.history[seg.history.length - FRAMES_BACK];
                seg.x = targetPos.x;
                seg.y = targetPos.y;
                seg.rotation = targetPos.rotation;
            }
        }
    });
}

export function drawEnemy2() {
    ENEMIES2.forEach((enemy) => {
        enemy.forEach((part) => {

            CTX.save();
            CTX.translate(part.x + PARTS_WIDTH / 2, part.y + PARTS_HEIGHT / 2);
            CTX.rotate(part.rotation || 0);
            CTX.drawImage(ENEMY_PART, - PARTS_WIDTH / 2, - PARTS_HEIGHT / 2, PARTS_WIDTH, PARTS_HEIGHT);
            CTX.restore();
        });
    });
}

export function e2BeenHit(){
    for(let i = ENEMIES2.length - 1; i >= 0; i--){
        const enemy2 = ENEMIES2[i];
        for(let j = enemy2.length - 1; j >= 0; j--){
            const parts = enemy2[j]

            for(let k = 0; k < BULLETS.length; k++){
            const bullet = BULLETS[k];

                if(
                    bullet.x < parts.x + PARTS_WIDTH &&
                    bullet.x + BULLET_WIDTH > parts.x &&
                    bullet.y <= parts.y + PARTS_HEIGHT &&
                    bullet.y + BULLET_HEIGHT >= parts.y
                ){
                    parts.life -= 1;
                    
                    if(parts.life < 1){
                        enemy2.splice(j, 1);

                        if(enemy2.length > 0){
                            const newHead = enemy2[0];

                            if(newHead.dx == null) newHead.dx = 1;
                            if(newHead.dy == null) newHead.dy = 1;
                        }
                    }
                    if(enemy2.length === 0) ENEMIES2.splice(i, 1);  
                }
            }
        }
    }
}

// ---DONE---