import { INFLUENCE } from "./constants";

const WORK = new Set(["Song", "Album"]);
const CREDIT = new Set(["PerformerOf", "ComposerOf", "LyricistOf", "ProducerOf"]);
const LABEL_EDGES = new Set(["RecordedBy", "DistributedBy"]);

const addTo = (map, key, val) => {
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(val);
};

/**
 * Membaca MC1_graph.json (format networkx node_link_data) apa adanya,
 * lalu menghitung agregat untuk dashboard. Dataset sumber tidak dimodifikasi.
 */
export function processGraph(raw) {
  const nodes = new Map();
  for (const n of raw.nodes) {
    nodes.set(n.id, {
      id: n.id,
      name: n.stage_name || n.name || n.Name || "?",
      type: n["Node Type"],
      genre: n.genre || "",
      year: /^\d+$/.test(String(n.release_date ?? "")) ? Number(n.release_date) : 0,
      notable: Boolean(n.notable),
    });
  }
  const links = raw.links.map((l) => ({ source: l.source, target: l.target, type: l["Edge Type"] }));

  // 1) Agregat tahun x genre (hanya Song & Album)
  const agg = new Map();
  for (const n of nodes.values()) {
    if (WORK.has(n.type) && n.year && n.genre) {
      const k = `${n.year}|${n.genre}`;
      const a = agg.get(k) ?? { y: n.year, g: n.genre, n: 0, nt: 0 };
      a.n += 1;
      if (n.notable) a.nt += 1;
      agg.set(k, a);
    }
  }
  const yg = [...agg.values()];

  // 2) Statistik relasi, pengaruh, kredit artis, dan label
  const edgeTypes = {};
  const inf = new Map();
  const credits = new Map();
  const labelWorks = new Map();
  for (const l of links) {
    edgeTypes[l.type] = (edgeTypes[l.type] ?? 0) + 1;
    if (INFLUENCE.includes(l.type)) inf.set(l.target, (inf.get(l.target) ?? 0) + 1);
    if (CREDIT.has(l.type) && WORK.has(nodes.get(l.target)?.type)) addTo(credits, l.source, l.target);
    if (LABEL_EDGES.has(l.type)) addTo(labelWorks, l.target, l.source);
  }

  const artists = [];
  for (const [p, ws] of credits) {
    const node = nodes.get(p);
    if (node.type !== "Person" && node.type !== "MusicalGroup") continue;
    let notable = 0;
    let influence = inf.get(p) ?? 0;
    for (const w of ws) {
      if (nodes.get(w).notable) notable += 1;
      influence += inf.get(w) ?? 0;
    }
    artists.push({ name: node.name, type: node.type, works: ws.size, notable, influence });
  }
  artists.sort((a, b) => b.influence - a.influence);

  const labels = [...labelWorks]
    .map(([l, ws]) => {
      const nt = [...ws].filter((w) => nodes.get(w)?.notable).length;
      return { name: nodes.get(l)?.name ?? "?", works: ws.size, notableRate: Math.round((nt / ws.size) * 1000) / 1000 };
    })
    .sort((a, b) => b.works - a.works);

  const nodeTypes = {};
  for (const n of nodes.values()) nodeTypes[n.type] = (nodeTypes[n.type] ?? 0) + 1;
  const years = yg.map((d) => d.y);

  return {
    nodes,
    links,
    yg,
    artists: artists.slice(0, 15),
    labels: labels.slice(0, 15),
    summary: { nodes: nodes.size, edges: links.length, nodeTypes, edgeTypes },
    etypes: Object.keys(edgeTypes).sort(),
    yearMin: Math.min(...years),
    yearMax: Math.max(...years),
  };
}
