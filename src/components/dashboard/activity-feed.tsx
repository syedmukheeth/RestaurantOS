import { Activity } from "lucide-react";
import type { ActivityItem } from "@/lib/types";
import { branchById } from "@/lib/data/branches";
import { formatDateTime } from "@/lib/utils";

export function ActivityFeed({ items }: { items: ActivityItem[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.id} className="flex gap-3">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <Activity className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] leading-snug text-foreground">
              <span className="font-medium">{item.actor}</span>{" "}
              <span className="text-muted-foreground">{item.action.toLowerCase()}</span>
            </p>
            <p className="mt-0.5 text-[11.5px] text-muted-foreground">
              {branchById(item.branchId).name} · {formatDateTime(item.time)}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
