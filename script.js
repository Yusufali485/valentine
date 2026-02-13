const question = document.getElementById('question');
const gif = document.getElementById('main-gif');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');

let noClickCount = 0;
let musicPlaying = false;

const noTexts = [
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;(",
    "I'm gonna cry...",
    "Pls...",
    "Pretty please?"
];

// Music toggle functionality
musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
        bgMusic.pause();
        musicToggle.innerText = '🔇';
        musicPlaying = false;
    } else {
        bgMusic.play();
        musicToggle.innerText = '🔊';
        musicPlaying = true;
    }
});

// Auto-play music on first interaction (browser policy compliant)
function startMusic() {
    if (!musicPlaying) {
        bgMusic.play().then(() => {
            musicPlaying = true;
            musicToggle.innerText = '🔊';
        }).catch(() => {
            // Autoplay blocked, user will need to click music button
            musicToggle.innerText = '🔇';
        });
    }
}

// Try to start music immediately when page loads
window.addEventListener('load', () => {
    startMusic();
});

// Function to handle "No" button click
noBtn.addEventListener('click', () => {
    startMusic(); // Start music on first interaction
    noClickCount++;

    // Change "No" button text
    if (noClickCount <= noTexts.length) {
        noBtn.innerText = noTexts[noClickCount - 1];
    } else {
        noBtn.innerText = "NOOOO :(";
    }

    // Make "Yes" button bigger
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    const newSize = currentSize * 1.5; // Grow by 50% each time

    yesBtn.style.fontSize = `${newSize}px`;
    yesBtn.style.padding = `${newSize * 0.5}px ${newSize}px`; // Adjust padding proportionally
});

// Make the No button run away when hovering after certain clicks
noBtn.addEventListener('mouseover', () => {
    if (noClickCount >= 5) { // After 5 clicks, the button starts running away
        const randomX = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const randomY = Math.random() * (window.innerHeight - noBtn.offsetHeight);

        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        noBtn.style.transition = 'all 0.3s ease';
    }
});

// Function to handle "Yes" button click
yesBtn.addEventListener('click', () => {
    startMusic(); // Start music on first interaction

    // Change content to success state
    question.innerHTML = "Yay! See you on the 14th! ❤️";
    gif.src = "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"; // Happy kissing bear

    // Remove buttons
    document.querySelector('.buttons').style.display = 'none';

    // Optional: Add simple emoji confetti
    createConfetti();
});


function createConfetti() {
    const symbols = ['❤️', '💖', '💘', '💝', '💕'];
    const body = document.body;

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        confetti.style.position = 'absolute';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = -50 + 'px';
        confetti.style.fontSize = Math.random() * 20 + 20 + 'px';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear infinite`;
        confetti.style.opacity = Math.random();

        body.appendChild(confetti);
    }

    // Add confetti styles dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fall {
            to {
                transform: translateY(110vh) rotate(720deg);
            }
        }
    `;
    document.head.appendChild(style);
}
