const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;

const GROUND_Y = 290;

let score = 0;
let gameSpeed = 6;
let alive = true;

let hi =
Number(localStorage.getItem("dino_hi")) || 0;

const dino = {

x:70,
y:GROUND_Y-48,

width:48,
height:48,

vy:0,

jumping:false,

frame:0

};

let obstacles = [];
let birds = [];
let clouds = [];

function jump(){

if(!alive) return;

if(!dino.jumping){

dino.vy = -14;

dino.jumping = true;

}

}

document.addEventListener("keydown",e=>{

if(e.code==="Space"){

if(alive){

jump();

}else{

restart();

}

}

});

document.addEventListener("touchstart",()=>{

if(alive){

jump();

}else{

restart();

}

});

function restart(){

score = 0;

gameSpeed = 6;

alive = true;

obstacles = [];
birds = [];

dino.y = GROUND_Y-48;
dino.vy = 0;
dino.jumping = false;

document.getElementById("gameOver").style.display="none";

}
