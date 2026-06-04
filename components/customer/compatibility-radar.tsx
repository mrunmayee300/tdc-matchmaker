"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

export function CompatibilityRadar({ data }: { data: { subject: string; value: number }[] }) {
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data}>
          <PolarGrid stroke="#1a2744" strokeOpacity={0.15} />
          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#1a2744" }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
          <Radar name="Compatibility" dataKey="value" stroke="#c9a227" fill="#c9a227" fillOpacity={0.35} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
