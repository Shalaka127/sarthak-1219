// Starfield Canvas Shared Logic
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let stars = [];
const starCount = 150;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Star {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speed = Math.random() * 0.2;
        this.opacity = Math.random();
        this.opacitySpeed = 0.01 + Math.random() * 0.02;
        this.dir = Math.random() > 0.5 ? 1 : -1;
    }

    update() {
        this.y += this.speed;
        this.opacity += this.opacitySpeed * this.dir;
        if (this.opacity > 1 || this.opacity < 0.2) this.dir *= -1;
        if (this.y > canvas.height) this.y = -10;
    }

    draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initStars() {
    for (let i = 0; i < starCount; i++) stars.push(new Star());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => { s.update(); s.draw(); });
    requestAnimationFrame(animate);
}

initStars();
animate();

// Page 2 Specific Logic
document.addEventListener('DOMContentLoaded', () => {
    const startDate = new Date('2024-07-10T00:00:00');
    const timerCards = document.querySelectorAll('.timer-card');
    const countdownTitle = document.getElementById('countdown-title');
    const supportingText = document.getElementById('supporting-text');
    const calendarSection = document.getElementById('calendar-section');
    const continueBtn = document.getElementById('continue-mission');
    const valentineDay = document.getElementById('valentine-day');
    const speechBubble = document.getElementById('speech-bubble');

    // Startup Sequence
    document.body.classList.add('warping');
    setTimeout(() => {
        document.body.classList.remove('warping');

        // Appear title
        setTimeout(() => countdownTitle.classList.add('visible'), 500);

        // Appear timer cards sequentially
        timerCards.forEach((card, index) => {
            setTimeout(() => card.classList.add('visible'), 1000 + (index * 200));
        });

        // Supporting text and calendar
        setTimeout(() => supportingText.classList.add('visible'), 2000);
        setTimeout(() => calendarSection.classList.add('visible'), 2500);
        setTimeout(() => continueBtn.classList.add('visible'), 3500);
    }, 1000);

    // Countdown Timer Logic
    function updateCountdown() {
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.querySelector('[data-unit="days"] .number').textContent = String(days).padStart(2, '0');
        document.querySelector('[data-unit="hours"] .number').textContent = String(hours).padStart(2, '0');
        document.querySelector('[data-unit="minutes"] .number').textContent = String(minutes).padStart(2, '0');
        document.querySelector('[data-unit="seconds"] .number').textContent = String(seconds).padStart(2, '0');
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    // Micro-interactions
    valentineDay.addEventListener('click', (e) => {
        createHeartBurst(e.clientX, e.clientY);
        speechBubble.classList.remove('hidden');
        speechBubble.classList.add('visible');

        setTimeout(() => {
            speechBubble.classList.remove('visible');
            speechBubble.classList.add('hidden');
        }, 3000);
    });

    function createHeartBurst(x, y) {
        for (let i = 0; i < 8; i++) {
            const burst = document.createElement('div');
            burst.innerHTML = '💖';
            burst.style.position = 'fixed';
            burst.style.left = x + 'px';
            burst.style.top = y + 'px';
            burst.style.fontSize = '24px';
            burst.style.pointerEvents = 'none';
            burst.style.zIndex = '2000';
            document.body.appendChild(burst);

            const angle = Math.random() * Math.PI * 2;
            const dist = 60 + Math.random() * 60;
            const dx = Math.cos(angle) * dist;
            const dy = Math.sin(angle) * dist;

            burst.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${dx}px, ${dy}px) scale(2)`, opacity: 0 }
            ], {
                duration: 1500,
                easing: 'ease-out'
            }).onfinish = () => burst.remove();
        }
    }

    // CTA Click Logic
    continueBtn.addEventListener('click', () => {
        document.querySelector('.page-content').classList.add('page-fade-out');
        setTimeout(() => {
            window.location.href = "page3.html";
        }, 1200);
    });

    // Parallax
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX - window.innerWidth / 2) / 60;
        const y = (e.clientY - window.innerHeight / 2) / 60;
        const astronaut = document.getElementById('astronaut-wrapper');
        if (astronaut) {
            astronaut.style.transform = `translate(${x}px, ${y}px) rotate(${x / 2}deg)`;
        }
    });

    // Audio Toggle
    const audioBtn = document.getElementById('audio-toggle');
    let isMuted = localStorage.getItem('muted') === 'true';

    function updateAudioIcon() {
        if (audioBtn) {
            audioBtn.querySelector('.icon').textContent = isMuted ? '🔇' : '🔊';
        }
    }

    updateAudioIcon();

    if (audioBtn) {
        audioBtn.addEventListener('click', () => {
            isMuted = !isMuted;
            localStorage.setItem('muted', isMuted);
            updateAudioIcon();
        });
    }
});
