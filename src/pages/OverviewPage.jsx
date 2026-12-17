import Card from "../components/Card";
import Kpi from "../components/Kpi";
import FilterBar from "../components/FilterBar";
import YearLineChart from "../components/charts/YearLineChart";
import useData from "../hooks/useData";
import useFilteredStats from "../hooks/useFilteredStats";
import { fmt } from "../lib/format";

export default function OverviewPage() {
  const { data } = useData();
  const { byYear, total, notable } = useFilteredStats();
  const nt = data.summary.nodeTypes;

  return (
    <>
      <FilterBar multiple={false} />
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          <Kpi label="Karya (lagu+album)" value={fmt(total)} />
          <Kpi label="Notable" value={fmt(notable)} sub={`${total ? ((notable / total) * 100).toFixed(1) : 0}% dari karya`} />
          <Kpi label="Artis & grup" value={fmt((nt.Person ?? 0) + (nt.MusicalGroup ?? 0))} />
          <Kpi label="Label" value={fmt(nt.RecordLabel ?? 0)} />
          <Kpi label="Relasi (edge)" value={fmt(data.summary.edges)} />
        </div>
        <Card title="Jumlah karya per tahun rilis">
          <YearLineChart data={byYear} />
        </Card>
      </div>
    </>
  );
}
