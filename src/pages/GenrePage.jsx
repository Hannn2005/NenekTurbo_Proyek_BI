import Card from "../components/Card";
import FilterBar from "../components/FilterBar";
import HBarChart from "../components/charts/HBarChart";
import useFilteredStats from "../hooks/useFilteredStats";

export default function GenrePage() {
  const { byGenre } = useFilteredStats();
  const byRate = [...byGenre].sort((a, b) => b.rate - a.rate).slice(0, 15);

  return (
    <>
      <FilterBar />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Jumlah karya per genre">
          <HBarChart data={byGenre.slice(0, 15)} categoryKey="genre" valueKey="total" name="Karya" />
        </Card>
        <Card title="Persentase notable per genre (%)">
          <HBarChart data={byRate} categoryKey="genre" valueKey="rate" name="% notable" fill="#10b981" domain={[0, 100]} />
        </Card>
      </div>
    </>
  );
}
