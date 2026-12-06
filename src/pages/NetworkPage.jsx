import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Card from "../components/Card";
import NetworkControls from "../components/network/NetworkControls";
import EgoGraph from "../components/network/EgoGraph";
import useData from "../hooks/useData";
import { buildEgo } from "../lib/egoNetwork";

export default function NetworkPage() {
  const { data } = useData();
  const [params, setParams] = useSearchParams(); // fokus disimpan di URL: /network?node=123
  const focus = params.has("node") ? Number(params.get("node")) : null;
  const [query, setQuery] = useState("");
  const [hops, setHops] = useState(1);
  const [types, setTypes] = useState(data.etypes);

  const hits = useMemo(() => {
    if (query.length < 2) return [];
    const s = query.toLowerCase();
    return [...data.nodes.values()].filter((n) => n.name.toLowerCase().includes(s)).slice(0, 8);
  }, [data, query]);

  const ego = useMemo(() => buildEgo(data.nodes, data.links, focus, hops, types), [data, focus, hops, types]);
  const sel = focus != null ? data.nodes.get(focus) : null;
  const pick = (id) => { setParams({ node: String(id) }); setQuery(""); };
  const toggleType = (t) => setTypes((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  return (
    <div className="grid gap-4 lg:grid-cols-[18rem_1fr]">
      <NetworkControls query={query} onQuery={setQuery} hits={hits} onPick={pick} hops={hops} onHops={setHops}
        allTypes={data.etypes} types={types} onToggleType={toggleType} />
      <Card title={sel ? `Ego network: ${sel.name} (${ego.nodes.length} node, ${ego.links.length} relasi)` : "Cari node untuk mulai"}>
        {sel ? (
          <>
            <EgoGraph data={ego} onNodeClick={pick} />
            <p className="mt-2 text-xs text-slate-500">Klik node untuk pindah fokus. Panah menunjuk ke karya/entitas yang dirujuk. Maks. 300 node ditampilkan.</p>
          </>
        ) : (
          <p className="py-24 text-center text-sm text-slate-400">Ketik minimal 2 huruf nama artis, lagu, atau album di kolom pencarian.</p>
        )}
      </Card>
    </div>
  );
}
