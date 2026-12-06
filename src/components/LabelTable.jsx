export default function LabelTable({ labels }) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b text-left text-slate-500"><th className="py-1">Label</th><th>Karya</th><th>% notable</th></tr>
      </thead>
      <tbody>
        {labels.map((l) => (
          <tr key={l.name} className="border-b border-slate-100">
            <td className="py-1">{l.name}</td><td>{l.works}</td><td>{(l.notableRate * 100).toFixed(1)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
