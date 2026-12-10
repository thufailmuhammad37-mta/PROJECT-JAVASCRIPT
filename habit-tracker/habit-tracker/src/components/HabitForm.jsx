import { useEffect, useState } from "react";
const empty = {name:"",category:"Kesehatan",target:5};
export default function HabitForm({initial,onSave,onCancel}) {
  const [form,setForm]=useState(initial ? {name:initial.name,category:initial.category,target:initial.target} : empty);
  const [error,setError]=useState("");
  useEffect(()=>setForm(initial ? {name:initial.name,category:initial.category,target:initial.target} : empty),[initial]);
  function submit(e){e.preventDefault(); if(!form.name.trim()){setError("Nama kebiasaan wajib diisi.");return;} if(form.name.trim().length<3){setError("Nama kebiasaan minimal 3 karakter.");return;} onSave({...form,name:form.name.trim(),target:Number(form.target)}); if(!initial)setForm(empty);setError("");}
  return <form onSubmit={submit} className="panel space-y-4 rounded-2xl p-5"><div><h2 className="text-lg font-bold text-white">{initial?"Edit kebiasaan":"Tambah kebiasaan"}</h2><p className="mt-1 text-sm text-slate-500">Buat target yang realistis untuk minggu ini.</p></div>
    <div><label className="mb-1 block text-sm text-slate-300">Nama kebiasaan *</label><input className="field" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Contoh: Membaca 15 menit"/></div>
    <div><label className="mb-1 block text-sm text-slate-300">Kategori</label><select className="field" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>Kesehatan</option><option>Belajar</option><option>Pengembangan diri</option><option>Produktivitas</option><option>Lainnya</option></select></div>
    <div><label className="mb-1 block text-sm text-slate-300">Target mingguan</label><select className="field" value={form.target} onChange={e=>setForm({...form,target:Number(e.target.value)})}>{[1,2,3,4,5,6,7].map(n=><option key={n} value={n}>{n} hari per minggu</option>)}</select></div>
    {error&&<p role="alert" className="text-sm text-rose-300">{error}</p>}<div className="flex gap-2"><button className="btn-primary">{initial?"Simpan perubahan":"Tambah kebiasaan"}</button>{onCancel&&<button type="button" className="btn-secondary" onClick={onCancel}>Batal</button>}</div>
  </form>;
}