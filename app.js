// 1. පසුබිම් ශබ්දය (Background Sound) පාලනය
const audio = document.getElementById('templeAudio');
const soundBtn = document.getElementById('soundToggle');
let isPlaying = false;

function enterTemple() {
    const overlay = document.getElementById('welcomeOverlay');
    overlay.style.opacity = '0';
    setTimeout(() => { overlay.style.display = 'none'; }, 600);
    
    audio.volume = 0.5;
    audio.play().then(() => {
        isPlaying = true;
        soundBtn.innerText = '🔊 ශබ්දය වසන්න (Mute)';
    }).catch(() => {
        isPlaying = false;
        soundBtn.innerText = '🔇 ශබ්දය අරඹන්න (Unmute)';
    });
}

function toggleSound() {
    if (isPlaying) {
        audio.pause();
        soundBtn.innerText = '🔇 ශබ්දය අරඹන්න (Unmute)';
    } else {
        audio.play();
        soundBtn.innerText = '🔊 ශබ්දය වසන්න (Mute)';
    }
    isPlaying = !isPlaying;
}

// 2. සිංහල සහ ඉංග්‍රීසි භාෂා මාරුව (Bilingual Switcher)
let currentLang = 'si';

function toggleLanguage() {
    currentLang = currentLang === 'si' ? 'en' : 'si';
    const langBtn = document.getElementById('langBtn');
    langBtn.innerText = currentLang === 'si' ? 'English' : 'සිංහල';

    document.querySelectorAll('[data-si]').forEach(el => {
        el.innerText = el.getAttribute(`data-${currentLang}`);
    });
}

// 3. Google Sheet හරහා ස්වයංක්‍රීයව දත්ත යාවත්කාලීන කිරීම (Auto-Update)
// පසුව ඔබේ Google Sheet ID එක පහත ස්ථානයට ඇතුළත් කළ හැකිය
const GOOGLE_SHEET_ID = ""; 

async function loadAutoUpdates() {
    if (!GOOGLE_SHEET_ID) return;
    try {
        const res = await fetch(`https://elk.sh{GOOGLE_SHEET_ID}/Financials`);
        const data = await res.json();
        const tbody = document.getElementById('financialBody');
        tbody.innerHTML = '';
        data.forEach(row => {
            tbody.innerHTML += `<tr><td>${row.Date}</td><td>${row.Income}</td><td>${row.Expense}</td></tr>`;
        });
    } catch (err) {
        console.log("Using default offline data");
    }
}

window.addEventListener('DOMContentLoaded', loadAutoUpdates);
