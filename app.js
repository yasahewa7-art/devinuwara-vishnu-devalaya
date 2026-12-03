<!DOCTYPE html>
<html lang="si">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ඓතිහාසික දෙවිනුවර ශ්‍රී විෂ්ණු මහා දේවාලය</title>
    <link href="https://googleapis.com" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="welcomeOverlay">
        <img src="logo.jpg" alt="Logo" style="width:90px; height:90px; border-radius:50%; border:3px solid #D4AF37; margin-bottom:15px; background:#fff; object-fit:cover;">
        <h2 class="gold-text" style="font-size: 28px; margin-bottom: 10px;">ඓතිහාසික දෙවිනුවර ශ්‍රී විෂ්ණු මහා දේවාලය</h2>
        <p style="color: #ddd; margin-bottom: 25px; max-width: 500px;">Historic Devinuwara Sri Vishnu Maha Devalaya - Official Web Portal</p>
        <button type="button" class="btn-gold" style="cursor:pointer; z-index:10000; position:relative;" onclick="startDevalaya()">දේවාලයට පිවිසෙන්න (Enter Devalaya)</button>
    </div>

    <div class="top-bar">
        <span data-si="📍 දෙවිනුවර, මාතර, ශ්‍රී ලංකාව" data-en="📍 Devinuwara, Matara, Sri Lanka">📍 දෙවිනුවර, මාතර, ශ්‍රී ලංකාව</span>
        <span data-si="නිල වෙබ් අඩවිය" data-en="Official Web Portal">නිල වෙබ් අඩවිය</span>
    </div>

    <header>
        <div class="logo">
            <img src="logo.jpg" alt="Devinuwara Devalaya Logo">
            <div>
                <h1 data-si="දෙවිනුවර ශ්‍රී විෂ්ණු මහා දේවාලය" data-en="Devinuwara Sri Vishnu Maha Devalaya">දෙවිනුවර ශ්‍රී විෂ්ණු මහා දේවාලය</h1>
                <p>Historic Devinuwara Sri Vishnu Maha Devalaya</p>
            </div>
        </div>
        <nav>
            <ul>
                <li><a href="index.html" data-si="මුල් පිටුව" data-en="Home">මුල් පිටුව</a></li>
                <li><a href="history.html" data-si="ඉතිහාසය" data-en="History">ඉතිහාසය</a></li>
                <li><a href="#gallery" data-si="ඡායාරූප" data-en="Gallery">ඡායාරූප</a></li>
                <li><a href="#announcements" data-si="නිල නිවේදන" data-en="Announcements">නිල නිවේදන</a></li>
                <li><a href="#pooja" data-si="පූජා වේලාවන්" data-en="Pooja Times">පූජා වේලාවන්</a></li>
            </ul>
        </nav>
        <div class="nav-btns">
            <button type="button" id="langBtn" class="btn-outline" onclick="switchLang()">English</button>
        </div>
    </header>

    <div class="ticker">
        <span class="badge" data-si="නිල නිවේදන" data-en="NOTICE">නිල නිවේදන</span>
        <marquee id="newsTicker" data-si="ඓතිහාසික දෙවිනුවර ශ්‍රී විෂ්ණු මහා දේවාලයේ නිල වෙබ් අඩවිය වෙත සාදරයෙන් පිළිගනිමු." data-en="Welcome to the official web portal of Historic Devinuwara Sri Vishnu Maha Devalaya.">ඓතිහාසික දෙවිනුවර ශ්‍රී විෂ්ණු මහා දේවාලයේ නිල වෙබ් අඩවිය වෙත සාදරයෙන් පිළිගනිමු.</marquee>
    </div>

    <section class="hero" id="home">
        <h2 data-si="ඓතිහාසික දෙවිනුවර ශ්‍රී විෂ්ණු මහා දේවාලය" data-en="Historic Devinuwara Sri Vishnu Maha Devalaya">ඓතිහාසික දෙවිනුවර ශ්‍රී විෂ්ණු මහා දේවාලය</h2>
        <p data-si="ශ්‍රී ලංකාවේ දකුණු කෙළවරේ පිහිටි, සියවස් ගණනාවක ප්‍රෞඪ ඉතිහාසයකට උරුමකම් කියන පූජනීය උපුල්වන් දෙවිඳුන්ගේ පුණ්‍ය භූමිය වෙත ඔබව සාදරයෙන් පිළිගනිමු." data-en="Welcome to the sacred sanctuary of Lord Upulvan (Sri Vishnu) located at the southernmost tip of Sri Lanka, rich in centuries of heritage.">ශ්‍රී ලංකාවේ දකුණු කෙළවරේ පිහිටි, සියවස් ගණනාවක ප්‍රෞඪ ඉතිහාසයකට උරුමකම් කියන පූජනීය උපුල්වන් දෙවිඳුන්ගේ පුණ්‍ය භූමිය වෙත ඔබව සාදරයෙන් පිළිගනිමු.</p>
        <a href="#pooja" class="btn-gold" data-si="දෛනික පූජා වේලාවන් බලන්න" data-en="View Daily Pooja Times">දෛනික පූජා වේලාවන් බලන්න</a>
    </section>
    <section class="container" id="history">
        <div class="sec-title"><h3 data-si="ඓතිහාසික පසුබිම" data-en="Historical Heritage">ඓතිහාසික පසුබිම</h3></div>
        <div class="grid-3">
            <div class="card">
                <img src="lord-vishnu.jpg" alt="Lord Upulvan" style="width:100%; height:190px; object-fit:cover; border-radius:6px; margin-bottom:14px;">
                <h4 style="color: var(--blue); margin-bottom: 8px;" data-si="උපුල්වන් දෙවිඳුන්" data-en="Lord Upulvan">උපුල්වන් දෙවිඳුන්</h4>
                <p style="font-size: 14px;" data-si="ශ්‍රී ලංකාවේ ආරක්ෂක දෙවියන් ලෙස පිදුම් ලබන උත්පලවර්ණ ශ්‍රී විෂ්ණු දෙවියන්ගේ ප්‍රධානතම ඓතිහාසික පූජා භූමියයි." data-en="The primary historic sacred shrine dedicated to Lord Utpalavarna Sri Vishnu, revered as the guardian deity of Sri Lanka.">ශ්‍රී ලංකාවේ ආරක්ෂක දෙවියන් ලෙස පිදුම් ලබන උත්පලවර්ණ ශ්‍රී විෂ්ණු දෙවියන්ගේ ප්‍රධානතම ඓතිහාසික පූජා භූමියයි.</p>
            </div>
            <div class="card">
                <img src="perahera.jpg" alt="Esala Perahera" style="width:100%; height:190px; object-fit:cover; border-radius:6px; margin-bottom:14px;">
                <h4 style="color: var(--blue); margin-bottom: 8px;" data-si="වාර්ෂික ඇසළ මංගල්‍යය" data-en="Annual Esala Festival">වාර්ෂික ඇසළ මංගල්‍යය</h4>
                <p style="font-size: 14px;" data-si="සෑම වසරකම ඇසළ මාසයේදී පැවැත්වෙන දෙවිනුවර ඇසළ පෙරහැර දකුණු පළාතේ ප්‍රධානතම සංස්කෘතික හා ආගමික මංගල්‍යයයි." data-en="Held annually in the month of Esala, the Devinuwara Esala Perahera is the foremost cultural and religious pageant in Southern Sri Lanka.">සෑම වසරකම ඇසළ මාසයේදී පැවැත්වෙන දෙවිනුවර ඇසළ පෙරහැර දකුණු පළාතේ ප්‍රධානතම සංස්කෘතික හා ආගමික මංගල්‍යයයි.</p>
            </div>
            <div class="card">
                <img src="galge.webp" alt="Sacred Sites" style="width:100%; height:190px; object-fit:cover; border-radius:6px; margin-bottom:14px;">
                <h4 style="color: var(--blue); margin-bottom: 8px;" data-si="පූජා භූමියේ ස්ථාන" data-en="Sacred Sites">පූජා භූමියේ ස්ථාන</h4>
                <p style="font-size: 14px;" data-si="ශ්‍රී විෂ්ණු මහා දේවාලය, පත්තිනි දේවාලය, කතරගම දේවාලය සහ පුරාවිද්‍යාත්මක ගල්ගේ එකම පුණ්‍ය භූමියක පිහිටා ඇත." data-en="The Sri Vishnu Maha Devalaya, Pattini Devalaya, Kataragama Devalaya, and the ancient Galge stone shrine reside within one sacred complex.">ශ්‍රී විෂ්ණු මහා දේවාලය, පත්තිනි දේවාලය, කතරගම දේවාලය සහ පුරාවිද්‍යාත්මක ගල්ගේ එකම පුණ්‍ය භූමියක පිහිටා ඇත.</p>
            </div>
        </div>
    </section>

    <section class="container" id="gallery" style="padding-top: 0;">
        <div class="sec-title"><h3 data-si="පූජා භූමියේ ඡායාරූප" data-en="Sacred Shrine Gallery">පූජා භූමියේ ඡායාරූප</h3></div>
        <div class="grid-3">
            <div class="gallery-card"><img src="hero-bg.jpg" alt="Devinuwara Devalaya"></div>
            <div class="gallery-card"><img src="night-view.jpg" alt="Night Illumination"></div>
            <div class="gallery-card"><img src="temple-1.jpg" alt="Temple Premises"></div>
            <div class="gallery-card"><img src="temple-2.jpg" alt="Devalaya Architecture"></div>
            <div class="gallery-card"><img src="temple-3.jpg" alt="Sacred Grounds"></div>
            <div class="gallery-card"><img src="temple-4.jpg" alt="Festival View"></div>
        </div>
    </section>

    <section class="container" id="announcements" style="padding-top: 0;">
        <div class="sec-title"><h3 data-si="නිල නිවේදන සහ යාවත්කාලීන කිරීම්" data-en="Official Announcements & Updates">නිල නිවේදන සහ යාවත්කාලීන කිරීම්</h3></div>
        <div class="card" style="text-align: center;">
            <p style="color: #555; font-size: 15px;" data-si="දේවාලයේ නිල පාලක සභාව මගින් නිකුත් කරන නවතම නිවේදන සහ තොරතුරු මෙම කොටසේ ස්වයංක්‍රීයව යාවත්කාලීන වේ." data-en="Official announcements and verified updates issued by the Devalaya administration will be automatically updated here.">දේවාලයේ නිල පාලක සභාව මගින් නිකුත් කරන නවතම නිවේදන සහ තොරතුරු මෙම කොටසේ ස්වයංක්‍රීයව යාවත්කාලීන වේ.</p>
            <div id="liveDataContainer" style="margin-top: 20px;"></div>
        </div>
    </section>

    <footer id="pooja">
        <div class="grid-3">
            <div>
                <h4 data-si="ලිපිනය" data-en="Address">ලිපිනය</h4>
                <p data-si="ඓතිහාසික දෙවිනුවර ශ්‍රී විෂ්ණු මහා දේවාලය, දෙවිනුවර, මාතර." data-en="Historic Devinuwara Sri Vishnu Maha Devalaya, Devinuwara, Matara.">ඓතිහාසික දෙවිනුවර ශ්‍රී විෂ්ණු මහා දේවාලය, දෙවිනුවර, මාතර.</p>
            </div>
            <div>
                <h4 data-si="දෛනික පූජා වේලාවන්" data-en="Daily Pooja Times">දෛනික පූජා වේලාවන්</h4>
                <p data-si="උදෑසන පූජාව: පෙ.ව. 06.30" data-en="Morning Pooja: 06.30 AM">උදෑසන පූජාව: පෙ.ව. 06.30</p>
                <p data-si="දහවල් පූජාව: පෙ.ව. 10.30" data-en="Noon Pooja: 10.30 AM">දහවල් පූජාව: පෙ.ව. 10.30</p>
                <p data-si="සවස පූජාව: ප.ව. 06.30" data-en="Evening Pooja: 06.30 PM">සවස පූජාව: ප.ව. 06.30</p>
            </div>
            <div>
                <h4 data-si="වෙබ් අඩවිය" data-en="Web Portal">වෙබ් අඩවිය</h4>
                <p>devinuwaravishnudevalaya.nuvialabs.net</p>
                <p>Developed by NUVIA Labs</p>
            </div>
        </div>
        <div class="copy">© 2026 ඓතිහාසික දෙවිනුවර ශ්‍රී විෂ්ණු මහා දේවාලය.</div>
    </footer>

    <div class="float-btns">
        <button type="button" id="soundToggle" class="sound-btn" onclick="toggleAudio()">🔊 ශබ්දය වසන්න (Mute)</button>
    </div>

    <script>
        let audioCtx = null;
        let bellTimer = null;
        let soundOn = false;

        function ringBell() {
            try {
                if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                if (audioCtx.state === 'suspended') audioCtx.resume();
                const now = audioCtx.currentTime;
                [523.25, 1046.50, 1567.98].forEach((freq, i) => {
                    const osc = audioCtx.createOscillator();
                    const gain = audioCtx.createGain();
                    osc.type = i === 0 ? 'sine' : 'triangle';
                    osc.frequency.setValueAtTime(freq, now);
                    gain.gain.setValueAtTime(0.001, now);
                    gain.gain.exponentialRampToValueAtTime(0.2 / (i + 1), now + 0.05);
                    gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.0);
                    osc.connect(gain);
                    gain.connect(audioCtx.destination);
                    osc.start(now);
                    osc.stop(now + 4.1);
                });
            } catch (e) {}
        }

        function startDevalaya() {
            const ov = document.getElementById('welcomeOverlay');
            if (ov) ov.style.display = 'none';
            ringBell();
            bellTimer = setInterval(ringBell, 5500);
            soundOn = true;
            document.getElementById('soundToggle').innerText = '🔊 ශබ්දය වසන්න (Mute)';
        }

        function toggleAudio() {
            const btn = document.getElementById('soundToggle');
            if (soundOn) {
                clearInterval(bellTimer);
                soundOn = false;
                btn.innerText = '🔇 ශබ්දය අරඹන්න (Unmute)';
            } else {
                ringBell();
                bellTimer = setInterval(ringBell, 5500);
                soundOn = true;
                btn.innerText = '🔊 ශබ්දය වසන්න (Mute)';
            }
        }

        let lang = 'si';
        function switchLang() {
            lang = lang === 'si' ? 'en' : 'si';
            document.getElementById('langBtn').innerText = lang === 'si' ? 'English' : 'සිංහල';
            document.querySelectorAll('[data-si]').forEach(el => {
                el.innerText = el.getAttribute('data-' + lang);
            });
        }
    </script>
</body>
</html>
