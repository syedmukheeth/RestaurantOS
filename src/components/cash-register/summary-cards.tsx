import { ArrowDownToLine, ArrowUpFromLine, Banknote, Lock, ReceiptText } from "lucide-react";
import type { CashRegisterSummary } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function CashSummaryCards({ summary }: { summary: CashRegisterSummary }) {
  const items = [
    { label: "Opening Cash", value: summary.opening, icon: ArrowDownToLine, tone: "default" as const },
    { label: "Cash Sales", value: summary.cashSales, icon: Banknote, tone: "success" as const },
    { label: "Cash Expenses", value: summary.cashExpenses, icon: ReceiptText, tone: "danger" as const },
    { label: "Withdrawals", value: summary.withdrawals, icon: ArrowUpFromLine, tone: "warning" as const },
    { label: "Closing Cash", value: summary.closing, icon: Lock, tone: "default" as const },
  ];

  const toneClasses: Record<string, string> = {
    default: "bg-secondary text-secondary-foreground",
    success: "bg-success/10 text-success",
    warning: "bg-warning/15 text-warning",
    danger: "bg-danger/10 text-danger",
  };

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium text-muted-foreground">{item.label}</span>
            <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${toneClasses[item.tone]}`}>
              <item.icon className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-xl font-semibold tracking-tight text-foreground">
            {formatCurrency(item.value)}
          </p>
        </div>
      ))}
    </div>
  );
}
