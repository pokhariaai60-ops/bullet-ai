const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game variables
let spider = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    size: 20,
    speed: 5
};

let flies = [];
const numFlies = 10;
const flySize = 10;
let score = 0;

// Create flies
function createFlies() {
    for (let i = 0; i < numFlies; i++) {
        flies.push({
            x: Math.random() * (canvas.width - flySize),
            y: Math.random() * (canvas.height - flySize)
        });
    }
}

// Draw spider
function drawSpider() {
    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.arc(spider.x, spider.y, spider.size, 0, Math.PI * 2);
    ctx.fill();
}

// Draw flies
function drawFlies() {
    ctx.fillStyle = 'gray';
    for (const fly of flies) {
        ctx.fillRect(fly.x, fly.y, flySize, flySize);
    }
}

// Draw Score
function drawScore() {
    ctx.fillStyle = 'black';
    ctx.font = '20px Arial';
    ctx.fillText('Score: ' + score, 10, 25);
}

// Move spider
function moveSpider(e) {
    switch (e.key) {
        case 'ArrowUp':
            spider.y -= spider.speed;
            break;
        case 'ArrowDown':
            spider.y += spider.speed;
            break;
        case 'ArrowLeft':
            spider.x -= spider.speed;
            break;
        case 'ArrowRight':
            spider.x += spider.speed;
            break;
    }
    checkCollision();
}

// Check for collision
function checkCollision() {
    flies = flies.filter(fly => {
        const dist = Math.hypot(spider.x - fly.x, spider.y - fly.y);
        if (dist - spider.size - flySize < 1) {
            score++;
            return false;
        }
        return true;
    });
}


// Game loop
function gameLoop() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawSpider();
    drawFlies();
    drawScore();


    requestAnimationFrame(gameLoop);
}

// Event listeners
window.addEventListener('keydown', moveSpider);

// Start game
createFlies();
gameLoop();
