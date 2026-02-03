/**
 * MISSION SHALAKA - GAME ENGINE - V10 (EASY MODE & HEART CLUSTERS)
 */

(function () {
    // --- State ---
    const state = {
        running: false,
        score: 0,
        lives: 3,
        invincible: false,
        player: { x: 100, y: 300, vx: 0, vy: 0, w: 60, h: 80, isJumping: false, dir: 1 },
        keys: {},
        platforms: [],
        hearts: [],
        obstacles: [],
        camX: 0
    };

    const SETTINGS = {
        gravity: 0.55,
        jump: -16,
        speed: 8,
        target: 12,
        invincibilityDuration: 2000 // 2 seconds
    };

    // --- References ---
    const startBtn = document.getElementById('start-mission-btn');
    const retryBtn = document.getElementById('retry-game-btn');
    const introOverlay = document.getElementById('game-intro');
    const failOverlay = document.getElementById('game-fail');
    const winOverlay = document.getElementById('game-win');
    const world = document.getElementById('game-world');
    const playerEl = document.getElementById('player');
    const scoreText = document.getElementById('score');
    const livesText = document.getElementById('lives');
    const canvas = document.getElementById('starfield');

    // --- Starfield ---
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
        window.addEventListener('resize', resize);
        resize();
        let stars = [];
        for (let i = 0; i < 100; i++) stars.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 1.5, s: Math.random() * 0.8 });
        function drawStars() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "white";
            stars.forEach(s => {
                s.y += s.s; if (s.y > canvas.height) s.y = -5;
                ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
            });
            requestAnimationFrame(drawStars);
        }
        drawStars();
    }

    // --- Build Level ---
    function build() {
        state.platforms = []; state.hearts = []; state.obstacles = [];
        state.score = 0; if (scoreText) scoreText.textContent = "0";
        state.lives = 3; if (livesText) livesText.textContent = "3";
        state.player.x = 100; state.player.y = 300; state.player.vx = 0; state.player.vy = 0; state.camX = 0;
        state.invincible = false;
        playerEl.classList.remove('flicker');

        // Strong Starting Ground
        state.platforms.push({ x: 0, y: 550, w: 1000, h: 300 });

        // Generate Easier Journey
        for (let i = 1; i <= 25; i++) {
            let px = i * 450 + (Math.random() * 100);
            let py = 250 + Math.random() * 250;
            let pw = 300; // Wider platforms for easier landing
            state.platforms.push({ x: px, y: py, w: pw, h: 40 });

            // HEART CLUSTERS: Place 3-4 hearts on certain platforms
            if (i % 2 === 0 && state.hearts.length < SETTINGS.target + 5) {
                for (let j = 0; j < 3; j++) {
                    state.hearts.push({
                        x: px + 50 + (j * 60),
                        y: py - 60,
                        id: state.hearts.length,
                        collected: false
                    });
                }
            }

            // Aliens: Patrol patterns
            if (i % 3 === 0) {
                state.obstacles.push({
                    x: px + 50,
                    baseX: px + 50,
                    y: py - 80,
                    e: '👾',
                    range: pw - 100,
                    speed: 2,
                    dir: 1,
                    id: state.obstacles.length
                });
            }
        }

        // Final goal
        state.platforms.push({ x: 12000, y: 500, w: 1000, h: 300 });

        // DOM Sync
        world.innerHTML = '';
        world.appendChild(playerEl);

        state.platforms.forEach(p => {
            const d = document.createElement('div');
            d.className = 'platform';
            Object.assign(d.style, { left: p.x + 'px', top: p.y + 'px', width: p.w + 'px', height: p.h + 'px', position: 'absolute' });
            world.appendChild(d);
        });
        state.hearts.forEach(h => {
            const d = document.createElement('div');
            d.className = 'heart-collectible';
            d.id = 'h-' + h.id; d.innerHTML = '💖';
            Object.assign(d.style, { left: h.x + 'px', top: h.y + 'px', position: 'absolute' });
            world.appendChild(d);
        });
        state.obstacles.forEach(o => {
            const d = document.createElement('div');
            d.className = 'alien-obstacle';
            d.id = 'o-' + o.id; d.innerHTML = o.e;
            d.style.cssText = `left:${o.x}px; top:${o.y}px; position:absolute; filter: drop-shadow(0 0 10px red);`;
            world.appendChild(d);
        });
    }

    // --- Damage System ---
    function takeDamage() {
        if (state.invincible) return;

        state.lives--;
        if (livesText) livesText.textContent = state.lives;

        if (state.lives <= 0) {
            state.running = false;
            if (failOverlay) failOverlay.classList.remove('hidden');
        } else {
            // Trigger Invincibility
            state.invincible = true;
            playerEl.classList.add('flicker');
            setTimeout(() => {
                state.invincible = false;
                playerEl.classList.remove('flicker');
            }, SETTINGS.invincibilityDuration);
        }
    }

    // --- Death (Falling) ---
    function handleFall() {
        state.lives--;
        if (livesText) livesText.textContent = state.lives;

        if (state.lives <= 0) {
            state.running = false;
            if (failOverlay) failOverlay.classList.remove('hidden');
        } else {
            // Respawn logic for falling
            state.running = false;
            playerEl.style.opacity = '0';
            setTimeout(() => {
                // Respawn at the SAME X position (or slightly back for safety)
                state.player.x = Math.max(100, state.player.x - 50);
                state.player.y = -100; // Drop from the top of the screen
                state.player.vx = 0;
                state.player.vy = 0;
                playerEl.style.opacity = '1';
                state.running = true;
                state.invincible = true;
                playerEl.classList.add('flicker');

                // CRITICAL: Restart the game loop since it stopped when state.running became false
                loop();

                setTimeout(() => {
                    state.invincible = false;
                    playerEl.classList.remove('flicker');
                }, SETTINGS.invincibilityDuration);
            }, 500);
        }
    }

    // --- Loop ---
    function loop() {
        if (!state.running) return;

        // Physics
        state.player.vy += SETTINGS.gravity;
        if (state.keys['ArrowLeft'] || state.keys['KeyA']) {
            state.player.vx = -SETTINGS.speed; state.player.dir = -1;
        } else if (state.keys['ArrowRight'] || state.keys['KeyD']) {
            state.player.vx = SETTINGS.speed; state.player.dir = 1;
        } else {
            state.player.vx *= 0.85;
        }

        if ((state.keys['Space'] || state.keys['ArrowUp']) && !state.player.isJumping) {
            state.player.vy = SETTINGS.jump; state.player.isJumping = true;
        }

        state.player.x += state.player.vx;
        state.player.y += state.player.vy;

        // Platform Collisions
        state.platforms.forEach(p => {
            if (state.player.x + 40 > p.x && state.player.x < p.x + p.w) {
                if (state.player.y + state.player.h > p.y && state.player.y + state.player.h < p.y + p.h + state.player.vy + 2) {
                    if (state.player.vy > 0) {
                        state.player.y = p.y - state.player.h;
                        state.player.vy = 0; state.player.isJumping = false;
                    }
                }
            }
        });

        // Alien Logic (Damage but no stop)
        state.obstacles.forEach(o => {
            o.x += o.speed * o.dir;
            if (o.x > o.baseX + o.range || o.x < o.baseX) o.dir *= -1;
            const oEl = document.getElementById('o-' + o.id);
            if (oEl) {
                oEl.style.left = o.x + 'px';
                oEl.style.transform = `scaleX(${o.dir})`;
            }
            if (!state.invincible && Math.hypot(state.player.x - o.x, state.player.y - o.y) < 55) {
                takeDamage();
            }
        });

        // Fail / Win
        if (state.player.y > 1500) handleFall();

        state.hearts.forEach(h => {
            if (!h.collected && Math.abs(state.player.x - h.x) < 50 && Math.abs(state.player.y - h.y) < 60) {
                h.collected = true; state.score++;
                if (scoreText) scoreText.textContent = state.score;
                const hEl = document.getElementById('h-' + h.id);
                if (hEl) hEl.style.display = 'none';
                if (state.score >= SETTINGS.target && !state.won_flag) {
                    state.won_flag = true; win();
                }
            }
        });

        state.camX = -state.player.x + (window.innerWidth / 3);
        if (state.camX > 0) state.camX = 0;
        playerEl.style.transform = `translate(${state.player.x}px, ${state.player.y}px) scaleX(${state.player.dir})`;
        world.style.transform = `translateX(${state.camX}px)`;

        requestAnimationFrame(loop);
    }

    function win() {
        state.running = false;
        if (winOverlay) {
            winOverlay.classList.remove('hidden');
            winOverlay.style.display = 'flex';
        }

        // Final Page Transition
        setTimeout(() => {
            if (window.unlockNext) window.unlockNext();
            window.location.href = 'page6.html';
        }, 3000);
    }

    // --- Inputs ---
    window.addEventListener('keydown', (e) => { state.keys[e.code] = true; if (e.code === "Space") e.preventDefault(); });
    window.addEventListener('keyup', (e) => state.keys[e.code] = false);

    const setupMob = (id, k) => {
        const b = document.getElementById(id); if (!b) return;
        b.addEventListener('touchstart', (e) => { e.preventDefault(); state.keys[k] = true; });
        b.addEventListener('touchend', () => state.keys[k] = false);
        b.addEventListener('mousedown', () => state.keys[k] = true);
        b.addEventListener('mouseup', () => state.keys[k] = false);
    };
    setupMob('m-left', 'ArrowLeft'); setupMob('m-right', 'ArrowRight'); setupMob('m-jump', 'Space');

    if (startBtn) startBtn.onclick = () => { introOverlay.classList.add('hidden'); state.running = true; build(); loop(); };
    if (retryBtn) retryBtn.onclick = () => { failOverlay.classList.add('hidden'); state.running = true; build(); loop(); };

})();
