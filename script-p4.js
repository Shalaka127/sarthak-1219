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

// Page 4 Logic
const questions = [
    {
        id: 1,
        question: "Who is always right?",
        options: ["Sarthak", "Shalaka"],
        correct: "Shalaka",
        quirk: "Choose wisely 👀",
        reaction: (choice) => {
            if (choice === "Shalaka") {
                createHeartBurstEvent();
                return "Correct. Sarthak’s smartest decision was choosing Shalaka.";
            }
            return "Try again... Hint: She's the boss.";
        }
    },
    {
        id: 2,
        question: "Who fell first?",
        options: ["Sarthak", "Shalaka"],
        correct: "Sarthak",
        quirk: "Think about those late nights... 😌",
        reaction: (choice) => {
            if (choice === "Sarthak") {
                bombardEmojis(['😤', '💗'], 5);
                return "Hmm… I still remember what you said 😤 \"I'm also going with a girl who's not that beautiful...\"";
            }
            return "Are you sure? 🤨";
        }
    },
    {
        id: 3,
        question: "What is Sarthak's favorite pet name?",
        options: ["Pilu", "Mokal", "Lal Gandhya", "Love"],
        quirk: "No pressure at all 😌",
        reaction: (choice) => {
            if (choice === "Lal Gandhya") {
                bombardEmojis(['🍑', '🔴', '🍑'], 30, true);
                return "Correct. Obviously. Elite choice.";
            } else if (choice === "Mokal") {
                bombardEmojis(['😐', '🙄'], 3);
                return "Meh.";
            } else if (choice === "Pilu") {
                bombardEmojis(['🥹', '💖'], 3);
                return "Hmm… cute. But there's one more.";
            } else {
                bombardEmojis(['😌', '✋'], 3);
                return "Ah… no. We're not that typical.";
            }
        }
    },
    {
        id: 4,
        question: "Who steals food but denies it?",
        options: ["Sarthak", "Shalaka"],
        quirk: "The fry-thief knows... 👀",
        reaction: (choice) => {
            if (choice === "Sarthak") return "Yeah. You guessed it right.";
            return "Excuse me. I'm a food lover, not a thief.";
        }
    },
    {
        id: 5,
        question: "Who would survive longer in space?",
        options: ["Shalaka", "Sarthak"],
        quirk: "Oxygen is limited! 🚀",
        reaction: (choice) => {
            if (choice === "Shalaka") return "Brains + trauma = survival skills.";
            return "Nah. \"Mamaaa… my mom isn't in space 😭\"";
        }
    },
    {
        id: 6,
        question: "Who gets annoyed but loves harder?",
        options: ["Shalaka", "Sarthak"],
        quirk: "The final test 💖",
        reaction: (choice) => {
            if (choice === "Shalaka") return "Annoyed? Yes. Loving? Even more.";
            return "Everyone knows it's Shalaka 💖";
        }
    }
];

let currentQuestionIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
    const qContainer = document.getElementById('question-container');
    const finalScreen = document.getElementById('final-screen');
    const quizBox = document.getElementById('quiz-box');
    const quizWrapper = document.getElementById('quiz-wrapper');

    function showQuestion(index) {
        if (index >= questions.length) {
            quizWrapper.style.display = 'none';
            finalScreen.classList.remove('hidden');
            return;
        }

        const q = questions[index];
        const card = document.createElement('div');
        card.className = 'question-card';
        card.innerHTML = `
            <p class="quirk-text">${q.quirk || ""}</p>
            <h3>${q.question}</h3>
            <div class="stars-divider">✨ ✨ ✨</div>
            <div class="options-grid">
                ${q.options.map(opt => `<button class="option-btn">${opt}</button>`).join('')}
            </div>
            <div id="result-box" class="result-overlay hidden" style="background: rgba(0,0,0,0.5); border-radius: 12px;">
                <p class="result-text"></p>
                <button id="next-q" class="cta-btn small" style="margin-top: 8px; font-size: 0.9rem; padding: 6px 15px;">Next ➡</button>
            </div>
        `;

        qContainer.innerHTML = '';
        qContainer.appendChild(card);

        const btns = card.querySelectorAll('.option-btn:not(#next-q)');
        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                const choice = btn.textContent;
                const reaction = q.reaction(choice);
                const resultBox = card.querySelector('#result-box');
                const resultText = resultBox.querySelector('.result-text');

                resultText.textContent = reaction;
                resultBox.classList.remove('hidden');

                // Visual Feedback
                const isCorrect = (q.correct && choice === q.correct) || (!q.correct && reaction.toLowerCase().includes("correct"));
                if (isCorrect) {
                    quizBox.classList.add('quiz-warm');
                    setTimeout(() => quizBox.classList.remove('quiz-warm'), 800);
                } else {
                    quizBox.classList.add('quiz-shake');
                    setTimeout(() => quizBox.classList.remove('quiz-shake'), 400);
                }

                btns.forEach(b => {
                    b.disabled = true;
                    b.style.pointerEvents = 'none'; // Essential lock
                    if (b !== btn) b.style.opacity = '0.3';
                });
                btn.style.boxShadow = '0 0 20px var(--accent-pink)';
            });
        });

        card.querySelector('#next-q').addEventListener('click', () => {
            currentQuestionIndex++;
            showQuestion(currentQuestionIndex);
        });
    }

    showQuestion(0);

    document.getElementById('start-game-mission').addEventListener('click', () => {
        window.location.href = "page5.html";
    });
});

function createHeartBurstEvent() {
    for (let i = 0; i < 12; i++) createFloatingEmoji('💖');
}

function bombardEmojis(emojiList, count, shake = false) {
    if (shake) {
        document.body.classList.add('screen-shake');
        setTimeout(() => document.body.classList.remove('screen-shake'), 3000);
    }
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const emoji = emojiList[Math.floor(Math.random() * emojiList.length)];
            createFloatingEmoji(emoji, true);
        }, i * 150);
    }
}

function createFloatingEmoji(emoji, isBombard = false) {
    const el = document.createElement('div');
    el.innerHTML = emoji;
    el.style.position = 'fixed';
    el.style.zIndex = '5000';
    el.style.pointerEvents = 'none';

    if (isBombard) {
        el.style.left = Math.random() * 100 + 'vw';
        el.style.bottom = '-50px';
        el.style.fontSize = '2rem';
        document.body.appendChild(el);
        el.animate([
            { transform: 'translateY(0)', opacity: 1 },
            { transform: `translate(${(Math.random() - 0.5) * 300}px, -110vh)`, opacity: 0 }
        ], { duration: 2500 }).onfinish = () => el.remove();
    } else {
        el.style.left = Math.random() * 100 + 'vw';
        el.style.top = Math.random() * 100 + 'vh';
        el.style.fontSize = '2.2rem';
        document.body.appendChild(el);
        el.animate([
            { transform: 'translateY(0) scale(1)', opacity: 1 },
            { transform: `translate(${(Math.random() - 0.5) * 400}px, -200px) scale(2)`, opacity: 0 }
        ], { duration: 1800 }).onfinish = () => el.remove();
    }
}
