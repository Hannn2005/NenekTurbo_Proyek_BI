/** Bangun ego network (BFS) di sekitar node `focus` dengan batas jumlah node. */
export function buildEgo(nodes, links, focus, hops, types, cap = 300) {
  if (focus == null || !nodes.has(focus)) return { nodes: [], links: [] };
  const adj = new Map();
  const push = (id, l) => {
    if (!adj.has(id)) adj.set(id, []);
    adj.get(id).push(l);
  };
  for (const l of links) {
    if (!types.includes(l.type)) continue;
    push(l.source, l);
    push(l.target, l);
  }
  const seen = new Set([focus]);
  const keep = new Set();
  let frontier = [focus];
  for (let h = 0; h < hops; h += 1) {
    const next = [];
    for (const id of frontier) {
      for (const l of adj.get(id) ?? []) {
        keep.add(l);
        const other = l.source === id ? l.target : l.source;
        if (!seen.has(other) && seen.size < cap) {
          seen.add(other);
          next.push(other);
        }
      }
    }
    frontier = next;
  }
  // salin objek: react-force-graph memutasi source/target menjadi referensi node
  return {
    nodes: [...seen].map((id) => ({ ...nodes.get(id) })),
    links: [...keep].filter((l) => seen.has(l.source) && seen.has(l.target)).map((l) => ({ ...l })),
  };
}
