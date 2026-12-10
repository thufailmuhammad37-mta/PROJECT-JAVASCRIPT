import { useMemo, useState } from "react";
import { Routes,Route,Link } from "react-router-dom";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS,CategoryScale,LinearScale,BarElement,Tooltip,Legend } from "chart.js";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import HabitCard from "./components/HabitCard";
import HabitForm from "./components/HabitForm";
import ApiQuote from "./components/ApiQuote";
import useLocalStorage from "./hooks/useLocalStorage";
import {seedHabits} from "./data/seedHabits";
ChartJS.register(CategoryScale,LinearScale,BarElement,Tooltip,Legend);

function Dashboard({habits,toggle,remove,edit}) {
 const total=habits.length, targetTotal=habits.reduce((s,h)=>s+h.target,0), done=habits.reduce((s,h)=>s+h.logs.filter(Boolean).length,0);
 const achieved=habits.filter(h=>h.logs.filter(Boolean).length>=h.target).length;
 const percent=targetTotal?Math.round(done/targetTotal*100):0;
 const data={labels:habits.map(h=>h.name.length>17?h.name.slice(0,17)+"…":h.name),datasets:[{label:"Hari dilakukan",data:habits.map(h=>h.logs.filter(Boolean).length),backgroundColor:"#34d399",borderRadius:8}]};
 const options={responsive:true,plugins:{legend:{display:false}},scales:{x:{ticks:{color:"#94a3b8"},grid:{display:false}},y:{beginAtZero:true,max:7,ticks:{stepSize:1,color:"#94a3b8"},grid:{color:"rgba(148,163,184,.12)"}}}};
 return <div className="space-y-7"><section><p className="text-sm font-semibold text-emerald-300">Small steps, big changes.</p><h1 className="mt-2 text-3xl font-black text-white md:text-4xl">Bangun kebiasaan baikmu 🌱</h1><p className="mt-2 text-slate-400">Konsisten sedikit demi sedikit. Tandai setiap hari saat kamu berhasil melakukannya.</p></section>
 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><StatCard label="Total kebiasaan" value={total} sub="Kebiasaan aktif" icon="🌿"/><StatCard label="Target tercapai" value={`${achieved}/${total}`} sub="Kebiasaan memenuhi target" icon="🏆"/><StatCard label="Aktivitas tercatat" value={done} sub="Hari berhasil minggu ini" icon="✅"/><StatCard label="Progres mingguan" value={`${percent}%`} sub="Dari seluruh target mingguan" icon="📈"/></div>
 <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]"><section className="panel min-w-0 rounded-2xl p-5"><h2 className="mb-5 font-bold text-white">Progres setiap kebiasaan</h2>{habits.length?<Bar data={data} options={options}/>:<p className="text-sm text-slate-500">Tambahkan kebiasaan untuk melihat grafik.</p>}</section><div className="space-y-5"><section className="panel rounded-2xl p-5"><h2 className="font-bold text-white">Fokus minggu ini</h2><p className="mt-2 text-4xl font-black text-emerald-300">{percent}%</p><p className="mt-1 text-sm text-slate-400">{done} dari {targetTotal} target harian sudah dilakukan.</p><div className="mt-4 h-2 rounded-full bg-slate-800"><div className="h-2 rounded-full bg-emerald-300" style={{width:`${percent}%`}}/></div></section><ApiQuote/></div></div>
 <section><div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-xl font-bold text-white">Kebiasaanmu</h2><Link to="/habits" className="text-sm font-semibold text-emerald-300">Lihat semua →</Link></div><div className="grid gap-4 md:grid-cols-2">{habits.slice(0,4).map(h=><HabitCard key={h.id} habit={h} onToggle={toggle} onEdit={edit} onDelete={remove}/>)}</div></section></div>;
}
function Habits({habits,toggle,remove,edit}) {
 const [query,setQuery]=useState(""),[category,setCategory]=useState("Semua");
 const categories=[...new Set(habits.map(h=>h.category))];
 const visible=habits.filter(h=>h.name.toLowerCase().includes(query.toLowerCase())&&(category==="Semua"||h.category===category));
 return <div className="space-y-6"><div><p className="text-sm font-semibold text-emerald-300">Konsistensi adalah kunci</p><h1 className="mt-2 text-3xl font-black text-white">Daftar Kebiasaan</h1><p className="mt-2 text-slate-400">Tekan kotak hari untuk mencatat kebiasaan yang sudah dilakukan.</p></div><div className="panel grid gap-3 rounded-2xl p-4 md:grid-cols-[1fr_220px]"><input className="field" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari kebiasaan..."/><select className="field" value={category} onChange={e=>setCategory(e.target.value)}><option>Semua</option>{categories.map(c=><option key={c}>{c}</option>)}</select></div><p className="text-sm text-slate-500">{visible.length} kebiasaan ditemukan</p><div className="grid gap-4 md:grid-cols-2">{visible.map(h=><HabitCard key={h.id} habit={h} onToggle={toggle} onEdit={edit} onDelete={remove}/>)}</div>{!visible.length&&<p className="panel rounded-2xl p-8 text-center text-slate-400">Belum ada kebiasaan yang cocok.</p>}</div>;
}
function About(){return <section className="panel max-w-3xl rounded-2xl p-7"><p className="text-sm font-semibold text-emerald-300">Tentang aplikasi</p><h1 className="mt-2 text-3xl font-black text-white">HabitFlow — Habit Tracker</h1><p className="mt-4 leading-7 text-slate-300">HabitFlow membantu pengguna membangun kebiasaan positif melalui target mingguan. Pengguna dapat membuat kebiasaan, menentukan target 1–7 hari per minggu, mencatat aktivitas harian, dan memantau progres melalui dashboard.</p><h2 className="mt-6 font-bold text-white">Teknologi</h2><p className="mt-2 text-sm text-slate-400">React, JavaScript/JSX, Vite, Tailwind CSS, React Router DOM, Chart.js, fetch API, dan localStorage.</p></section>}
function NotFound(){return <section className="panel rounded-2xl p-10 text-center"><p className="text-5xl font-black text-emerald-300">404</p><h1 className="mt-3 text-xl font-bold text-white">Halaman tidak ditemukan</h1><Link className="mt-4 inline-block text-emerald-300" to="/">Kembali ke dashboard</Link></section>}

