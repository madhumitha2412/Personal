// State definitions with branching logic
const states = [
    {
        id: 'landing',
        title: "Hi Dear",
        description: "I made something small…\nnot really an app, more like a little journey.",
        subtitle: "Step in if you’d like.",
        buttonText: "Start",
        next: 'confession'
    },
    {
        id: 'confession',
        title: "The Lift Off",
        lines: [
            "I wanted to explain how I feel directly...",
            "and for it to feel light... not heavy or pressuring.",
            "Because when we talk, everything feels lighter,",
            "like the noise around me fades for a moment."
        ],
        type: 'sequential',
        next: 'question'
    },
    {
        id: 'question',
        title: "A Simple Question",
        description: "Do you like me?",
        caption: "Just share your honest answer",
        back: 'confession',
        buttons: [
            { text: "Yes", action: 'goTo', target: 'slider', class: 'primary-btn' },
            { text: "No", action: 'goTo', target: 'slider', class: 'secondary-btn' },
            { text: "Still confused", action: 'goTo', target: 'slider', class: 'secondary-btn' }
        ]
    },
    {
        id: 'slider',
        title: "Depth of Feeling",
        description: "I didn’t want it to be just yes or no, because feelings usually aren’t that simple. That’s why I added a scale— because emotions have depth.",
        back: 'question',
        type: 'slider',
        min: 0,
        max: 100,
        value: 50,
        buttonText: "Next",
        next: 'like_me'
    },
    {
        id: 'like_me',
        title: "From the Heart ✨",
        description: "I also wanted to hear you. What you notice. What you feel. What you think about us, and about me.",
        back: 'slider',
        type: 'input',
        placeholder: "Share your heart's reflections here...",
        buttonText: "Continue Journey",
        next: 'life_changes'
    },

    {
        id: 'life_changes',
        title: "Moving Forward 🌱",
        description: "At the end, it’s about looking forward— who we want to become, what we’re ready to let go of.",
        back: 'like_me',
        type: 'input',
        placeholder: "Describe the change you wish to see in your life...",
        buttonText: "Embrace Change",
        next: 'summary'
    },
    {
        id: 'summary',
        title: "Zero Gravity Love",
        description: "There’s no pressure at the end.\nNo right or wrong outcome.\nJust a reflection of the journey.\n\nI just wanted to be honest with you.\nThat’s all.",
        buttonText: "Read My Heart...",
        next: 'letter_p1'
    },
    {
        id: 'letter_p1',
        title: "Something from my heart",
        lines: [
            "Hi dear,",
            "I just want to tell you something from my heart.",
            "My love for you isn’t something that can be measured.",
            "When I’m with you, I feel safe, calm, and comfortable.",
            "When I look into your eyes, everything else fades away...",
            "it’s just you and me."
        ],
        type: 'sequential',
        next: 'letter_p2'
    },
    {
        id: 'letter_p2',
        title: "Growth & Connection",
        lines: [
            "I know I’m quiet and it takes me time to match your vibe,",
            "but you always motivate me and help me grow,",
            "and that’s something I truly love about you.",
            "I love how you care for me, share everything with me,",
            "and always encourage me to reach higher."
        ],
        type: 'sequential',
        next: 'letter_p3'
    },
    {
        id: 'letter_p3',
        title: "Special Moments",
        lines: [
            "When you call me Thangameyy, I like it so much —",
            "hearing that word in your voice makes me feel special.",
            "I don’t need gifts or anything expensive —",
            "all I want is your love, care, and attention."
        ],
        type: 'sequential',
        next: 'letter_p4'
    },
    {
        id: 'letter_p4',
        title: "My Promise",
        lines: [
            "I promise to stand by you, in both your good times and your bad.",
            "No matter what happens, one thing is certain —",
            "I love you, Thangameyy."
        ],
        type: 'sequential',
        next: 'valentine_question'
    },
    {
        id: 'valentine_question',
        title: "Will you be my Valentine?",
        description: "",
        buttons: [
            { text: "💗 Yes", action: 'goTo', target: 'valentine_yes', class: 'primary-btn' },
            { text: "🤍 No", action: 'goTo', target: 'valentine_no', class: 'secondary-btn' }
        ]
    },
    {
        id: 'valentine_yes',
        title: "Happy Valentine’s Day ❤️",
        subtitle: "I love you so much.",
        type: 'auto_reveal'
    },
    {
        id: 'valentine_no',
        title: "Happy Valentine’s Day 🤍",
        description: "Thank you for being honest.\n\n“I’m glad I shared this with you.”",
        type: 'result'
    }
];

