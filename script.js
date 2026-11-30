function updateClock() {
    let now = new Date();
    let pragueTime = now.toLocaleTimeString('cs-CZ', { timeZone: 'Europe/Prague' });
    document.getElementById('clock').textContent = pragueTime;
}

setInterval(updateClock, 1000);
updateClock();
const copyBtn = document.getElementById('copy-btn');

copyBtn.addEventListener('click', function() {
    navigator.clipboard.writeText('@velqiryx');
    copyBtn.textContent = '✓ Copied to clipboard!';
    
    setTimeout(function() {
        copyBtn.textContent = 'Copy Telegram: @velqiryx';
    }, 2000);
});
const cursorGlow = document.getElementById('cursor-glow');

document.addEventListener('mousemove', function(e) {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});
const themes = [
    { accent: '#00f5d4', accent2: '#a855f7', glow: 'rgba(0, 245, 212, 0.14)' }, // Cyan + Purple
    { accent: '#39ff14', accent2: '#008f11', glow: 'rgba(57, 255, 20, 0.14)' },  // Matrix Green
    { accent: '#ff2a6d', accent2: '#ff7b00', glow: 'rgba(255, 42, 109, 0.16)' }, // Cyberpunk Red
    { accent: '#38bdf8', accent2: '#6366f1', glow: 'rgba(56, 189, 248, 0.14)' }  // Electric Blue
];

let currentTheme = 0;
const themeBtn = document.getElementById('theme-btn');

themeBtn.addEventListener('click', function() {
    currentTheme = (currentTheme + 1) % themes.length;
    document.documentElement.style.setProperty('--accent', themes[currentTheme].accent);
    document.documentElement.style.setProperty('--accent-2', themes[currentTheme].accent2);
    document.documentElement.style.setProperty('--glow', themes[currentTheme].glow);
});
const roles = [
    "Frontend & UI Developer",
    "Dark Aesthetics Lover",
    "Building Clean Web",
    "Guitar & Code"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterEl = document.getElementById('typewriter');

const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -14;
        const rotateY = ((x - centerX) / centerX) * 14;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', function() {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
});
const bentoCards = document.querySelectorAll('.bento-grid .card');

bentoCards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

        card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', function() {
        card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    });
});