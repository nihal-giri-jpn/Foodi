
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const homeMusic = document.getElementById("homeMusic");
const bgVideo = document.getElementById("bgVideo");
const endingVideo = document.getElementById("endingVideo");

const snakeImg = new Image();
snakeImg.src = "assets/Head.png";

const foodImg = new Image();
foodImg.src = "assets/Food.jpg";

const eatSound = new Audio("assets/eat.m4a");
eatSound.volume = 0.8;

const loseSound = new Audio("assets/Lose.mp3");
loseSound.volume = 0.8;

const box = 20;
const grid = 20;
const headSize = 24;
const initialSpeed = 200;

let snake;
let food;
let direction;
let score;
let game;

window.addEventListener("load", () => {
    homeMusic.volume = 0.5;
});

function startGame(){

    endingVideo.pause();
    endingVideo.currentTime = 0;
    endingVideo.classList.add("hidden");

    bgVideo.play();

    homeMusic.pause();
    homeMusic.currentTime = 0;

    document.getElementById("homeScreen").classList.add("hidden");
    document.getElementById("gameOver").classList.add("hidden");
    document.getElementById("gameScreen").classList.remove("hidden");

    snake = [
        {x:200,y:200}
    ];

    direction = "RIGHT";

    score = 0;
    document.getElementById("scoreValue").textContent = score;

    food = randomFood();

    clearInterval(game);
    game = setInterval(draw, initialSpeed);
}

function randomFood(){

    return {
        x:Math.floor(Math.random()*grid)*box,
        y:Math.floor(Math.random()*grid)*box
    };
}

function setDirection(dir){

    if(dir==="LEFT" && direction!=="RIGHT")
        direction="LEFT";

    if(dir==="RIGHT" && direction!=="LEFT")
        direction="RIGHT";

    if(dir==="UP" && direction!=="DOWN")
        direction="UP";

    if(dir==="DOWN" && direction!=="UP")
        direction="DOWN";
}

document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowLeft") setDirection("LEFT");
    if(e.key==="ArrowRight") setDirection("RIGHT");
    if(e.key==="ArrowUp") setDirection("UP");
    if(e.key==="ArrowDown") setDirection("DOWN");
});

function collision(head){

    for(let i=0;i<snake.length;i++){

        if(head.x===snake[i].x && head.y===snake[i].y){
            return true;
        }
    }

    return false;
}

function draw(){

    ctx.fillStyle="black";
    ctx.fillRect(0,0,400,400);

    ctx.drawImage(
        foodImg,
        food.x,
        food.y,
        box,
        box
    );

    for(let i=0;i<snake.length;i++){

        const size = i === 0 ? headSize : box;
        const offset = (size - box) / 2;

        ctx.drawImage(
            snakeImg,
            snake[i].x - offset,
            snake[i].y - offset,
            size,
            size
        );
    }

    let headX=snake[0].x;
    let headY=snake[0].y;

    if(direction==="LEFT") headX-=box;
    if(direction==="RIGHT") headX+=box;
    if(direction==="UP") headY-=box;
    if(direction==="DOWN") headY+=box;

    if(
        headX<0 ||
        headY<0 ||
        headX>=400 ||
        headY>=400 ||
        collision({x:headX,y:headY})
    ){

        clearInterval(game);

        loseSound.currentTime = 0;
        loseSound.play();

        document.getElementById("gameScreen").classList.add("hidden");
        document.getElementById("gameOver").classList.remove("hidden");

        document.getElementById("finalScore").textContent = score;

        return;
    }

    if(headX===food.x && headY===food.y){

        eatSound.currentTime = 0;
        eatSound.play();

        score++;
        document.getElementById("scoreValue").textContent = score;

        if(score >= 10){

            clearInterval(game);

            homeMusic.pause();
            eatSound.pause();
            loseSound.pause();

            bgVideo.pause();

            document.getElementById("gameScreen").classList.add("hidden");

            endingVideo.classList.remove("hidden");
            endingVideo.currentTime = 0;
            endingVideo.play();

            return;
        }

        // Gradually increase movement speed
        clearInterval(game);
        const newSpeed = initialSpeed - score * 5;
        game = setInterval(draw, newSpeed);

        food = randomFood();

    }else{

        snake.pop();
    }

    snake.unshift({
        x:headX,
        y:headY
    });
}

// Start home music after the first user tap
document.querySelector(".playBtn").addEventListener("click", () => {
    homeMusic.play().catch(() => {});
});