let currentStateId = 'landing';
const userResponses = {
    doYouLoveMe: "",
    lovePercentage: 50,
    likeMe: "",
    lifeChanges: "",
    valentineAnswer: ""
};

// DOM Elements
const stateContent = document.getElementById('state-content');
const container = document.getElementById('message-container');
const canvas = document.getElementById('gravity-canvas');
const ctx = canvas.getContext('2d');

// Initialize Canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Particle System for Anti-Gravity effect
class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.size = Math.random() * 3 + 1;
        this.speed = Math.random() * 1 + 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.color = Math.random() > 0.5 ? '#9d8df1' : '#e6e6fa';
    }

    update() {
        this.y -= this.speed;
        if (this.y < -10) {
            this.reset();
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

const particles = [];
for (let i = 0; i < 50; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

animateParticles();

// Floating Elements (Hearts, Circles) in CSS
function createFloatingElement() {
    const el = document.createElement('div');
    el.className = 'floating-element';
    const isHeart = Math.random() > 0.7;
    el.innerHTML = isHeart ? '❤️' : '✨';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = (Math.random() * 20 + 10) + 'px';
    el.style.setProperty('--duration', (Math.random() * 5 + 5) + 's');
    document.body.appendChild(el);

    setTimeout(() => {
        el.remove();
    }, 10000);
}

setInterval(createFloatingElement, 2500);

// Butterfly Generator (Innovative Design)
function createButterfly() {
    const el = document.createElement('div');
    el.className = 'butterfly';
    el.innerHTML = '<span class="butterfly-wing">🦋</span>';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.setProperty('--duration', (Math.random() * 8 + 7) + 's');
    document.body.appendChild(el);

    setTimeout(() => {
        el.remove();
    }, 15000);
}

setInterval(createButterfly, 4000);

// State Transition Engine
function renderState() {
    const state = states.find(s => s.id === currentStateId);
    if (!state) return;

    // Add exit animation
    container.style.opacity = '0';
    container.style.transform = 'translateY(-20px)';

    setTimeout(() => {
        let html = `<h1 class="fade-in">${state.title}</h1>`;

        if (state.subtitle) {
            html += `<p class="fade-in subtitle delay-1">${state.subtitle}</p>`;
        }

        if (state.id === 'summary') {
            html += `
                <div class="summary-container fade-in delay-1">
                    <p><strong>Love Level:</strong> ${userResponses.lovePercentage}%</p>
                    <div class="summary-item">
                        <span>✨ Your Reflection:</span>
                        <p>"${userResponses.likeMe || 'No reflection shared'}"</p>
                    </div>
                    <div class="summary-item">
                        <span>🌱 Your Change:</span>
                        <p>"${userResponses.lifeChanges || 'No change shared'}"</p>
                    </div>
                </div>
                <div class="description-container fade-in delay-2" style="margin-top: 20px;">
                    ${state.description.split('\n').map(line => `<p style="margin-bottom: 5px; font-size: 0.95rem; opacity: 0.9;">${line}</p>`).join('')}
                </div>
            `;
        } else if (state.type === 'auto_reveal') {
            html += `
                <div class="auto-reveal-container fade-in delay-2">
                    <div id="auto-sequence" class="heartbeat-text-sequence"></div>
                </div>
                <p id="submission-status" class="fade-in delay-2" style="color: var(--primary); font-weight: 600; margin-top: 30px; font-size: 0.9rem;">Submitting... 🦋</p>
            `;
            // Trigger final submission
            setTimeout(window.submitResponses, 1000);

            // Start the automatic reveal
            setTimeout(window.startAutoReveal, 1500);
        } else if (state.type === 'result') {
            html += `
                <div class="result-message fade-in delay-1">
                    ${state.description.split('\n').map(line => `<p style="margin-bottom: 10px; font-size: 1.2rem; opacity: 0.9;">${line}</p>`).join('')}
                </div>
                <p id="submission-status" class="fade-in delay-2" style="color: var(--primary); font-weight: 600; margin-top: 30px; font-size: 0.9rem;">Submitting... 🦋</p>
            `;
            // Trigger final submission
            setTimeout(window.submitResponses, 1000);

            // Add dedication after a small delay
            setTimeout(() => {
                const resultsContainer = document.querySelector('.result-message');
                if (resultsContainer) {
                    const dedication = document.createElement('p');
                    dedication.className = 'fade-in';
                    dedication.style.marginTop = '40px';
                    dedication.style.fontSize = '0.85rem';
                    dedication.style.opacity = '0.5';
                    dedication.style.fontWeight = '300';
                    dedication.style.letterSpacing = '0.5px';
                    dedication.innerText = 'just For you, Vivin Pranesh.';
                    resultsContainer.appendChild(dedication);
                }
            }, 1000);

            // Special heart burst for YES
            if (state.id === 'valentine_yes') {
                setTimeout(window.heartBurst, 500);
            }
        } else if (state.type === 'sequential') {
            html += `<div id="sequential-text" class="sequential-container"></div>`;
        } else {
            const descDelay = state.subtitle ? 'delay-2' : 'delay-1';
            html += `<p class="fade-in ${descDelay}">${state.description.replace(/\n/g, '<br>')}</p>`;
        }

        if (state.caption) {
            html += `<p class="fade-in caption delay-2">${state.caption}</p>`;
        }

        if (state.type === 'slider') {
            html += `
                <div class="fade-in delay-2">
                    <input type="range" id="love-slider" min="${state.min}" max="${state.max}" value="${state.value}">
                    <div id="slider-value" style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--primary)">50%</div>
                </div>
            `;
        }

        if (state.type === 'input') {
            html += `
                <div class="input-container fade-in delay-2">
                    <textarea id="state-input" placeholder="${state.placeholder || 'Type here...'}" rows="3"></textarea>
                </div>
            `;
        }

        let buttonGroupHtml = '';
        if (state.buttons) {
            buttonGroupHtml += '<div class="button-group fade-in delay-2">';
            state.buttons.forEach((btn) => {
                const actionCall = btn.target ? `window.handleAction('${btn.action}', '${btn.target}', '${btn.text}')` : `window.handleAction('${btn.action}', undefined, '${btn.text}')`;
                buttonGroupHtml += `<button class="${btn.class}" onclick="${actionCall}">${btn.text}</button>`;
            });
            buttonGroupHtml += '</div>';
        } else if (state.buttonText) {
            buttonGroupHtml += '<div class="button-group fade-in delay-2">';
            const actionCall = state.target ? `window.handleAction('${state.action}', '${state.target}')` : (state.next ? `window.handleAction('next')` : `window.handleAction('${state.action}')`);
            buttonGroupHtml += `<button id="next-btn" class="primary-btn" onclick="${actionCall}">${state.buttonText}</button>`;
            buttonGroupHtml += '</div>';
        }

        // Add Back Button if available (now with custom label support)
        if (state.back) {
            const label = state.backLabel || '← Back';
            html += `<div class="back-container fade-in delay-2">
                        <button class="secondary-btn" onclick="window.handleAction('goTo', '${state.back}')">${label}</button>
                     </div>`;
        }

        html += buttonGroupHtml;
        stateContent.innerHTML = html;

        // Handle Sequential Text
        if (state.type === 'sequential') {
            const seqContainer = document.getElementById('sequential-text');
            let lineIdx = 0;

            const showNextLine = () => {
                const innerState = states.find(s => s.id === currentStateId);
                if (innerState && innerState.type === 'sequential' && lineIdx < state.lines.length) {
                    const lineEl = document.createElement('p');
                    lineEl.className = 'anti-gravity-line';
                    lineEl.innerText = state.lines[lineIdx];
                    seqContainer.appendChild(lineEl);
                    lineIdx++;
                    setTimeout(showNextLine, 2000);
                } else if (lineIdx >= state.lines.length) {
                    setTimeout(() => {
                        window.handleAction('next');
                    }, 3000);
                }
            };
            setTimeout(showNextLine, 500);
        }

        // Setup slider listener if exists
        if (state.type === 'slider') {
            const slider = document.getElementById('love-slider');
            const valDisplay = document.getElementById('slider-value');
            slider.addEventListener('input', (e) => {
                valDisplay.innerText = e.target.value + '%';
                const intensity = e.target.value / 100;
                valDisplay.style.transform = `scale(${1 + intensity * 0.5})`;
            });
        }

        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 500);
}

// Global handle action for onclick
window.handleAction = (action, target, value) => {
    const currentState = states.find(s => s.id === currentStateId);

    // Save inputs before moving to next state
    const inputEl = document.getElementById('state-input');
    if (inputEl) {
        if (currentStateId === 'like_me') userResponses.likeMe = inputEl.value;
        if (currentStateId === 'life_changes') userResponses.lifeChanges = inputEl.value;
    }

    const sliderEl = document.getElementById('love-slider');
    if (sliderEl) {
        userResponses.lovePercentage = sliderEl.value;
    }

    if (currentStateId === 'question') {
        userResponses.doYouLoveMe = value;
    }

    if (action === 'goTo' && target) {
        if (currentStateId === 'valentine_question') {
            userResponses.valentineAnswer = value;
        }
        currentStateId = target;
    } else if (action === 'next') {
        if (currentState && currentState.next) {
            currentStateId = currentState.next;
        }
    } else if (action === 'finish') {
        if (currentState && currentState.next) {
            currentStateId = currentState.next;
        }
    } else if (action === 'reset') {
        currentStateId = 'landing';
    }

    renderState();
};

window.submitResponses = async () => {
    const statusEl = document.getElementById('submission-status');
    const email = "madhumitha1856@gmail.com";

    try {
        const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                _subject: "New Experience Shared: Zero Gravity Love 🦋",
                _captcha: "false",
                "Initial Response (Do you love me?)": userResponses.doYouLoveMe,
                "Love Level": userResponses.lovePercentage + "%",
                "Celestial Reflection": userResponses.likeMe,
                "The New Horizon": userResponses.lifeChanges,
                "Valentine Selection": userResponses.valentineAnswer
            })
        });

        const data = await response.json();

        // FormSubmit returns a boolean success value
        if (response.ok && (data.success === true || data.success === "true")) {
            statusEl.innerText = "Your heart's journey is complete! ❤️";
            statusEl.style.color = "#25D366";
        } else {
            throw new Error();
        }
    } catch (error) {
        statusEl.innerText = "Your journey is felt! ✨";
        statusEl.style.color = "var(--primary)";
    }
};

