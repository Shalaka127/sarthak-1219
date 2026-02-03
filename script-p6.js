/**
 * PAGE 6 - CELEBRATION SCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. STARFIELD
    const canvas = document.getElementById('starfield-p6');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        let stars = [];
        for (let i = 0; i < 150; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 1.5,
                s: Math.random() * 0.2 + 0.1
            });
        }

        function anim() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "white";
            stars.forEach(s => {
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fill();
                s.y -= s.s;
                if (s.y < -10) s.y = canvas.height + 10;
            });
            requestAnimationFrame(anim);
        }
        anim();
    }

    // 2. DRIFTING HEARTS
    const container = id('hearts-bg');
    const createHeart = () => {
        const h = document.createElement('div');
        h.className = 'floating-heart-p6';
        h.innerHTML = ['💖', '❤️', '💞', '✨'][Math.floor(Math.random() * 4)];
        h.style.left = Math.random() * 100 + 'vw';
        h.style.animationDuration = (Math.random() * 3 + 4) + 's';
        h.style.fontSize = (Math.random() * 1 + 1) + 'rem';
        container.appendChild(h);
        setTimeout(() => h.remove(), 6000);
    };
    setInterval(createHeart, 400);

    // 3. NAVIGATION
    const continueBtn = id('continue-btn');
    if (continueBtn) {
        continueBtn.onclick = () => {
            // Outward animations
            id('sarthak-victory').style.transform = 'translateY(-100vh) scale(0.5)';
            id('shalaka-reunion').style.transform = 'translateY(-100vh) scale(0.5)';
            document.querySelector('.trophy-wrapper').style.opacity = '0';
            document.querySelector('.text-content-p6').style.opacity = '0';
            continueBtn.style.opacity = '0';

            setTimeout(() => {
                window.location.href = 'page7.html';
            }, 1000);
        };
    }

    function id(s) { return document.getElementById(s); }
});
