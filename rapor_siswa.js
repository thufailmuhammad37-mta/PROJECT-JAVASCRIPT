const siswa = [
  {
    nama: "Ahmad",
    kelas: "10-A",
    skor: [85, 90, 85],
    kehadiran: 90,
    adaPelanggaran: false
  },
  {
    nama: "Wildan",
    kelas: "10-A",
    skor: [70, 75, 70],
    kehadiran: 85,
    adaPelanggaran: false
  },
  {
    nama: "Azka",
    kelas: "10-B",
    skor: [95, 90, 95],
    kehadiran: 75,
    adaPelanggaran: false
  },
  {
    nama: "Juna",
    kelas: "10-B",
    skor: [80, 85, 90],
    kehadiran: 90,
    adaPelanggaran: true
  }
];

const tanggalLaporan = new Date();

let jumlahLulus = 0;
let jumlahBelumLulus = 0;
let rataRataTertinggi = 0;
let namaSiswaTerbaik = "";

console.log("==================================================");
console.log("           LAPORAN RAPOR SISWA HSI           ");
console.log("==================================================");
console.log(`Tanggal: ${tanggalLaporan.toLocaleDateString()}`);
console.log("==================================================\n");

for (let i = 0; i < siswa.length; i++) {
  let totalNilai = 0;
  for (let j = 0; j < siswa[i].skor.length; j++) {
    totalNilai = totalNilai + siswa[i].skor[j];
  }

  let rataRata = totalNilai / siswa[i].skor.length;

  let nilai = "";
  if (rataRata >= 90) {
    nilai = "A";
  } else if (rataRata >= 80) {
    nilai = "B";
  } else if (rataRata >= 70) {
    nilai = "C";
  } else {
    nilai = "D";
  }

  let status = "";
  if (rataRata >= 75 && siswa[i].kehadiran >= 80 && !siswa[i].adaPelanggaran) {
    status = "LULUS ✅";
    jumlahLulus = jumlahLulus + 1;
  } else {
    status = "BELUM LULUS ❌";
    jumlahBelumLulus = jumlahBelumLulus + 1;
  }

  if (rataRata > rataRataTertinggi) {
    rataRataTertinggi = rataRata;
    namaSiswaTerbaik = siswa[i].nama;
  }

  let teksSkor = "";
  for (let k = 0; k < siswa[i].skor.length; k++) {
    teksSkor = teksSkor + siswa[i].skor[k];
    if (k < siswa[i].skor.length - 1) {
      teksSkor = teksSkor + ", ";
    }
  }

  console.log(`Siswa #${i + 1}`);
  console.log(`Nama      : ${siswa[i].nama}`);
  console.log(`Kelas     : ${siswa[i].kelas}`);
  console.log(`Nilai     : ${teksSkor}`);
  console.log(`Total     : ${totalNilai}`);
  console.log(`Rata-rata : ${rataRata.toFixed(2)}`);
  console.log(`Nilai     : ${nilai}`);
  console.log(`Kehadiran : ${siswa[i].kehadiran}%`);
  console.log(`Status    : ${status}`);
  console.log("--------------------------------------------------");
}

console.log("\n==================================================");
console.log("                RINGKASAN LAPORAN               ");
console.log("==================================================");
console.log(`Total Siswa LULUS       : ${jumlahLulus} orang`);
console.log(`Total Siswa BELUM LULUS : ${jumlahBelumLulus} orang`);
console.log(`Siswa Terbaik           : ${namaSiswaTerbaik} (Rata-rata: ${rataRataTertinggi.toFixed(2)})`);
console.log("==================================================");