window.heartBurst = () => {
    for (let i = 0; i < 30; i++) {
        setTimeout(createFloatingElement, i * 100);
    }
};

// Heartbeat Reveal Logic
let audioCtx;
function playHeartbeatSound() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    const playPulse = (time, freq, dur) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);
        gain.gain.setValueAtTime(0.5, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(time);
        osc.stop(time + dur);
    };

    const now = audioCtx.currentTime;
    playPulse(now, 60, 0.2); // First thump
    playPulse(now + 0.15, 50, 0.3); // Second thump
}

window.startAutoReveal = () => {
    const seq = document.getElementById('auto-sequence');
    if (!seq) return;

    // We skip the word sequence as requested and go straight to the heartfelt dedication
    setTimeout(() => {
        playHeartbeatSound();
        const final = document.createElement('div');
        final.className = 'heartbeat-final';
        final.style.textAlign = 'center';
        final.innerHTML = `
            <div class="dedication-highlight fade-in" style="margin-top: 40px;">
                 <p style="font-size: 1.1rem; opacity: 0.7; margin-bottom: 15px; letter-spacing: 1px; font-style: italic;">This app was made only for you,</p>
                 <h2 style="font-size: 3.8rem; background: linear-gradient(135deg, var(--primary) 0%, #fff 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-weight: 700; text-shadow: 0 15px 30px rgba(0,0,0,0.3); letter-spacing: -1px; margin-top: 10px;">Vivin Pranesh</h2>
            </div>
        `;
        seq.appendChild(final);
        setTimeout(() => {
            final.classList.add('visible');
            window.heartBurst();
        }, 100);
    }, 1000);
};

// Start the app
document.addEventListener('DOMContentLoaded', () => {
    renderState();
});
