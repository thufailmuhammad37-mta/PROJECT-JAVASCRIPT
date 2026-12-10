# DESIGN — HabitFlow Habit Tracker

## Masalah dan pengguna
Pengguna ingin membangun kebiasaan positif tetapi sulit menjaga konsistensi dan melihat progres. Target pengguna: pelajar atau individu yang ingin mengelola kebiasaan pribadi.

## Fitur
- CRUD kebiasaan: tambah, lihat, edit, hapus.
- Target mingguan 1–7 hari.
- Checklist aktivitas untuk setiap hari Senin–Minggu.
- Dashboard statistik dan grafik progres.
- Pencarian nama kebiasaan dan filter kategori.
- Penyimpanan persisten dengan localStorage.
- Fetch kutipan motivasi dari DummyJSON dengan loading/error state.

## Routes
| Route | Konten |
|---|---|
| / | Dashboard statistik, grafik, fokus mingguan, kebiasaan |
| /habits | Daftar, pencarian, filter, checklist mingguan |
| /about | Informasi aplikasi dan teknologi |
| * | Halaman 404 |

## Model data
Habit: `id`, `name`, `category`, `target` (1–7), `color`, `logs` (array boolean tujuh hari), `createdAt`.
Contoh: `{"id":"h1","name":"Membaca 15 menit","category":"Belajar","target":5,"logs":[true,true,false,true,false,false,false]}`.
Key localStorage: `habitflow-habits-v1`.

## Komponen reusable
- Navbar: navigasi.
- StatCard: kartu ringkasan.
- HabitCard: tampilan kebiasaan dan checklist tujuh hari.
- HabitForm: form tambah/edit dan validasi.
- ApiQuote: fetch kutipan motivasi dengan status loading/error.

## Alur pengguna
Buka dashboard → tambah kebiasaan → tentukan target mingguan → centang hari ketika kebiasaan dilakukan → lihat persentase dan grafik → edit/hapus jika perlu.

## Desain
Tema gelap dengan aksen hijau mint untuk memberi kesan pertumbuhan dan progres. Layout grid pada desktop dan satu kolom pada layar kecil. Panel memiliki kontras tinggi dan kontrol checklist yang mudah disentuh.

## Kriteria pengujian
- [ ] Tambah kebiasaan dengan data valid.
- [ ] Form menolak nama kosong atau kurang dari 3 karakter.
- [ ] Edit dan hapus kebiasaan.
- [ ] Checklist hari bisa diubah.
- [ ] Target 1–7 hari dapat dipilih.
- [ ] Search dan filter kategori bekerja.
- [ ] Refresh tidak menghapus data.
- [ ] Grafik dan statistik berubah sesuai data.
- [ ] API menunjukkan loading, data, atau error.
- [ ] Route tidak dikenal menampilkan 404.
- [ ] Layout diuji pada mobile dan desktop.
