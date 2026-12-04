import { useEffect, useMemo, useState } from "react";
import { DataContext } from "./DataContext";
import { processGraph } from "../lib/processGraph";

export default function DataProvider({ children }) {
  const [state, setState] = useState({ status: "loading" });
  // range null = seluruh rentang tahun pada data
  const [filters, setFilters] = useState({ range: null, genres: [] });

  useEffect(() => {
    let cancelled = false;
    fetch("/data/MC1_graph.json")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((raw) => !cancelled && setState({ status: "ready", data: processGraph(raw) }))
      .catch((e) => !cancelled && setState({ status: "error", message: e.message }));
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => ({ data: state.data, filters, setFilters }), [state.data, filters]);

  if (state.status === "loading") return <p className="p-8 text-slate-500">Memuat MC1_graph.json…</p>;
  if (state.status === "error")
    return <p className="p-8 text-red-600">Gagal memuat /data/MC1_graph.json ({state.message}). Pastikan file ada di public/data/.</p>;
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
