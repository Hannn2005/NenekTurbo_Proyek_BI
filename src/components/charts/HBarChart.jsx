import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

/** Bar chart horizontal generik (genre, rate, ranking artis). */
export default function HBarChart({ data, categoryKey, valueKey, name, fill = "#6366f1", domain }) {
  return (
    <div className="h-[28rem]">
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ left: 40 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" domain={domain} />
          <YAxis type="category" dataKey={categoryKey} width={130} />
          <Tooltip />
          <Bar dataKey={valueKey} name={name} fill={fill} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
