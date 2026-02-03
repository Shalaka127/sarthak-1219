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

// Page 3 Logic
document.addEventListener('DOMContentLoaded', () => {
    const introTitle = document.getElementById('intro-title');
    const introName = document.getElementById('intro-name');
    const descLines = document.querySelectorAll('.desc-line');
    const continueBtn = document.getElementById('start-adventure');
    const astronaut = document.getElementById('astronaut-intro-wrapper');
    const speechBubble = document.getElementById('speech-bubble-p3');

    // Startup Sequence
    setTimeout(() => {
        introTitle.classList.add('visible');
    }, 500);

    setTimeout(() => {
        introName.classList.add('visible');
    }, 1200);

    descLines.forEach((line, index) => {
        setTimeout(() => {
            line.classList.add('visible');
            createFloatingHeart(introName.offsetLeft + (Math.random() * introName.offsetWidth), introName.offsetTop);
        }, 2200 + (index * 800));
    });

    setTimeout(() => {
        continueBtn.classList.add('visible');
    }, 5500);

    // Micro-interactions
    astronaut.addEventListener('mouseenter', () => {
        // Astronaut waves (using class or manual transform)
        astronaut.style.transform = 'scale(1.1) rotate(5deg)';
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'absolute';
        heart.style.top = '0';
        heart.style.right = '0';
        heart.style.fontSize = '2rem';
        heart.animate([
            { transform: 'translateY(0) scale(1)', opacity: 1 },
            { transform: 'translateY(-50px) scale(1.5)', opacity: 0 }
        ], { duration: 1000 });
        astronaut.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    });

    astronaut.addEventListener('mouseleave', () => {
        astronaut.style.transform = 'scale(1) rotate(0deg)';
    });

    astronaut.addEventListener('click', () => {
        astronaut.classList.add('spinning');
        speechBubble.classList.remove('hidden');
        speechBubble.classList.add('visible');

        setTimeout(() => {
            astronaut.classList.remove('spinning');
        }, 1000);

        setTimeout(() => {
            speechBubble.classList.remove('visible');
            speechBubble.classList.add('hidden');
        }, 3000);
    });

    function createFloatingHeart(x, y) {
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'fixed';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = '20px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '5';
        document.body.appendChild(heart);

        heart.animate([
            { transform: 'translateY(0) scale(1)', opacity: 1 },
            { transform: `translate(${(Math.random() - 0.5) * 100}px, -150px) scale(2)`, opacity: 0 }
        ], {
            duration: 2000,
            easing: 'ease-out'
        }).onfinish = () => heart.remove();
    }

    // CTA Logic
    continueBtn.addEventListener('click', () => {
        astronaut.classList.add('fly-away');
        document.querySelector('.intro-details').classList.add('page-fade-out');

        // Final heart burst
        for (let i = 0; i < 15; i++) {
            setTimeout(() => createFloatingHeart(window.innerWidth / 2, window.innerHeight / 2), i * 50);
        }

        setTimeout(() => {
            window.location.href = "page4.html";
        }, 1500);
    });

    // Audio Toggle
    const audioBtn = document.getElementById('audio-toggle');
    let isMuted = localStorage.getItem('muted') === 'true';

    function updateAudioIcon() {
        if (audioBtn) audioBtn.querySelector('.icon').textContent = isMuted ? '🔇' : '🔊';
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
