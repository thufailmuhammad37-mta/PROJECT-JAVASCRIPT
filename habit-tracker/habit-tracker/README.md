# HabitFlow — Habit Tracker

Aplikasi produktivitas untuk mencatat kebiasaan dan memantau target mingguan.

## Fitur
- Dashboard progres mingguan, statistik, dan grafik.
- Tambah, edit, dan hapus kebiasaan.
- Target mingguan 1 sampai 7 hari.
- Checklist Senin–Minggu.
- Pencarian dan filter kategori.
- Data tersimpan otomatis di localStorage.
- Kutipan motivasi dari DummyJSON API, dengan loading/error state.
- Responsive layout.

## Stack
React + JavaScript/JSX, Vite, Tailwind CSS, React Router DOM, Chart.js, native fetch(), localStorage.

## Menjalankan project
1. Ekstrak ZIP.
2. Buka terminal pada folder yang berisi `package.json`.
3. Jalankan `npm install`.
4. Jalankan `npm run dev`.
5. Buka URL lokal Vite yang muncul di terminal.
6. Cek production build dengan `npm run build`.

## Struktur
- `src/components/` komponen UI reusable.
- `src/hooks/` custom hook localStorage.
- `src/data/` data awal kebiasaan.
- `src/App.jsx` routing, state, dan halaman aplikasi.

## Dokumentasi
Lihat [DESIGN.md](DESIGN.md), [AI-LOG.md](AI-LOG.md), dan [AGENTS.md](AGENTS.md).

## Checklist sebelum pengumpulan
- [ ] Jalankan npm install dan npm run dev.
- [ ] Uji tambah, edit, hapus, dan checklist harian.
- [ ] Uji pencarian dan filter.
- [ ] Refresh untuk memastikan localStorage.
- [ ] Jalankan npm run build.
- [ ] Ambil screenshot desktop dan mobile.
- [ ] Lengkapi AI-LOG dengan prompt aktual.
- [ ] Buat repository GitHub dan deploy.
- [ ] Siapkan slide presentasi dan rekaman demo jika diwajibkan.
