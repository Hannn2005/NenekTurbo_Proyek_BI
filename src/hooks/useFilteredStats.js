import { useMemo } from "react";
import useData from "./useData";

/** Agregat yang mengikuti filter tahun & genre global (dipakai halaman Overview dan Genre). */
export default function useFilteredStats() {
  const { data, filters } = useData();
  const from = filters.range?.[0] ?? data.yearMin;
  const to = filters.range?.[1] ?? data.yearMax;
  const { genres } = filters;

  return useMemo(() => {
    const rows = data.yg.filter((d) => d.y >= from && d.y <= to && (!genres.length || genres.includes(d.g)));
    const years = {};
    const gen = {};
    for (const d of rows) {
      const y = (years[d.y] ??= { year: d.y, total: 0, notable: 0 });
      y.total += d.n;
      y.notable += d.nt;
      const g = (gen[d.g] ??= { genre: d.g, total: 0, notable: 0 });
      g.total += d.n;
      g.notable += d.nt;
    }
    const byYear = Object.values(years).sort((a, b) => a.year - b.year);
    const byGenre = Object.values(gen)
      .map((o) => ({ ...o, rate: Number(((o.notable / o.total) * 100).toFixed(1)) }))
      .sort((a, b) => b.total - a.total);
    return {
      byYear,
      byGenre,
      total: byYear.reduce((s, d) => s + d.total, 0),
      notable: byYear.reduce((s, d) => s + d.notable, 0),
    };
  }, [data, from, to, genres]);
}
