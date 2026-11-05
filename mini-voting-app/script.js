// ==========================================
// 1. VARIABEL PENYIMPAN JUMLAH SUARA
// ==========================================
let pythonVotes = 0;
let jsVotes = 0;
let javaVotes = 0;
let phpVotes = 0;
let totalVotes = 0;

// ==========================================
// 2. MENGAMBIL ELEMEN DOM BERDASARKAN ID
// ==========================================

// Tombol Pilihan
const pythonBtn = document.querySelector("#pythonBtn");
const jsBtn = document.querySelector("#jsBtn");
const javaBtn = document.querySelector("#javaBtn");
const phpBtn = document.querySelector("#phpBtn");
const resetBtn = document.querySelector("#resetBtn");

// Teks Jumlah Suara
const pythonVoteText = document.querySelector("#pythonVotes");
const jsVoteText = document.querySelector("#jsVotes");
const javaVoteText = document.querySelector("#javaVotes");
const phpVoteText = document.querySelector("#phpVotes");
const totalVoteText = document.querySelector("#totalVotes");

// Teks Persentase Suara
const pythonPercentText = document.querySelector("#pythonPercent");
const jsPercentText = document.querySelector("#jsPercent");
const javaPercentText = document.querySelector("#javaPercent");
const phpPercentText = document.querySelector("#phpPercent");

// Elemen Pesan Umpan Balik
const feedbackText = document.querySelector("#feedbackText");


// ==========================================
// 3. FUNGSI UNTUK MENGHITUNG PERSENTASE
// ==========================================
function updatePercentages() {
    if (totalVotes === 0) {
        pythonPercentText.textContent = 0;
        jsPercentText.textContent = 0;
        javaPercentText.textContent = 0;
        phpPercentText.textContent = 0;
    } else {
        // Rumus: (Jumlah Suara Kandidat / Total Suara) * 100
        // Math.round() digunakan agar angka persentase dibulatkan
        pythonPercentText.textContent = Math.round((pythonVotes / totalVotes) * 100);
        jsPercentText.textContent = Math.round((jsVotes / totalVotes) * 100);
        javaPercentText.textContent = Math.round((javaVotes / totalVotes) * 100);
        phpPercentText.textContent = Math.round((phpVotes / totalVotes) * 100);
    }
}


// ==========================================
// 4. ACARA EVENT LISTENER TOMBOL VOTE
// ==========================================

// --- Event Klik Python ---
pythonBtn.addEventListener("click", function () {
    // Tambah nilai suara
    pythonVotes++;
    totalVotes++;

    // Perbarui DOM
    pythonVoteText.textContent = pythonVotes;
    totalVoteText.textContent = totalVotes;
    
    // Perbarui Persentase
    updatePercentages();

    // Berikan Umpan Balik
    feedbackText.textContent = "✅ Terima kasih! Kamu memilih Python 🐍";
});

// --- Event Klik JavaScript ---
jsBtn.addEventListener("click", function () {
    // Tambah nilai suara
    jsVotes++;
    totalVotes++;

    // Perbarui DOM
    jsVoteText.textContent = jsVotes;
    totalVoteText.textContent = totalVotes;
    
    // Perbarui Persentase
    updatePercentages();

    // Berikan Umpan Balik
    feedbackText.textContent = "✅ Terima kasih! Kamu memilih JavaScript 🟨";
});

// --- Event Klik Java ---
javaBtn.addEventListener("click", function () {
    // Tambah nilai suara
    javaVotes++;
    totalVotes++;

    // Perbarui DOM
    javaVoteText.textContent = javaVotes;
    totalVoteText.textContent = totalVotes;
    
    // Perbarui Persentase
    updatePercentages();

    // Berikan Umpan Balik
    feedbackText.textContent = "✅ Terima kasih! Kamu memilih Java ☕";
});

// --- Event Klik PHP ---
phpBtn.addEventListener("click", function () {
    // Tambah nilai suara
    phpVotes++;
    totalVotes++;

    // Perbarui DOM
    phpVoteText.textContent = phpVotes;
    totalVoteText.textContent = totalVotes;
    
    // Perbarui Persentase
    updatePercentages();

    // Berikan Umpan Balik
    feedbackText.textContent = "✅ Terima kasih! Kamu memilih PHP 🐘";
});


// ==========================================
// 5. EVENT LISTENER TOMBOL RESET (BONUS LEVEL 1)
// ==========================================
resetBtn.addEventListener("click", function () {
    // Kembalikan semua variabel ke 0
    pythonVotes = 0;
    jsVotes = 0;
    javaVotes = 0;
    phpVotes = 0;
    totalVotes = 0;

    // Perbarui Teks DOM
    pythonVoteText.textContent = 0;
    jsVoteText.textContent = 0;
    javaVoteText.textContent = 0;
    phpVoteText.textContent = 0;
    totalVoteText.textContent = 0;

    // Reset Persentase
    updatePercentages();

    // Reset Pesan Umpan Balik
    feedbackText.textContent = "🔄 Voting telah diatur ulang!";
});