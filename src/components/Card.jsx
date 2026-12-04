export default function Card({ title, children, className = "" }) {
  return (
    <section className={`rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 ${className}`}>
      {title && <h3 className="mb-3 text-sm font-semibold text-slate-600">{title}</h3>}
      {children}
    </section>
  );
}
