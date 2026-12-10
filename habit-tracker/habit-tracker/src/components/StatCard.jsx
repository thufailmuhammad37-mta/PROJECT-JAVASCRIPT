export default function StatCard({label,value,sub,icon}) {
  return <section className="panel rounded-2xl p-5"><div className="flex items-center justify-between"><p className="text-sm text-slate-400">{label}</p><span className="text-xl">{icon}</span></div><p className="mt-3 text-3xl font-black text-white">{value}</p><p className="mt-1 text-xs text-slate-500">{sub}</p></section>;
}