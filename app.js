// 1. පූජනීය දේවාල ඝණ්ඨාර නාදය (Temple Bell Sound)
var audioCtx = null;
var bellTimer = null;
var soundOn = false;

function ringBell() {
    try {
        if (!audioCtx) {
            var AudioContext = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContext();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        var now = audioCtx.currentTime;
        var freqs = [523.25, 1046.50, 1567.98];
        for (var i = 0; i < freqs.length; i++) {
            var osc = audioCtx.createOscillator();
            var gain = audioCtx.createGain();
            osc.type = i === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freqs[i], now);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.exponentialRampToValueAtTime(0.25 / (i + 1), now + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.0);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + 4.1);
        }
    } catch (e) {}
}

function startDevalaya() {
    var ov = document.getElementById('welcomeOverlay');
    if (ov) ov.style.display = 'none';
    ringBell();
    bellTimer = setInterval(ringBell, 5500);
    soundOn = true;
    var btn = document.getElementById('soundToggle');
    if (btn) btn.innerText = '🔊 ශබ්දය වසන්න (Mute)';
}

function toggleAudio() {
    var btn = document.getElementById('soundToggle');
    if (soundOn) {
        clearInterval(bellTimer);
        soundOn = false;
        if (btn) btn.innerText = '🔇 ශබ්දය අරඹන්න (Play Sound)';
    } else {
        ringBell();
        bellTimer = setInterval(ringBell, 5500);
        soundOn = true;
        if (btn) btn.innerText = '🔊 ශබ්දය වසන්න (Mute)';
    }
}

// 2. සිංහල සහ ඉංග්‍රීසි භාෂා මාරුව (Bilingual Switcher)
var lang = 'si';
function switchLang() {
    lang = lang === 'si' ? 'en' : 'si';
    var langBtn = document.getElementById('langBtn');
    if (langBtn) langBtn.innerText = lang === 'si' ? 'English' : 'සිංහල';
    var items = document.querySelectorAll('[data-si]');
    for (var i = 0; i < items.length; i++) {
        items[i].innerText = items[i].getAttribute('data-' + lang);
    }
}

// 3. Google Sheet හරහා ස්වයංක්‍රීයව නිවේදන යාවත්කාලීන කිරීම (Auto-Update)
var GOOGLE_SHEET_ID = ""; 

async function loadAutoUpdates() {
    if (!GOOGLE_SHEET_ID) return;
    try {
        var res = await fetch("https://elk.sh" + GOOGLE_SHEET_ID + "/Announcements");
        var data = await res.json();
        var container = document.getElementById('liveDataContainer');
        if (data.length > 0 && container) {
            container.innerHTML = data.map(function(row) {
                return '<div style="text-align:left; padding:12px; border-bottom:1px solid #eee;">' +
                       '<strong>' + row.Title + '</strong><br>' +
                       '<small style="color:#666;">' + row.Date + '</small>' +
                       '<p style="font-size:14px; margin-top:4px;">' + row.Message + '</p>' +
                       '</div>';
            }).join('');
        }
    } catch (err) {
        console.log("Waiting for official sheet data");
    }
}

window.addEventListener('DOMContentLoaded', loadAutoUpdates);
