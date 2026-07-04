"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DayPoint } from "@/lib/types";
import { formatCompact, formatCurrency } from "@/lib/utils";

export function SalesTrendChart({ data }: { data: DayPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity={0.22} />
            <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="profitFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16a34a" stopOpacity={0.18} />
            <stop offset="100%" stopColor="#16a34a" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="expensesFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dc2626" stopOpacity={0.12} />
            <stop offset="100%" stopColor="#dc2626" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          fontSize={11}
          tick={{ fill: "#64748b" }}
          interval={Math.max(0, Math.ceil(data.length / 8) - 1)}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          fontSize={11}
          tick={{ fill: "#64748b" }}
          tickFormatter={(v) => formatCompact(v)}
          width={54}
        />
        <Tooltip
          contentStyle={{
            borderRadius: 12,
            border: "1px solid #e2e8f0",
            fontSize: 12,
            boxShadow: "0 4px 16px rgba(15,23,42,0.08)",
          }}
          formatter={(value, name) => [formatCurrency(Number(value)), String(name)]}
        />
        <Area type="monotone" dataKey="sales" name="Sales" stroke="#2563eb" strokeWidth={2} fill="url(#salesFill)" />
        <Area type="monotone" dataKey="profit" name="Profit" stroke="#16a34a" strokeWidth={2} fill="url(#profitFill)" />
        <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#dc2626" strokeWidth={1.5} fill="url(#expensesFill)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
