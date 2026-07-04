import { ArrowDownToLine, ArrowUpFromLine, Banknote, Lock, ReceiptText, type LucideIcon } from "lucide-react";
import type { CashMovement, CashMovementType } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

const ICONS: Record<CashMovementType, LucideIcon> = {
  opening: ArrowDownToLine,
  cash_sale: Banknote,
  expense: ReceiptText,
  withdrawal: ArrowUpFromLine,
  closing: Lock,
};

const TONE: Record<CashMovementType, string> = {
  opening: "bg-secondary text-secondary-foreground",
  cash_sale: "bg-success/10 text-success",
  expense: "bg-danger/10 text-danger",
  withdrawal: "bg-warning/15 text-warning",
  closing: "bg-secondary text-secondary-foreground",
};

const SIGN: Record<CashMovementType, "+" | "-" | ""> = {
  opening: "",
  cash_sale: "+",
  expense: "-",
  withdrawal: "-",
  closing: "",
};

export function CashMovementTimeline({ movements }: { movements: CashMovement[] }) {
  return (
    <ol className="relative">
      {movements.map((m, i) => {
        const Icon = ICONS[m.type];
        return (
          <li key={m.id} className="relative flex gap-4 pb-6 last:pb-0">
            {i !== movements.length - 1 && (
              <span className="absolute left-[15px] top-8 bottom-0 w-px bg-border" />
            )}
            <span className={cn("relative z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border", TONE[m.type])}>
              <Icon className="h-4 w-4" />
            </span>
            <div className="flex min-w-0 flex-1 items-center justify-between rounded-2xl border border-border bg-card px-4 py-3">
              <div className="min-w-0">
                <p className="text-[13px] font-medium capitalize text-foreground">{m.type.replace("_", " ")}</p>
                <p className="text-[11.5px] text-muted-foreground">{m.note} · {m.time}</p>
              </div>
              <span className="shrink-0 font-mono text-[13.5px] font-semibold text-foreground">
                {SIGN[m.type]}{formatCurrency(m.amount)}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
