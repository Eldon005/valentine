/* ============================================
   VALENTINE'S WEBSITE - YES PAGE SCRIPT
   ============================================ */

// ─── Music Toggle ───
const ytAudio = document.getElementById('ytAudio');
const musicToggle = document.getElementById('musicToggle');
let musicPlaying = true;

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
const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💘', '💝', '♥️', '🩷', '🌹', '✨', '🥰'];

function createFallingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('falling-heart');
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    const size = Math.random() * 28 + 14;
    const left = Math.random() * 100;
    const duration = Math.random() * 5 + 4;
    const swayDuration = Math.random() * 3 + 2;
    const delay = Math.random() * 1;

    heart.style.cssText = `
        left: ${left}%;
        font-size: ${size}px;
        animation-duration: ${duration}s, ${swayDuration}s;
        animation-delay: ${delay}s, ${delay}s;
    `;

    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), (duration + delay) * 1000);
}

setInterval(createFallingHeart, 250);
for (let i = 0; i < 25; i++) {
    setTimeout(createFallingHeart, i * 100);
}

// ─── Fireworks Canvas ───
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.velocity = {
            x: (Math.random() - 0.5) * 8,
            y: (Math.random() - 0.5) * 8
        };
        this.alpha = 1;
        this.decay = 0.01 + Math.random() * 0.02;
        this.size = Math.random() * 3 + 1;
    }

    update() {
        this.velocity.y += 0.05;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= this.decay;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();
    }
}

const fireworkColors = [
    '#FF69B4', '#FF1493', '#DC143C', '#FFD700',
    '#FF007F', '#FFB6C1', '#FF6B6B', '#E74C6F',
    '#FF85A2', '#FFA07A'
];

let particles = [];

function createFirework() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.5;
    const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    const particleCount = 40 + Math.floor(Math.random() * 30);

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(x, y, color));
    }
}

function animateFireworks() {
    requestAnimationFrame(animateFireworks);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter(p => p.alpha > 0);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
}

animateFireworks();

function launchFireworks() {
    createFirework();
    setTimeout(launchFireworks, 800 + Math.random() * 2000);
}

for (let i = 0; i < 5; i++) {
    setTimeout(createFirework, i * 300);
}
setTimeout(launchFireworks, 2000);

// ─── Love Meter Animation ───
const loveMeter = document.getElementById('loveMeter');
if (loveMeter) {
    setTimeout(() => {
        loveMeter.style.width = '100%';
    }, 3200);
}

// ─── Mouse Cursor Trail ───
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.75) {
        const trail = document.createElement('div');
        const trailEmojis = ['💖', '✨', '💕', '🌟', '💗'];
        trail.textContent = trailEmojis[Math.floor(Math.random() * trailEmojis.length)];
        trail.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            font-size: ${10 + Math.random() * 14}px;
            pointer-events: none;
            z-index: 9999;
            opacity: 1;
            transition: all 1.2s ease-out;
        `;
        document.body.appendChild(trail);

        requestAnimationFrame(() => {
            trail.style.top = `${e.clientY - 50 - Math.random() * 40}px`;
            trail.style.left = `${e.clientX + (Math.random() - 0.5) * 50}px`;
            trail.style.opacity = '0';
            trail.style.transform = 'scale(0.2) rotate(180deg)';
        });

        setTimeout(() => trail.remove(), 1200);
    }
});

// ─── Click for bonus hearts ───
document.addEventListener('click', (e) => {
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.cssText = `
                position: fixed;
                left: ${e.clientX}px;
                top: ${e.clientY}px;
                font-size: ${14 + Math.random() * 20}px;
                pointer-events: none;
                z-index: 9999;
                opacity: 1;
                transition: all 1s ease-out;
            `;
            document.body.appendChild(heart);

            requestAnimationFrame(() => {
                const angle = (i / 8) * Math.PI * 2;
                const distance = 60 + Math.random() * 60;
                heart.style.left = `${e.clientX + Math.cos(angle) * distance}px`;
                heart.style.top = `${e.clientY + Math.sin(angle) * distance - 40}px`;
                heart.style.opacity = '0';
                heart.style.transform = `scale(0.3) rotate(${Math.random() * 360}deg)`;
            });

            setTimeout(() => heart.remove(), 1000);
        }, i * 60);
    }
});
