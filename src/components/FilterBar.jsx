import { useMemo } from "react";
import Card from "./Card";
import useData from "../hooks/useData";

export default function FilterBar() {
  const { data, filters, setFilters } = useData();
  const from = filters.range?.[0] ?? data.yearMin;
  const to = filters.range?.[1] ?? data.yearMax;
  const allGenres = useMemo(() => [...new Set(data.yg.map((d) => d.g))].sort(), [data]);
  const setRange = (r) => setFilters((f) => ({ ...f, range: r }));

  return (
    <Card className="mb-4">
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <label className="flex items-center gap-2">
          Tahun
          <input type="number" className="w-20 rounded border px-2 py-1" value={from} min={data.yearMin} max={to}
            onChange={(e) => setRange([Number(e.target.value), to])} />
          –
          <input type="number" className="w-20 rounded border px-2 py-1" value={to} min={from} max={data.yearMax}
            onChange={(e) => setRange([from, Number(e.target.value)])} />
        </label>
        <label className="flex items-center gap-2">
          Genre
          <select multiple className="h-20 rounded border px-2 py-1" value={filters.genres}
            onChange={(e) => setFilters((f) => ({ ...f, genres: [...e.target.selectedOptions].map((o) => o.value) }))}>
            {allGenres.map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
        <button className="rounded bg-slate-100 px-3 py-1 hover:bg-slate-200"
          onClick={() => setFilters({ range: null, genres: [] })}>Reset</button>
        <span className="text-xs text-slate-400">Ctrl/Cmd + klik untuk pilih banyak genre. Filter berlaku di halaman Overview dan Genre.</span>
      </div>
    </Card>
  );
}
