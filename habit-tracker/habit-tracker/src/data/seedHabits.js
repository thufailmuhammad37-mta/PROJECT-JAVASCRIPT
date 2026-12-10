const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const today = new Date().getDay();
const todayIndex = (today + 6) % 7;
const week = (offsets) => days.map((_, i) => offsets.includes(i) && i <= todayIndex);
export const seedHabits = [
  { id: "h1", name: "Minum air putih 8 gelas", category: "Kesehatan", target: 7, color: "blue", logs: week([0,1,2,3,4,5,6]), createdAt: "2026-12-01" },
  { id: "h2", name: "Membaca 15 menit", category: "Belajar", target: 5, color: "violet", logs: week([0,1,3,4]), createdAt: "2026-12-01" },
  { id: "h3", name: "Olahraga ringan", category: "Kesehatan", target: 4, color: "emerald", logs: week([1,2,4]), createdAt: "2026-12-02" },
  { id: "h4", name: "Belajar bahasa Inggris", category: "Pengembangan diri", target: 5, color: "amber", logs: week([0,2,3]), createdAt: "2026-12-03" }
];
export { days };