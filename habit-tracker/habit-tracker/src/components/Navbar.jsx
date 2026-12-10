import { NavLink } from "react-router-dom";
export default function Navbar() {
  const links = [["/", "Dashboard"], ["/habits", "Kebiasaan"], ["/about", "Tentang"]];
  return <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/85 backdrop-blur">
    <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
      <NavLink to="/" className="flex items-center gap-3 font-black text-white"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-300 text-xl text-emerald-950">✓</span><span>Habit<span className="text-emerald-300">Flow</span></span></NavLink>
      <div className="flex gap-1">{links.map(([to,label]) => <NavLink key={to} to={to} end={to==="/"} className={({isActive}) => `rounded-xl px-3 py-2 text-sm font-semibold ${isActive ? "bg-emerald-300/15 text-emerald-200" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}>{label}</NavLink>)}</div>
    </nav></header>;
}