import { CTX, GAME_WIDTH, GAME_HEIGHT } from "./canvas.js";
import {GAME} from "./stage1.js";
import {PLAYER_WIDTH, PLAYER_HEIGHT, player} from "./player.js";
import { ENEMIES1 } from "./enemy1.js";
import { ENEMIES2 } from "./enemy2.js";
import { BOSS } from "./bossEnemy.js";
import {BULLETS} from "./bullets.js";

const INSTRUCTION = new Image();
INSTRUCTION.src = "../assets/buttons.png";
const INSTRUCTION_WIDTH = 243;
const INSTRUCTION_HEIGHT = 92;
const instructionPlacement = {
    x: GAME_WIDTH / 2 - INSTRUCTION_WIDTH / 2,
    y: GAME_HEIGHT / 4 - INSTRUCTION_HEIGHT / 2
}

const buttonWidth = 200;
const buttonHeight = 66;
const button = {
    x: (GAME_WIDTH / 2) - (buttonWidth / 2),
    y: (GAME_HEIGHT / 4) * 3 - buttonHeight
}

export function instruction(){
    CTX.drawImage(INSTRUCTION, instructionPlacement.x, instructionPlacement.y, INSTRUCTION_WIDTH, INSTRUCTION_HEIGHT);
}

export  function gameOver(){
    CTX.font = `50px Verdana`;
    CTX.fillStyle = `white`;
    CTX.textAlign = 'center';
    CTX.textBaseline = `middle`;
    CTX.fillText(`GAME OVER`, GAME_WIDTH / 2, GAME_HEIGHT / 2);
}

export function complete(){
    CTX.font = `50px Verdana`;
    CTX.fillStyle = `white`;
    CTX.textAlign = 'center';
    CTX.textBaseline = `middle`;
    CTX.fillText(`COMPLETE`, GAME_WIDTH / 2, GAME_HEIGHT / 2);
}

export function restartButton(){
    CTX.fillStyle = "#1a54d1";
    CTX.fillRect(button.x, button.y, buttonWidth, buttonHeight);

    CTX.strokeStyle = "white";
    CTX.strokeRect(button.x, button.y, buttonWidth, buttonHeight);

    CTX.font = '30px Verdana';
    CTX.fillStyle = 'white';
    CTX.textAlign = 'center';
    CTX.textBaseline = 'middle';
    CTX.fillText('RESTART', button.x + buttonWidth / 2, button.y + buttonHeight / 2);
}

export function restartButtonClicked(x, y){
    return(
        x >=  button.x &&
        x <= button.x + buttonWidth &&
        y >=  button.y &&
        y <= button.y + buttonHeight
    );
}

export function restartGame(){
    location.reload();
}
