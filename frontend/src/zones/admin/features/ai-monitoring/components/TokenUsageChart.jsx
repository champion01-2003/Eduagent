
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function TokenUsageChart({ data = [] }) {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 12, right: 12, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="inputTokensFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#b0a36e" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#b0a36e" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="outputTokensFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#64748b" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#64748b" stopOpacity={0.02} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" vertical={false} />
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 12 }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} />
          <Tooltip
            formatter={(value) => [Number(value).toLocaleString(), "Tokens"]}
            contentStyle={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              color: "var(--text)",
            }}
          />
          <Area type="monotone" dataKey="input" name="Input tokens" stroke="#b0a36e" fill="url(#inputTokensFill)" strokeWidth={2.5} />
          <Area type="monotone" dataKey="output" name="Output tokens" stroke="#64748b" fill="url(#outputTokensFill)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
