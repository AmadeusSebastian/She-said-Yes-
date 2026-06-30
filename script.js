/**
 * ========================================================
 * CONFIGURATION OBJECT
 * ========================================================
 */
const config = {
    tanggalWaktu: '2026-07-15T19:00:00+07:00', // Format ISO untuk kalkulasi Countdown (Zona Jakarta)
    tanggalTampil: 'Rabu, 15 Juli 2026 - 19:00 WIB',
    namaTempat: 'Cibinong City Mall',
    gambarTempat: 'images/nama-tempat.png', // Background untuk tombol Maps
    pesanKhusus: 'I can\'t wait to see you!',
    gmapsLink: 'https://maps.app.goo.gl/Wr2mKvUAPQfFeEkt5',
    noWhatsApp: ''
};

// ========================================================
// Inisialisasi Elemen DOM
// ========================================================
const btnNo = document.getElementById('btn-no');
const btnYes = document.getElementById('btn-yes');
const catImg = document.getElementById('cat-img');

const questionContainer = document.getElementById('question-container');
const successContainer = document.getElementById('success-container');

// Elemen untuk merender data
const detailTempat = document.getElementById('detail-tempat');
const detailTanggalTampil = document.getElementById('detail-tanggal-tampil');
const detailPesan = document.getElementById('detail-pesan');
const btnMaps = document.getElementById('btn-maps');
const btnWa = document.getElementById('btn-wa');

// Elemen Countdown
const cdDays = document.getElementById('cd-days');
const cdHours = document.getElementById('cd-hours');
const cdMinutes = document.getElementById('cd-minutes');
const cdSeconds = document.getElementById('cd-seconds');

// Image paths - menggunakan referensi yang diminta user
const CAT_CRYING = 'images/cat-cry.gif';

// Status untuk mengecek apakah kucing sudah menangis
let isCrying = false;

// Menyimpan ID interval agar bisa dihentikan saat mencapai 0
let countdownInterval;

// ========================================================
// Interaksi Tombol "No" (The Trap / Melompat Menghindar)
// ========================================================

function dodgeButton() {
    // Ubah gambar kucing menjadi panik/menangis
    if (!isCrying) {
        catImg.src = CAT_CRYING;
        isCrying = true;
    }

    // Ubah posisi tombol menjadi absolute agar bergerak bebas DALAM CARD (bukan layar)
    btnNo.style.position = 'absolute';

    // Ambil batas aman card (questionContainer)
    const cardWidth = questionContainer.offsetWidth;
    const cardHeight = questionContainer.offsetHeight;

    // Ambil dimensi tombol aktual
    const btnWidth = btnNo.offsetWidth;
    const btnHeight = btnNo.offsetHeight;

    // Kalkulasi batas maksimal koordinat agar tombol TIDAK KELUAR CARD
    // paddingEdge berfungsi sebagai jarak aman (margin) agar tombol tak terlalu mepet tepi card
    const paddingEdge = 15;
    const maxX = cardWidth - btnWidth - paddingEdge;
    const maxY = cardHeight - btnHeight - paddingEdge;

    // Hitung posisi acak di dalam rentang aman
    const randomX = Math.max(paddingEdge, Math.floor(Math.random() * maxX));
    const randomY = Math.max(paddingEdge, Math.floor(Math.random() * maxY));

    // Terapkan ke gaya tombol
    btnNo.style.left = randomX + 'px';
    btnNo.style.top = randomY + 'px';
}

// Event Listeners untuk "No"
btnNo.addEventListener('mouseover', dodgeButton);

btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    dodgeButton();
});

btnNo.addEventListener('click', dodgeButton); // Fallback

// ========================================================
// Interaksi Tombol "Yes" (Success Screen)
// ========================================================

btnYes.addEventListener('click', () => {
    // 1. Sembunyikan halaman pertanyaan
    questionContainer.classList.add('hidden');

    // 2. Render data dari config secara dinamis
    detailTempat.textContent = config.namaTempat;
    detailTanggalTampil.textContent = config.tanggalTampil;
    detailPesan.textContent = config.pesanKhusus;

    // Konfigurasi Tombol Aksi
    btnMaps.style.backgroundImage = `url('${config.gambarTempat}')`;
    btnMaps.href = config.gmapsLink;
    btnWa.href = `https://wa.me/${config.noWhatsApp}`;

    // Mulai hitung mundur (Countdown Timer)
    startCountdown(config.tanggalWaktu);

    // 3. Tampilkan halaman sukses
    successContainer.classList.remove('hidden');

    // 4. Trigger efek confetti
    triggerConfetti();
});

// ========================================================
// Fungsi Hitung Mundur (Countdown Timer)
// ========================================================
function startCountdown(targetDateIso) {
    // ISO 8601 di-parse otomatis oleh Date() dengan memperhitungkan offset
    const targetDate = new Date(targetDateIso).getTime();

    function updateTimer() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance <= 0) {
            clearInterval(countdownInterval);
            cdDays.textContent = '00';
            cdHours.textContent = '00';
            cdMinutes.textContent = '00';
            cdSeconds.textContent = '00';
            return;
        }

        // Kalkulasi unit waktu
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Render string 2 digit
        cdDays.textContent = String(days).padStart(2, '0');
        cdHours.textContent = String(hours).padStart(2, '0');
        cdMinutes.textContent = String(minutes).padStart(2, '0');
        cdSeconds.textContent = String(seconds).padStart(2, '0');
    }

    // Jalankan sekali di awal untuk menghindari lag 1 detik
    updateTimer();
    countdownInterval = setInterval(updateTimer, 1000);
}

// ========================================================
// Efek Confetti (Menggunakan library canvas-confetti CDN)
// ========================================================
function triggerConfetti() {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        }));
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        }));
    }, 250);
}
