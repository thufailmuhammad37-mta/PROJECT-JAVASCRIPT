const studentName = " aHmAd fAuZaN ";
const ageText = "23 tahun";
const scoreText = "85.678";
const registrationText = "21-08-2026";

const namaTanpaSpasi = studentName.trim();

const namaDepan = namaTanpaSpasi.split(" ")[0];
const namaBelakang = namaTanpaSpasi.split(" ")[1];

const namaDepanRapi = namaDepan.slice(0, 1).toUpperCase() + namaDepan.slice(1).toLowerCase();
const namaBelakangRapi = namaBelakang.slice(0, 1).toUpperCase() + namaBelakang.slice(1).toLowerCase();

const cleanStudentName = namaDepanRapi + " " + namaBelakangRapi;

const username = namaDepanRapi.toLowerCase() + "." + namaBelakangRapi.toLowerCase();

const adaAhmad = cleanStudentName.includes("Ahmad");
const limaHuruf = cleanStudentName.slice(0, 5);
const namaGanti = cleanStudentName.replace("Ahmad", "Budi");

const usiaAngka = parseInt(ageText);
const tahunSaatIni = new Date().getFullYear();
const tahunLahir = tahunSaatIni - usiaAngka;

const skorAngka = parseFloat(scoreText);
const skorDiformat = skorAngka.toFixed(2);

const pembulatanBiasa = Math.round(skorAngka);
const pembulatanBawah = Math.floor(skorAngka);
const pembulatanAtas = Math.ceil(skorAngka);

let grade = "";

if (skorAngka >= 90) {
  grade = "A";
} else if (skorAngka >= 80) {
  grade = "B";
} else if (skorAngka >= 70) {
  grade = "C";
} else if (skorAngka >= 60) {
  grade = "D";
} else {
  grade = "E";
}

const pecahTanggal = registrationText.split("-");

const tanggalDaftar = Number(pecahTanggal[0]);
const bulanDaftar = Number(pecahTanggal[1]);
const tahunDaftar = Number(pecahTanggal[2]);

const sekarang = new Date();

function formatDate(tanggalan) {
  let t = tanggalan.getDate();
  let b = tanggalan.getMonth() + 1;
  let th = tanggalan.getFullYear();

  if (t < 10) {
    t = "0" + t;
  }
  if (b < 10) {
    b = "0" + b;
  }

  return t + "/" + b + "/" + th;
}

const tanggalLaporan = formatDate(sekarang);

let jam = sekarang.getHours();
let menit = sekarang.getMinutes();

if (jam < 10) {
  jam = "0" + jam;
}
if (menit < 10) {
  menit = "0" + menit;
}

const waktuLaporan = jam + ":" + menit;

const dadu = Math.floor(Math.random() * 6) + 1;
let hasilDadu = "";

if (dadu === 6) {
  hasilDadu = "JACKPOT!";
} else if (dadu === 1) {
  hasilDadu = "NASIB BURUK!";
} else {
  hasilDadu = "SEMOGA BERUNTUNG!";
}

const emailSantri = username + "@santri.hsi.id";

console.log("====================================");
console.log("       PENGOLAH DATA SISWA          ");
console.log("====================================");

console.log("--- DATA SISWA ---");
console.log("Nama Asli   : " + studentName);
console.log("Nama Bersih : " + cleanStudentName);
console.log("Username    : " + username);
console.log("Email       : " + emailSantri);

console.log("\n--- ANALISIS NAMA ---");
console.log("Berisi Ahmad : " + adaAhmad);
console.log("5 Karakter   : " + limaHuruf);
console.log("Pengganti    : " + namaGanti);

console.log("\n--- USIA ---");
console.log("Usia Teks   : " + ageText);
console.log("Usia        : " + usiaAngka);
console.log("Tahun Lahir : " + tahunLahir);

console.log("\n--- SKOR ---");
console.log("Skor Asli   : " + scoreText);
console.log("Skor Format : " + skorDiformat);
console.log("Round       : " + pembulatanBiasa);
console.log("Floor       : " + pembulatanBawah);
console.log("Ceil        : " + pembulatanAtas);
console.log("Grade       : " + grade);

console.log("\n--- PENDAFTARAN ---");
console.log("Tanggal : " + tanggalDaftar);
console.log("Bulan   : " + bulanDaftar);
console.log("Tahun   : " + tahunDaftar);

console.log("\n--- LAPORAN DIBUAT ---");
console.log("Tanggal : " + tanggalLaporan);
console.log("Waktu   : " + waktuLaporan);

console.log("\n--- DADU KEBERUNTUNGAN ---");
console.log("Dadu  : " + dadu);
console.log("Hasil : " + hasilDadu);

console.log("====================================");
console.log("          PROSES SELESAI            ");
console.log("====================================");