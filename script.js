// Starfield and Drifting Hearts Canvas
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let stars = [];
let hearts = [];
const starCount = 150;
const heartCount = 20;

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

class Heart {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 50;
        this.size = 5 + Math.random() * 15;
        this.speed = 0.5 + Math.random() * 1;
        this.oscillation = Math.random() * 2;
        this.oscillationSpeed = 0.02 + Math.random() * 0.03;
        this.time = Math.random() * 100;
        this.opacity = 0.3 + Math.random() * 0.5;
    }

    update() {
        this.y -= this.speed;
        this.x += Math.sin(this.time) * this.oscillation;
        this.time += this.oscillationSpeed;
        if (this.y < -50) this.reset();
    }

    draw() {
        ctx.fillStyle = `rgba(255, 117, 160, ${this.opacity})`;
        ctx.font = `${this.size}px serif`;
        ctx.fillText('❤', this.x, this.y);
    }
}

function initParticles() {
    for (let i = 0; i < starCount; i++) stars.push(new Star());
    for (let i = 0; i < heartCount; i++) hearts.push(new Heart());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => { s.update(); s.draw(); });
    hearts.forEach(h => { h.update(); h.draw(); });
    requestAnimationFrame(animate);
}

initParticles();
animate();

// Sequence Logic
document.addEventListener('DOMContentLoaded', () => {
    const mainTitle = document.getElementById('main-title');
    const poemLines = document.querySelectorAll('.poem-line');
    const subtitle = document.getElementById('subtitle');
    const ctaBtn = document.getElementById('start-mission');
    const astronautWrapper = document.getElementById('astronaut-wrapper');
    const heartPop = document.getElementById('heart-pop');

    // Initial sequence
    setTimeout(() => {
        mainTitle.classList.add('visible');
    }, 1000);

    // Fade in poem lines
    poemLines.forEach((line, index) => {
        setTimeout(() => {
            line.classList.add('visible');
        }, 2500 + (index * 800));
    });

    // Subtitle and CTA
    setTimeout(() => {
        subtitle.classList.add('visible');
    }, 6000);

    setTimeout(() => {
        ctaBtn.classList.add('visible');
    }, 7500);

    // Micro-interactions
    astronautWrapper.addEventListener('mouseenter', () => {
        heartPop.style.opacity = '1';
        heartPop.style.transform = 'translateY(-40px) scale(1.5)';
        setTimeout(() => {
            heartPop.style.opacity = '0';
            heartPop.style.transform = 'translateY(0) scale(1)';
        }, 1000);
    });

    document.addEventListener('click', (e) => {
        if (e.target.id === 'start-mission') return;
        createHeartBurst(e.clientX, e.clientY);
    });

    function createHeartBurst(x, y) {
        for (let i = 0; i < 5; i++) {
            const burst = document.createElement('div');
            burst.innerHTML = '💖';
            burst.style.position = 'fixed';
            burst.style.left = x + 'px';
            burst.style.top = y + 'px';
            burst.style.fontSize = '20px';
            burst.style.pointerEvents = 'none';
            burst.style.zIndex = '1000';
            document.body.appendChild(burst);

            const angle = Math.random() * Math.PI * 2;
            const dist = 50 + Math.random() * 50;
            const dx = Math.cos(angle) * dist;
            const dy = Math.sin(angle) * dist;

            burst.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${dx}px, ${dy}px) scale(2)`, opacity: 0 }
            ], {
                duration: 1000,
                easing: 'ease-out'
            }).onfinish = () => burst.remove();
        }
    }

    // CTA Click Logic
    ctaBtn.addEventListener('click', () => {
        const content = document.querySelector('.content-wrapper');
        content.classList.add('page-fade-out');

        // Swirl effect for particles
        hearts.forEach(h => {
            h.speed *= 5;
            h.oscillation *= 10;
        });

        setTimeout(() => {
            window.location.href = "page2.html";
        }, 1500);
    });

    // Parallax on Mouse Move
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX - window.innerWidth / 2) / 50;
        const y = (e.clientY - window.innerHeight / 2) / 50;

        astronautWrapper.style.transform = `translate(${x}px, ${y}px) rotate(${x / 2}deg)`;

        // Cursor Sparkles
        if (Math.random() > 0.95) {
            const star = document.createElement('div');
            star.innerHTML = Math.random() > 0.5 ? '⭐' : '✨';
            star.style.position = 'fixed';
            star.style.left = e.clientX + 'px';
            star.style.top = e.clientY + 'px';
            star.style.fontSize = '12px';
            star.style.pointerEvents = 'none';
            star.style.zIndex = '1000';
            star.style.color = '#fff';
            star.style.textShadow = '0 0 5px #fff';
            document.body.appendChild(star);

            star.animate([
                { transform: 'translateY(0) scale(1) rotate(0deg)', opacity: 0.8 },
                { transform: `translate(${(Math.random() - 0.5) * 40}px, 40px) scale(0) rotate(180deg)`, opacity: 0 }
            ], {
                duration: 1200,
                easing: 'ease-out'
            }).onfinish = () => star.remove();
        }
    });

    // Audio Toggle
    const audioBtn = document.getElementById('audio-toggle');
    let isMuted = true;
    audioBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        audioBtn.querySelector('.icon').textContent = isMuted ? '🔇' : '🔊';
        // In a real app, you would play/pause audio elements here
    });
});
