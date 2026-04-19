export default function StatCard({ value, label }) {
  return (
    <div className="bg-white/[0.03] border border-brand-light/[0.08] rounded p-4 text-center">
      <span className="block font-display text-2xl text-brand-gold">{value}</span>
      <span className="text-[10px] text-brand-light/40 tracking-widest uppercase font-body">{label}</span>
    </div>
  );
}