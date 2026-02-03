/**
 * PAGE 7 - FINAL PROPOSAL SCRIPT (CLEAN REWRITE)
 */

document.addEventListener('DOMContentLoaded', () => {
    // Select elements from the rewritten page7.html
    const victoryImg = document.getElementById('victory-couple');
    const finalQuestion = document.getElementById('final-question');
    const btnContainer = document.querySelector('.choice-btns');
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const successScreen = document.getElementById('success-screen');
    const heartsExplosionContainer = document.getElementById('final-hearts-container');

    // 1. STARFIELD ANIMATION
    const canvas = document.getElementById('starfield-final');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
        window.addEventListener('resize', resize);
        resize();
        let stars = [];
        for (let i = 0; i < 200; i++) stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.5,
            o: Math.random()
        });
        function animateStars() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            stars.forEach(s => {
                s.o += 0.01;
                ctx.fillStyle = `rgba(255, 255, 255, ${0.4 + Math.abs(Math.sin(s.o)) * 0.6})`;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fill();
            });
            requestAnimationFrame(animateStars);
        }
        animateStars();
    }

    // 2. TIMED REVEAL SEQUENCE
    // Initial State
    victoryImg.style.opacity = '0';
    victoryImg.style.transform = 'scale(0.8) rotate(-5deg)';
    finalQuestion.style.opacity = '0';
    finalQuestion.style.transform = 'translateY(20px)';
    btnContainer.style.opacity = '0';
    btnContainer.style.transform = 'translateY(20px)';

    // Step 1: Victory Image Slides in
    setTimeout(() => {
        victoryImg.style.transition = 'all 1.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        victoryImg.style.opacity = '1';
        victoryImg.style.transform = 'scale(1) rotate(0deg)';
    }, 500);

    // Step 2: The Question Appears
    setTimeout(() => {
        finalQuestion.style.transition = 'all 1s ease';
        finalQuestion.style.opacity = '1';
        finalQuestion.style.transform = 'translateY(0)';
    }, 1500);

    // Step 3: Choice Buttons Fade In
    setTimeout(() => {
        btnContainer.style.transition = 'all 1s ease';
        btnContainer.style.opacity = '1';
        btnContainer.style.transform = 'translateY(0)';
    }, 2500);

    // 3. THE "NO" BUTTON JUMP LOGIC
    noBtn.addEventListener('mouseover', () => {
        const x = Math.random() * (window.innerWidth - 120);
        const y = Math.random() * (window.innerHeight - 60);
        noBtn.style.position = 'fixed';
        noBtn.style.left = x + 'px';
        noBtn.style.top = y + 'px';
        noBtn.style.zIndex = '5000';
    });

    // 4. THE "YES" BUTTON CELEBRATION
    yesBtn.addEventListener('click', () => {
        successScreen.style.display = 'flex';
        createHeartsExplosion();
    });

    function createHeartsExplosion() {
        for (let i = 0; i < 60; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '💖';
                heart.style.position = 'fixed';
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.bottom = '-50px';
                heart.style.fontSize = (Math.random() * 2 + 1.5) + 'rem';
                heart.style.zIndex = '2000';
                heart.style.transition = `all ${Math.random() * 2 + 3}s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
                heartsExplosionContainer.appendChild(heart);

                requestAnimationFrame(() => {
                    heart.style.transform = `translateY(-120vh) rotate(${Math.random() * 360}deg)`;
                    heart.style.opacity = '0';
                });

                setTimeout(() => heart.remove(), 5000);
            }, i * 60);
        }
    }
});
