const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let snake, food, direction, score, highScore, game;

// INIT
function init() {
    snake = [{x:100,y:100},{x:80,y:100},{x:60,y:100}];
    direction = "right";
    score = 0;
    food = randomFood();

    highScore = localStorage.getItem("high") || 0;
    document.getElementById("high").innerText = "High: " + highScore;
}

// FOOD
function randomFood(){
    return {
        x: Math.floor(Math.random()*30)*20,
        y: Math.floor(Math.random()*30)*20
    };
}

// START
function startGame(){
    clearInterval(game);
    init();
    game = setInterval(loop, 100);
}

// LOOP
function loop(){
    move();
    draw();
}

// MOVE
function move(){
    let head = {...snake[0]};

    if(direction==="up") head.y-=20;
    if(direction==="down") head.y+=20;
    if(direction==="left") head.x-=20;
    if(direction==="right") head.x+=20;

    snake.unshift(head);

    if(head.x===food.x && head.y===food.y){
        score++;
        food = randomFood();
        updateScore();
    } else {
        snake.pop();
    }

    if(checkCollision(head)){
        gameOver();
    }
}

// COLLISION
function checkCollision(head){
    if(head.x<0 || head.x>=600 || head.y<0 || head.y>=600){
        return true;
    }

    for(let i=1;i<snake.length;i++){
        if(head.x===snake[i].x && head.y===snake[i].y){
            return true;
        }
    }

    return false;
}

// GAME OVER
function gameOver(){
    clearInterval(game);

    if(score > highScore){
        localStorage.setItem("high", score);
    }

    alert("Game Over! Score: " + score);
}

// SCORE
function updateScore(){
    document.getElementById("score").innerText = "Score: " + score;
}

// DRAW
function draw(){
    ctx.fillStyle="#0d0d0d";
    ctx.fillRect(0,0,600,600);

    // Snake
    snake.forEach((s,i)=>{
        ctx.fillStyle = i===0 ? "#00ffaa" : "#007755";
        ctx.fillRect(s.x,s.y,20,20);
    });

    // Food
    ctx.fillStyle="#ff4444";
    ctx.fillRect(food.x,food.y,20,20);
}

// KEYBOARD CONTROLS
document.addEventListener("keydown", e=>{
    if(e.key==="ArrowUp" && direction!=="down") direction="up";
    if(e.key==="ArrowDown" && direction!=="up") direction="down";
    if(e.key==="ArrowLeft" && direction!=="right") direction="left";
    if(e.key==="ArrowRight" && direction!=="left") direction="right";
});

// BUTTON CONTROLS
function setDir(newDir){
    if(newDir==="up" && direction!=="down") direction="up";
    if(newDir==="down" && direction!=="up") direction="down";
    if(newDir==="left" && direction!=="right") direction="left";
    if(newDir==="right" && direction!=="left") direction="right";
}

// SWIPE CONTROLS
let startX = 0;
let startY = 0;

canvas.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
});

canvas.addEventListener("touchend", e => {
    let endX = e.changedTouches[0].clientX;
    let endY = e.changedTouches[0].clientY;

    let dx = endX - startX;
    let dy = endY - startY;

    if(Math.abs(dx) > Math.abs(dy)){
        if(dx > 0) setDir("right");
        else setDir("left");
    } else {
        if(dy > 0) setDir("down");
        else setDir("up");
    }
});