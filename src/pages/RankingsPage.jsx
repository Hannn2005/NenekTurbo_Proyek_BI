import Card from "../components/Card";
import HBarChart from "../components/charts/HBarChart";
import LabelTable from "../components/LabelTable";
import useData from "../hooks/useData";

export default function RankingsPage() {
  const { data } = useData();
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Top 15 artis berdasarkan skor pengaruh">
        <HBarChart data={data.artists} categoryKey="name" valueKey="influence" name="Skor pengaruh" />
        <p className="mt-2 text-xs text-slate-400">
          Skor = jumlah relasi pengaruh (style, interpolasi, cover, referensi lirik, sample) yang mengarah ke artis atau karyanya.
        </p>
      </Card>
      <Card title="Top 15 label (jumlah karya & % notable)">
        <LabelTable labels={data.labels} />
      </Card>
    </div>
  );
}
