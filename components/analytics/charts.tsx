"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = ["#1a2744", "#c9a227", "#4a6fa5", "#8b7355", "#2d5a4a", "#6b4c7a"];

interface ChartData {
  name: string;
  value: number;
}

export function ScoreDistributionChart({ data }: { data: ChartData[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1a2744" strokeOpacity={0.1} />
        <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#1a2744" }} />
        <YAxis tick={{ fontSize: 12, fill: "#1a2744" }} />
        <Tooltip contentStyle={{ background: "#faf8f5", border: "1px solid #1a2744/10" }} />
        <Bar dataKey="value" fill="#c9a227" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function PieDistributionChart({ data, title }: { data: ChartData[]; title: string }) {
  return (
    <div>
      <p className="text-sm font-medium text-[#1a2744] mb-2">{title}</p>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CitiesBarChart({ data }: { data: ChartData[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ left: 60 }}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.1} />
        <XAxis type="number" tick={{ fontSize: 12 }} />
        <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={80} />
        <Tooltip />
        <Bar dataKey="value" fill="#1a2744" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
