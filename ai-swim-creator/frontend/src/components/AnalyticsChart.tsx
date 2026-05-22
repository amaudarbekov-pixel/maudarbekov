"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DataPoint {
  date: string;
  engagement: number;
  reach?: number;
}

interface AnalyticsChartProps {
  data: DataPoint[];
  title?: string;
}

export default function AnalyticsChart({ data, title }: AnalyticsChartProps) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
      {title && <h3 className="mb-4 text-lg font-semibold text-white">{title}</h3>}
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 12 }} />
            <YAxis stroke="#64748b" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #334155",
                borderRadius: "8px",
                color: "#e2e8f0",
              }}
            />
            <Line
              type="monotone"
              dataKey="engagement"
              stroke="#38bdf8"
              strokeWidth={2}
              dot={{ fill: "#38bdf8", r: 3 }}
              activeDot={{ r: 5 }}
            />
            {data.some((d) => d.reach !== undefined) && (
              <Line
                type="monotone"
                dataKey="reach"
                stroke="#818cf8"
                strokeWidth={2}
                dot={{ fill: "#818cf8", r: 3 }}
                activeDot={{ r: 5 }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
