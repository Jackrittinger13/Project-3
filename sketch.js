let playerX = 100;
let playerY = 200;
let playerSpeed = 7;
let exploded = false;
let explosionSize = 7;

function setup() {
 createCanvas(600, 400);
}

function draw() {
 background(220);
 fill("green");
 rect(580, 0, 20, 400);
if(playerX > 582) {
 fill("black");
 text("You win", 300, 200)
 }
// Sends the character back to its starting point once it reaches the end
if(playerX > 599){
  playerX = 100
  playerY = 200
}
if (exploded === false) {
 movePlayer();
 drawMines();
 drawPlayer();
 checkMineCollision();
}
if (exploded === true) {
 drawExplosion();
 }
}
// Draws the mines 
let mines = [
 {x:70, y:40},
 {x:320, y:150},
 {x:240, y:350},
 {x:500, y:250},
 {x:465, y:180},
 {x:475, y:80},
 {x:170, y:240},
 {x:270, y:60},
 {x:390, y:90},
 {x:150, y:85},
 {x:350, y:320},
 {x:250, y:130},
 {x:250, y:210},
 {x:130, y:300},
 {x:60, y:210},
 {x:450, y:330},
 {x:400, y:150},
 {x:120, y:370},
 {x:370, y:260},
 {x:120, y:140},
 {x:230, y:300},
]

//  Allows the arrow keys to move the player
function movePlayer() {
 if (keyIsDown(LEFT_ARROW) === true) {
  playerX -= playerSpeed;
}
 if (keyIsDown(RIGHT_ARROW) === true) {
  playerX += playerSpeed;
}
 if (keyIsDown(UP_ARROW) === true) {
  playerY -= playerSpeed;
}
 if (keyIsDown(DOWN_ARROW) === true) {
  playerY += playerSpeed;
 }
}

// Draws the stick figure character
function drawPlayer() {
 stroke("black");
 strokeWeight(3);
 fill("white");
 circle(playerX, playerY - 18, 14);
 line(
  playerX,
  playerY - 11,
  playerX, 
  playerY + 14
 );
 line(
  playerX,
  playerY - 5,
  playerX - 10,
  playerY + 3
 );
 line(
  playerX,
  playerY - 5,
  playerX + 10,
  playerY + 3
 );
 line(
  playerX,
  playerY + 14,
  playerX - 8,
  playerY + 25
 );
 line(
  playerX,
  playerY + 14,
  playerX + 8,
  playerY + 25
 );
}

function drawMines() {
 for (const mine of mines) {
  fill("orange");
  stroke("black");
  circle(mine.x, mine.y, 22);
 }
}

// This checks if the character hits a mine
function checkMineCollision() {
 for (const mine of mines) {
 let distanceBetween = dist(
  playerX,
  playerY,
  mine.x,
  mine.y
);
 if (distanceBetween < 25) {
  exploded = true;
  explosionSize = 7;
  }
 }
}

// This makes the explosion red
function drawExplosion() {
 fill("red");
 circle(
  playerX,
  playerY,
  explosionSize * 7
);
  explosionSize += 7;
// Sends the character to the original starting point if it hits a mine
if (explosionSize > 100) {
 playerX = 100;
 playerY = 200;
 exploded = false;
 explosionSize = 7;
}
//This message appears when mines are touched
if(playerX > 0) {
 fill("black");
 text("You lose", 300, 200)
 }
}
