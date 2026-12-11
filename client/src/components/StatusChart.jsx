import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { STATUSES } from "../utils/format.js";

const COLORS = {
  Planned: "#64748b",
  Applied: "#2563eb",
  Interview: "#d97706",
  Offer: "#16a34a",
  Rejected: "#dc2626",
};

function StatusChart({ counts }) {
  const data = STATUSES.map((status) => ({ status, count: counts[status] }));

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="status" interval={0} tick={{ fontSize: 12 }} />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Bar dataKey="count" radius={[6, 6, 0, 0]}>
          {data.map((row) => (
            <Cell key={row.status} fill={COLORS[row.status]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export default StatusChart;
