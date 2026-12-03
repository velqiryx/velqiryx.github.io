// Живые часы Праги
function updatePragueClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-GB', {
        timeZone: 'Europe/Prague',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    const el = document.getElementById('prague-time');
    if (el) el.textContent = timeString;
}
setInterval(updatePragueClock, 1000);
updatePragueClock();

// Копирование ника Telegram
const copyBtn = document.getElementById('copy-tg');
if (copyBtn) {
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText('@velqiryx');
        copyBtn.textContent = 'Copied to clipboard';
        setTimeout(() => {
            copyBtn.textContent = 'Copy handle (@velqiryx)';
        }, 2000);
    });
}

// Переключатель тёмного и светлого журнального режима
const themeSwitch = document.getElementById('theme-switch');
if (themeSwitch) {
    themeSwitch.addEventListener('click', () => {
        document.body.classList.toggle('paper-mode');
        const isPaper = document.body.classList.contains('paper-mode');
        themeSwitch.textContent = isPaper ? 'Switch to Dark Mode' : 'Switch to Paper Mode';
    });
}
