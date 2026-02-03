/**
 * GLOBAL NAVIGATION UTILITY
 * Handles the persistent nav bar across all 7 pages.
 */

(function () {
    const pages = [
        'index.html',
        'page2.html',
        'page3.html',
        'page4.html',
        'page5.html',
        'page6.html',
        'page7.html'
    ];

    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    const currentIndex = pages.indexOf(currentFile);

    function initNav() {
        if (currentIndex === -1) return;

        // 1. Create Nav Bar
        const nav = document.createElement('div');
        nav.className = 'global-nav';

        // Previous Button
        const prevBtn = document.createElement('button');
        prevBtn.className = 'nav-arrow';
        prevBtn.innerHTML = '▲'; // Up for previous
        prevBtn.disabled = currentIndex === 0;
        prevBtn.onclick = () => transitionTo(pages[currentIndex - 1]);

        // Indicator Dots
        const indicator = document.createElement('div');
        indicator.className = 'page-indicator';
        pages.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.className = `dot ${i === currentIndex ? 'active' : ''}`;
            indicator.appendChild(dot);
        });

        // Next Button
        const nextBtn = document.createElement('button');
        nextBtn.className = 'nav-arrow';
        nextBtn.innerHTML = '▼'; // Down for next

        // Specific logic for locking Next on Game Page (Page 5)
        if (currentFile === 'page5.html') {
            nextBtn.id = 'global-next-btn';
            nextBtn.disabled = true; // Locked until win
        } else if (currentIndex === pages.length - 1) {
            nextBtn.disabled = true;
        }

        nextBtn.onclick = () => {
            if (nextBtn.disabled) return;
            transitionTo(pages[currentIndex + 1]);
        };

        // Assemble
        nav.appendChild(prevBtn);
        nav.appendChild(indicator);
        nav.appendChild(nextBtn);
        document.body.appendChild(nav);

        // 2. Restart Option (Page 7 only)
        if (currentFile === 'page7.html') {
            const restart = document.createElement('button');
            restart.className = 'restart-btn';
            restart.innerHTML = '✨ <span class="restart-tooltip">Start the journey again</span>';
            restart.onclick = () => transitionTo('index.html');
            document.body.appendChild(restart);
        }
    }

    function transitionTo(url) {
        // Simple star-fade effect
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: radial-gradient(circle, #ff75a0, #050a1f);
            z-index: 9999; opacity: 0; transition: opacity 0.8s ease;
            pointer-events: none;
        `;
        document.body.appendChild(overlay);

        requestAnimationFrame(() => {
            overlay.style.opacity = '1';
            setTimeout(() => {
                window.location.href = url;
            }, 800);
        });
    }

    // Run on load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initNav);
    } else {
        initNav();
    }

    // Expose unlock for the game
    window.unlockNext = function () {
        const btn = document.getElementById('global-next-btn');
        if (btn) {
            btn.disabled = false;
            btn.style.opacity = '1';
            btn.classList.add('pulse-glow');
        }
    };
})();
