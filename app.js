// 1. බ්‍රවුසරය තුළම නිර්මාණය වන පූජනීය දේවාල ඝණ්ඨාර නාදය (100% Working Web Audio)
let audioCtx = null;
let bellInterval = null;
let isPlaying = false;
const soundBtn = document.getElementById('soundToggle');

function playTempleBell() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    // ඝණ්ඨාර නාදයේ සංඛ්‍යාත (Harmonic Bell Frequencies)
    const freqs = [523.25, 1046.50, 1567.98, 2093.00]; 

    freqs.forEach((f, index) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.type = index === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.15 / (index + 1), now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now);
        osc.stop(now + 4.6);
    });
}

function startTempleAmbience() {
    playTempleBell();
    bellInterval = setInterval(playTempleBell, 6000); // සෑම තත්පර 6කට වරක් මෘදු ඝණ්ඨාර නාදය
    isPlaying = true;
    if (soundBtn) soundBtn.innerText = '🔊 ශබ්දය වසන්න (Mute)';
}

function stopTempleAmbience() {
    clearInterval(bellInterval);
    isPlaying = false;
    if (soundBtn) soundBtn.innerText = '🔇 ශබ්දය අරඹන්න (Unmute)';
}

function enterTemple() {
    const overlay = document.getElementById('welcomeOverlay');
    overlay.style.opacity = '0';
    setTimeout(() => { overlay.style.display = 'none'; }, 600);
    startTempleAmbience();
}

function toggleSound() {
    if (isPlaying) {
        stopTempleAmbience();
    } else {
        startTempleAmbience();
    }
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
const GOOGLE_SHEET_ID = ""; 

async function loadAutoUpdates() {
    if (!GOOGLE_SHEET_ID) return;
    try {
        const res = await fetch(`https://elk.sh{GOOGLE_SHEET_ID}/Announcements`);
        const data = await res.json();
        const container = document.getElementById('liveDataContainer');
        if (data.length > 0 && container) {
            container.innerHTML = data.map(row => `
                <div style="text-align:left; padding:12px; border-bottom:1px solid #eee;">
                    <strong>${row.Title}</strong><br>
                    <small style="color:#666;">${row.Date}</small>
                    <p style="font-size:14px; margin-top:4px;">${row.Message}</p>
                </div>
            `).join('');
        }
    } catch (err) {
        console.log("Waiting for official sheet data");
    }
}

window.addEventListener('DOMContentLoaded', loadAutoUpdates);
