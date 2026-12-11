// A simple spring motion: the card slows down as it returns to rest.
const card = document.getElementById('profile-card');
const swing = document.getElementById('lanyard-swing');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let angle = motion.matches ? 0 : (window.innerWidth < 480 ? -5 : -10);
let speed = 0;
let turn = 0;
let targetTurn = 0;
let flipped = false;
let drag = null;
let frame = 0;
let lastTime = 0;

function drawCard() {
    swing.style.transform = `rotate(${angle}deg)`;
    card.style.transform = `rotateY(${turn}deg)`;
}

function animate(time) {
    frame = 0;
    const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.032) : 1 / 60;
    lastTime = time;
    if (!drag) {
        speed += (-angle * 24 - speed * 3.8) * dt;
        angle += speed * dt;
        turn += (targetTurn - turn) * Math.min(1, dt * 9);
    }
    if (motion.matches) {
        angle = speed = 0;
        turn = targetTurn;
    }
    if (drag || (!motion.matches && (Math.abs(angle) > 0.04 || Math.abs(speed) > 0.1 || Math.abs(turn - targetTurn) > 0.1))) {
        frame = requestAnimationFrame(animate);
    } else {
        angle = speed = 0;
        turn = targetTurn;
        lastTime = 0;
    }
    drawCard();
}

function startAnimation() {
    if (!frame) {
        frame = requestAnimationFrame(animate);
    }
}

function flipCard() {
    flipped = !flipped;
    targetTurn = flipped ? 180 : 0;
    card.setAttribute('aria-pressed', String(flipped));
    card.querySelector('.card-front').setAttribute('aria-hidden', String(flipped));
    card.querySelector('.card-back').setAttribute('aria-hidden', String(!flipped));
    if (!motion.matches) {
        speed += 18;
    }
    startAnimation();
}

let ignoreClick = false;
card.addEventListener('pointerdown', function (event) {
    if (motion.matches || drag || event.button !== 0) {
        return;
    }
    drag = {
        id: event.pointerId, x: event.clientX, y: event.clientY,
        angle, turn, lastAngle: angle, lastTime: event.timeStamp, moved: false
    };
    speed = 0;
    card.setPointerCapture(event.pointerId);
});

card.addEventListener('pointermove', function (event) {
    if (!drag || drag.id !== event.pointerId) {
        return;
    }
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.hypot(dx, dy) > 6) {
        drag.moved = true;
    }
    if (!drag.moved) {
        return;
    }
    const limit = window.innerWidth < 480 ? 7 : window.innerWidth < 1024 ? 12 : 18;
    angle = Math.max(-limit, Math.min(limit, drag.angle - dx * 0.16));
    turn = drag.turn + Math.max(-50, Math.min(50, dx * 0.36));
    const dt = Math.max((event.timeStamp - drag.lastTime) / 1000, 0.016);
    speed = Math.max(-85, Math.min(85, (angle - drag.lastAngle) / dt));
    drag.lastAngle = angle;
    drag.lastTime = event.timeStamp;
    drawCard();
});

function endDrag(event) {
    if (!drag || drag.id !== event.pointerId) {
        return;
    }
    ignoreClick = drag.moved && event.type === 'pointerup';
    if (event.timeStamp - drag.lastTime > 100) {
        speed = 0;
    }
    drag = null;
    startAnimation();
    // A pointer drag must not also activate the flip button.
    setTimeout(function () {
        ignoreClick = false;
    }, 0);
}

card.addEventListener('pointerup', endDrag);
card.addEventListener('pointercancel', endDrag);
card.addEventListener('lostpointercapture', endDrag);
card.addEventListener('click', function () {
    if (!ignoreClick) {
        flipCard();
    }
});
motion.addEventListener('change', function () {
    drag = null;
    startAnimation();
});
startAnimation();
