"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { PaymentMix } from "@/lib/types";

const COLORS: Record<string, string> = {
  cash: "#16a34a",
  upi: "#2563eb",
  phonepe: "#7c3aed",
  card: "#f59e0b",
};

export function PaymentMixChart({ data }: { data: PaymentMix[] }) {
  return (
    <div className="flex items-center gap-6">
      <ResponsiveContainer width={140} height={140}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="label"
            innerRadius={40}
            outerRadius={62}
            paddingAngle={3}
            strokeWidth={0}
          >
            {data.map((d) => (
              <Cell key={d.mode} fill={COLORS[d.mode]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, name) => [`${Number(value).toFixed(1)}%`, String(name)]}
            contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-1 flex-col gap-2.5">
        {data.map((d) => (
          <div key={d.mode} className="flex items-center justify-between text-[13px]">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: COLORS[d.mode] }} />
              <span className="text-muted-foreground">{d.label}</span>
            </div>
            <span className="font-mono font-medium text-foreground">{d.value.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
