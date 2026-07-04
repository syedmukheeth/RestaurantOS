"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatCompact, formatCurrency } from "@/lib/utils";

interface Row {
  name: string;
  sales: number;
  profit: number;
}

export function BranchComparisonChart({ data }: { data: Row[] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }} barGap={6}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
        <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={11} tick={{ fill: "#64748b" }} />
        <YAxis
          tickLine={false}
          axisLine={false}
          fontSize={11}
          tick={{ fill: "#64748b" }}
          tickFormatter={(v) => formatCompact(v)}
          width={54}
        />
        <Tooltip
          cursor={{ fill: "#f8fafc" }}
          contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
          formatter={(value, name) => [formatCurrency(Number(value)), String(name)]}
        />
        <Bar dataKey="sales" name="Sales" fill="#2563eb" radius={[6, 6, 0, 0]} maxBarSize={28} />
        <Bar dataKey="profit" name="Profit" fill="#16a34a" radius={[6, 6, 0, 0]} maxBarSize={28} />
      </BarChart>
    </ResponsiveContainer>
  );
}
