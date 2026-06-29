
const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartButton = document.querySelector(".btn-restart");

const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#Time");

const blockHeight = 50;
const blockWidth = 50;

let highscore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = "00-00";

highScoreElement.innerText = highscore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let direction = "down";

let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
};

const blocks = [];

let snake = [
    { x: 1, y: 3 },
    { x: 1, y: 4 },
    { x: 1, y: 5 }
];

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
});

blocks[`${food.x}-${food.y}`].classList.add("food");

function gameOver() {
    clearInterval(intervalId);

    modal.style.display = "flex";
    startGameModal.style.display = "none";
    gameOverModal.style.display = "flex";
}

function render() {
    let head = null;

    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    } else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y };
    } else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y };
    }

    if (
        head.x < 0 ||
        head.x >= rows ||
        head.y < 0 ||
        head.y >= cols
    ) {
        gameOver();
        return;
    }

    if (
        snake.some(
            segment =>
                segment.x === head.x &&
                segment.y === head.y
        )
    ) {
        gameOver();
        return;
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    if (head.x === food.x && head.y === food.y) {
        snake.unshift(head);

        blocks[`${food.x}-${food.y}`].classList.remove("food");

        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        };

        blocks[`${food.x}-${food.y}`].classList.add("food");

        score++;
        scoreElement.innerText = score;

        if (score > highscore) {
            highscore = score;
            localStorage.setItem(
                "highScore",
                highscore.toString()
            );

            highScoreElement.innerText = highscore;
        }
    } else {
        snake.unshift(head);
        snake.pop();
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    });
}

startButton.addEventListener("click", () => {
    modal.style.display = "none";

    clearInterval(intervalId);

    intervalId = setInterval(() => {
        render();
    }, 300);
});

restartButton.addEventListener("click", restartGame);

function restartGame() {
    clearInterval(intervalId);

    blocks[`${food.x}-${food.y}`].classList.remove("food");

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    score = 0;
    time = "00-00";

    scoreElement.innerText = score;
    timeElement.innerText = time;

    direction = "down";

    snake = [
        { x: 1, y: 3 },
        { x: 1, y: 4 },
        { x: 1, y: 5 }
    ];

    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    };

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    });

    blocks[`${food.x}-${food.y}`].classList.add("food");

    modal.style.display = "none";

    intervalId = setInterval(() => {
        render();
    }, 400);
}

window.addEventListener("keydown", event => {
    if (event.key === "ArrowUp" && direction !== "down") {
        direction = "up";
    } else if (
        event.key === "ArrowRight" &&
        direction !== "left"
    ) {
        direction = "right";
    } else if (
        event.key === "ArrowDown" &&
        direction !== "up"
    ) {
        direction = "down";
    } else if (
        event.key === "ArrowLeft" &&
        direction !== "right"
    ) {
        direction = "left";
    }
});