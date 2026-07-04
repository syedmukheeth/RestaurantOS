import { formatCurrency } from "@/lib/utils";

export function LedgerDailySummary({
  opening,
  credits,
  debits,
  closing,
}: {
  opening: number;
  credits: number;
  debits: number;
  closing: number;
}) {
  const items = [
    { label: "Opening Balance", value: opening },
    { label: "Total Credits", value: credits, positive: true },
    { label: "Total Debits", value: debits, negative: true },
    { label: "Closing Balance", value: closing },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-border bg-card p-5">
          <span className="text-[13px] font-medium text-muted-foreground">{item.label}</span>
          <p
            className={`mt-2 font-mono text-xl font-semibold tracking-tight ${
              item.positive ? "text-success" : item.negative ? "text-danger" : "text-foreground"
            }`}
          >
            {item.positive && "+"}
            {item.negative && "-"}
            {formatCurrency(item.value)}
          </p>
        </div>
      ))}
    </div>
  );
}
