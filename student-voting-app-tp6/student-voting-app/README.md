# Student Voting App — TP6

Aplikasi React + Vite untuk latihan `useState`, event `onClick`, updater function, spread operator, props, lifting state up, derived state, dan conditional rendering.

## Menjalankan aplikasi

Pastikan Node.js sudah terpasang. Buka terminal di folder project, lalu jalankan:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal.

Untuk membuat build:

```bash
npm run build
```

## Struktur utama

```text
src/
├── components/
│   ├── CandidateCard.jsx
│   ├── StudentProfile.jsx
│   ├── StudentVoting.jsx
│   ├── VoteBar.jsx
│   └── VoteSummary.jsx
├── data/
│   └── studentData.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Menggunakan data dari project sebelumnya

Versi ini menyertakan `studentData.js` dan `StudentProfile.jsx` sederhana agar dapat langsung dijalankan sebagai project mandiri. Jika ingin menggabungkannya ke `react-journey-app`:

1. Salin empat file voting: `CandidateCard.jsx`, `StudentVoting.jsx`, `VoteBar.jsx`, dan `VoteSummary.jsx` ke `src/components/`.
2. Sesuaikan import `students` di `StudentVoting.jsx` dengan export pada file data milikmu.
3. Pastikan `StudentProfile` milikmu menerima prop `student`. Jika bentuk props berbeda, sesuaikan pemanggilan di `CandidateCard.jsx`.
4. Tambahkan `<StudentVoting />` ke `App.jsx` pada posisi yang diinginkan.
5. Gabungkan aturan dari `App.css` dengan CSS project sebelumnya, jangan mengganti file lama secara membabi buta.

State votes hanya disimpan di `StudentVoting`. Data total, pemimpin, dan persentase dihitung dari state saat render.
