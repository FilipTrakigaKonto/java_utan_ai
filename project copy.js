const canvas = document.getElementById('ProjectCanvas');
const ctx = canvas.getContext('2d');

const size = 20;
const cols = Math.floor(canvas.width / size);
const rows = Math.floor(canvas.height / size);
const speed = 120;

let snake = [];
let dir = { x: 1, y: 0 };
let food = { x: 0, y: 0 };
let score = 0;
let paused = false;
let hue = 120;

function rand(n) {
    return Math.floor(Math.random() * n);
}

function placeFood() {
    let p;
    do {
        p = { x: rand(cols), y: rand(rows) };
    } while (snake.some((s) => s.x === p.x && s.y === p.y));
    food = p;
}

function reset() {
    const x = Math.floor(cols / 2);
    const y = Math.floor(rows / 2);
    snake = [
        { x, y },
        { x: x - 1, y },
        { x: x - 2, y }
    ];
    dir = { x: 1, y: 0 };
    score = 0;
    paused = false;
    placeFood();
}

function setDir(x, y) {
    if ((snake.length > 1 && dir.x === -x) || (snake.length > 1 && dir.y === -y)) {
        return;
    }
    dir = { x, y };
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'w') setDir(0, -1);
    if (e.key === 'ArrowDown' || e.key === 's') setDir(0, 1);
    if (e.key === 'ArrowLeft' || e.key === 'a') setDir(-1, 0);
    if (e.key === 'ArrowRight' || e.key === 'd') setDir(1, 0);
});

canvas.addEventListener('pointerdown', () => {
    if (paused) {
        reset();
    }
});

function step() {
    const head = snake[0];
    const next = { x: head.x + dir.x, y: head.y + dir.y };

    if (
        next.x < 0 ||
        next.x >= cols ||
        next.y < 0 ||
        next.y >= rows ||
        snake.some((s, i) => i && s.x === next.x && s.y === next.y)
    ) {
        paused = true;
        return;
    }

    snake.unshift(next);

    if (next.x === food.x && next.y === food.y) {
        score += 1;
        placeFood();
    } else {
        snake.pop();
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= cols; x++) {
        const px = x * size + 0.5;
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, rows * size);
        ctx.stroke();
    }
    for (let y = 0; y <= rows; y++) {
        const py = y * size + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(cols * size, py);
        ctx.stroke();
    }

    hue = (hue + 3) % 360;
    ctx.fillStyle = `hsl(${hue}, 70%, 45%)`;
    snake.forEach((s) => {
        ctx.fillRect(s.x * size, s.y * size, size - 1, size - 1);
    });

    ctx.fillStyle = '#ff0000ff';
    ctx.fillRect(food.x * size, food.y * size, size - 1, size - 1);

    ctx.fillStyle = '#000000ff';
    ctx.font = '16px sans-serif';
    ctx.fillText(`Score: ${score}`, 8, 18);

    if (paused) {
        ctx.fillText('Tap to restart', 8, 38);
    }
}

reset();
setInterval(() => {
    if (!paused) {
        step();
    }
    draw();
}, speed);