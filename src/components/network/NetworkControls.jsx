import Card from "../Card";
import { TYPE_COLOR } from "../../lib/constants";

export default function NetworkControls({ query, onQuery, hits, onPick, hops, onHops, allTypes, types, onToggleType }) {
  return (
    <Card title="Kontrol">
      <input className="w-full rounded border px-2 py-1 text-sm" placeholder="Cari artis / lagu / album…"
        value={query} onChange={(e) => onQuery(e.target.value)} />
      <ul className="mt-2 text-sm">
        {hits.map((n) => (
          <li key={n.id}>
            <button className="w-full rounded px-2 py-1 text-left hover:bg-slate-100" onClick={() => onPick(n.id)}>
              {n.name} <span className="text-xs text-slate-400">· {n.type}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs font-semibold text-slate-500">Kedalaman</p>
      <div className="flex gap-2 text-sm">
        {[1, 2].map((h) => (
          <button key={h} onClick={() => onHops(h)} className={`rounded px-3 py-1 ${hops === h ? "bg-indigo-600 text-white" : "bg-slate-100"}`}>
            {h} hop
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs font-semibold text-slate-500">Tipe relasi</p>
      <div className="mt-1 space-y-1 text-sm">
        {allTypes.map((t) => (
          <label key={t} className="flex items-center gap-2">
            <input type="checkbox" checked={types.includes(t)} onChange={() => onToggleType(t)} />
            {t}
          </label>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        {Object.entries(TYPE_COLOR).map(([k, c]) => (
          <span key={k} className="flex items-center gap-1">
            <i className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: c }} />{k}
          </span>
        ))}
      </div>
    </Card>
  );
}
