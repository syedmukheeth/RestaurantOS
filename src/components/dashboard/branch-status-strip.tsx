import { BRANCHES } from "@/lib/data/branches";
import { cn } from "@/lib/utils";

export function BranchStatusStrip() {
  return (
    <div className="flex flex-wrap gap-2">
      {BRANCHES.map((b) => (
        <div
          key={b.id}
          className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2"
        >
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              b.status === "online" ? "bg-success" : "bg-muted-foreground",
              b.status === "online" && "animate-pulse"
            )}
          />
          <span className="text-[13px] font-medium">{b.name}</span>
          <span className="text-[11px] text-muted-foreground capitalize">{b.status}</span>
        </div>
      ))}
    </div>
  );
}
