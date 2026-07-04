import type { TopItem } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function TopItemsList({ items }: { items: TopItem[] }) {
  const max = Math.max(...items.map((i) => i.revenue), 1);
  return (
    <ul className="space-y-3.5">
      {items.map((item, i) => (
        <li key={item.name}>
          <div className="flex items-center justify-between text-[13px]">
            <span className="flex items-center gap-2 font-medium text-foreground">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-secondary text-[11px] text-secondary-foreground">
                {i + 1}
              </span>
              {item.name}
            </span>
            <span className="font-mono text-muted-foreground">{formatCurrency(item.revenue)}</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary/80"
              style={{ width: `${(item.revenue / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