export default function App(){
 const [habits,setHabits]=useLocalStorage("habitflow-habits-v1",seedHabits);
 const [editing,setEditing]=useState(null);
 function add(data){setHabits(old=>[{...data,id:crypto.randomUUID(),logs:Array(7).fill(false),createdAt:new Date().toISOString().slice(0,10)},...old]);}
 function update(data){setHabits(old=>old.map(h=>h.id===editing.id?{...h,...data}:h));setEditing(null);}
 function toggle(id,index){setHabits(old=>old.map(h=>h.id===id?{...h,logs:h.logs.map((v,i)=>i===index?!v:v)}:h));}
 function remove(id){const h=habits.find(x=>x.id===id);if(h&&window.confirm(`Hapus kebiasaan "${h.name}"?`)){setHabits(old=>old.filter(x=>x.id!==id));if(editing?.id===id)setEditing(null);}}
 function save(data){if(editing)update(data);else add(data);}
 return <div className="min-h-screen"><Navbar/><main className="mx-auto max-w-6xl space-y-7 px-4 py-8 md:py-10"><Routes>
 <Route path="/" element={<Dashboard habits={habits} toggle={toggle} remove={remove} edit={setEditing}/>}/>
 <Route path="/habits" element={<Habits habits={habits} toggle={toggle} remove={remove} edit={setEditing}/>}/>
 <Route path="/about" element={<About/>}/><Route path="*" element={<NotFound/>}/>
 </Routes>
 <section className="panel rounded-2xl p-5"><HabitForm key={editing?.id||"new"} initial={editing} onSave={save} onCancel={editing?()=>setEditing(null):undefined}/></section>
 </main><footer className="border-t border-slate-800 px-4 py-6 text-center text-xs text-slate-600">HabitFlow · Satu kebiasaan baik setiap hari.</footer></div>;
}