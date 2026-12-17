import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

/** Bar chart horizontal generik (genre, rate, ranking artis). */
export default function HBarChart({ data, categoryKey, valueKey, name, fill = "#6366f1", domain }) {
  return (
    <div style={{ height: Math.max(448, data.length * 28) }}>
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ left: 40 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" domain={domain} />
          <YAxis type="category" dataKey={categoryKey} width={150} interval={0} />
          <Tooltip />
          <Bar dataKey={valueKey} name={name} fill={fill} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
