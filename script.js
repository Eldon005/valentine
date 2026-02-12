/* ============================================
   VALENTINE'S WEBSITE - MAIN PAGE SCRIPT
   ============================================ */

// ─── Splash Screen & Audio Start ───
const splashScreen = document.getElementById('splashScreen');
const mainContent = document.getElementById('mainContent');
const musicToggle = document.getElementById('musicToggle');
const ytAudio = document.getElementById('ytAudio');
let musicPlaying = true;

splashScreen.addEventListener('click', () => {
    // Start YouTube audio by reloading with autoplay=1
    ytAudio.src = "https://www.youtube.com/embed/Ip6cw8gfHHI?autoplay=1&loop=1&playlist=Ip6cw8gfHHI&controls=0&showinfo=0&modestbranding=1";
    musicPlaying = true;

    // Animate splash out
    splashScreen.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    splashScreen.style.opacity = '0';
    splashScreen.style.transform = 'scale(1.1)';

    setTimeout(() => {
        splashScreen.style.display = 'none';
        mainContent.style.display = 'flex';
        musicToggle.style.display = 'flex';
    }, 800);
});

// ─── Music Toggle ───
musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
        ytAudio.src = "";
        musicPlaying = false;
        musicToggle.textContent = '🎵';
        musicToggle.style.background = 'rgba(255, 255, 255, 0.08)';
    } else {
        ytAudio.src = "https://www.youtube.com/embed/Ip6cw8gfHHI?autoplay=1&loop=1&playlist=Ip6cw8gfHHI&controls=0&showinfo=0&modestbranding=1";
        musicPlaying = true;
        musicToggle.textContent = '🔊';
        musicToggle.style.background = 'rgba(255, 105, 180, 0.3)';
    }
});

// ─── Falling Hearts ───
const heartsContainer = document.getElementById('heartsContainer');
const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💘', '💝', '♥️', '🩷', '🌹'];

function createFallingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('falling-heart');
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    const size = Math.random() * 24 + 12;
    const left = Math.random() * 100;
    const duration = Math.random() * 6 + 5;
    const swayDuration = Math.random() * 3 + 2;
    const delay = Math.random() * 2;
    const blur = Math.random() > 0.7 ? Math.random() * 2 : 0;

    heart.style.cssText = `
        left: ${left}%;
        font-size: ${size}px;
        animation-duration: ${duration}s, ${swayDuration}s;
        animation-delay: ${delay}s, ${delay}s;
        filter: blur(${blur}px);
        opacity: ${0.3 + Math.random() * 0.7};
    `;

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, (duration + delay) * 1000);
}

setInterval(createFallingHeart, 400);
for (let i = 0; i < 15; i++) {
    setTimeout(createFallingHeart, i * 150);
}

// ─── Sparkles ───
const sparklesContainer = document.getElementById('sparkles');

function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');

    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const size = Math.random() * 4 + 2;
    const duration = Math.random() * 3 + 1;
    const delay = Math.random() * 2;

    sparkle.style.cssText = `
        left: ${x}%;
        top: ${y}%;
        width: ${size}px;
        height: ${size}px;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
    `;

    sparklesContainer.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, (duration + delay) * 1000);
}

setInterval(createSparkle, 500);
for (let i = 0; i < 20; i++) {
    setTimeout(createSparkle, i * 100);
}

// ─── No Button - Escape Logic ───
const noBtn = document.getElementById('noBtn');
const hintText = document.getElementById('hintText');
const card = document.getElementById('questionCard');

const funnyMessages = [
    "Haha, nice try! 😏",
    "You can't click me! 😜",
    "Are you sure? Think again! 🤔",
    "Nope! Try the other button 💖",
    "I'm too fast for you! 🏃‍♂️",
    "That's not an option! 😤",
    "My heart says NO to 'No'! 💕",
    "Come on... you know the answer! 🥰",
    "Wrong button, sweetheart! 💝",
    "I'll keep running forever! 🏃‍♀️💨",
    "You really want to break my heart? 💔",
    "Just click Yes already! 😍",
];

let messageIndex = 0;
let escapeCount = 0;

function moveNoButton(e) {
    escapeCount++;
    const cardRect = card.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const padding = 20;
    const maxX = cardRect.width - btnRect.width - padding;
    const maxY = cardRect.height - btnRect.height - padding;

    let newX = padding + Math.random() * maxX;
    let newY = padding + Math.random() * maxY;

    if (noBtn.style.position !== 'absolute') {
        noBtn.style.position = 'absolute';
        card.style.position = 'relative';
    }

    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
    noBtn.style.transition = 'all 0.15s ease';

    hintText.textContent = funnyMessages[messageIndex % funnyMessages.length];
    hintText.style.opacity = '1';
    messageIndex++;

    const yesBtn = document.getElementById('yesBtn');
    const scale = Math.min(1 + escapeCount * 0.05, 1.5);
    yesBtn.style.transform = `scale(${scale})`;

    if (escapeCount > 5) {
        const shrink = Math.max(1 - (escapeCount - 5) * 0.08, 0.5);
        noBtn.style.transform = `scale(${shrink})`;
    }

    if (escapeCount > 10) {
        noBtn.style.opacity = Math.max(1 - (escapeCount - 10) * 0.1, 0.2);
    }
}

noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton(e);
}, { passive: false });

noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton(e);
});

// ─── Yes Button ───
function sayYes() {
    const yesBtn = document.getElementById('yesBtn');

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createBurstHeart(yesBtn);
        }, i * 50);
    }

    yesBtn.style.transform = 'scale(1.3)';
    yesBtn.innerHTML = '<span class="btn-text">💖💖💖</span>';

    setTimeout(() => {
        window.location.href = 'yes.html';
    }, 800);
}

function createBurstHeart(element) {
    const heart = document.createElement('div');
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.cssText = `
        position: fixed;
        font-size: ${16 + Math.random() * 20}px;
        pointer-events: none;
        z-index: 9999;
        left: ${element.getBoundingClientRect().left + element.offsetWidth / 2}px;
        top: ${element.getBoundingClientRect().top + element.offsetHeight / 2}px;
        transition: all ${0.5 + Math.random() * 0.5}s ease-out;
        opacity: 1;
    `;

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
        heart.style.left = `${parseFloat(heart.style.left) + (Math.random() - 0.5) * 300}px`;
        heart.style.top = `${parseFloat(heart.style.top) - Math.random() * 300}px`;
        heart.style.opacity = '0';
        heart.style.transform = `scale(${0.5 + Math.random()}) rotate(${Math.random() * 360}deg)`;
    });

    setTimeout(() => heart.remove(), 1000);
}

// ─── Cursor heart trail ───
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.85) {
        const trail = document.createElement('div');
        trail.textContent = '💗';
        trail.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            font-size: ${8 + Math.random() * 12}px;
            pointer-events: none;
            z-index: 9999;
            opacity: 1;
            transition: all 1s ease-out;
        `;
        document.body.appendChild(trail);

        requestAnimationFrame(() => {
            trail.style.top = `${e.clientY - 40 - Math.random() * 30}px`;
            trail.style.left = `${e.clientX + (Math.random() - 0.5) * 40}px`;
            trail.style.opacity = '0';
            trail.style.transform = 'scale(0.3)';
        });

        setTimeout(() => trail.remove(), 1000);
    }
});
