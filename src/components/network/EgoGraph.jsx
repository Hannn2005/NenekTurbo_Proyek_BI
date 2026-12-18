import { useEffect, useRef, useState } from "react";
import ForceGraph2D from "react-force-graph-2d";
import { TYPE_COLOR } from "../../lib/constants";

export default function EgoGraph({ data, onNodeClick }) {
  const box = useRef(null);
  const [width, setWidth] = useState(800);

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className="h-[34rem] overflow-hidden rounded bg-slate-900">
      <ForceGraph2D
        width={width}
        height={544}
        graphData={data}
        backgroundColor="#0f172a"
        nodeColor={(n) => TYPE_COLOR[n.type]}
        nodeRelSize={5}
        nodeLabel={(n) =>
          `${n.name} (${n.type}${n.genre ? ", " + n.genre : ""}${n.year ? ", " + n.year : ""})` +
          (n.type === "Song" || n.type === "Album" ? (n.notable ? " ★ Notable" : " · Tidak notable") : "")
        }
        nodeCanvasObjectMode={() => "after"}
        nodeCanvasObject={(n, ctx) => {
          const isWork = n.type === "Song" || n.type === "Album";
          if (!isWork || n.notable) return;      // cincin hanya untuk karya yang TIDAK notable
          ctx.beginPath();
          ctx.arc(n.x, n.y, 7, 0, 2 * Math.PI);  // radius node = 5, jadi cincin 7
          ctx.strokeStyle = "#f8fafc";           // putih
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }}
        linkLabel="type"
        linkColor={() => "rgba(148,163,184,.5)"}
        linkDirectionalArrowLength={4}
        linkDirectionalArrowRelPos={1}
        onNodeClick={(n) => onNodeClick(n.id)}
      />
    </div>
  );
}
