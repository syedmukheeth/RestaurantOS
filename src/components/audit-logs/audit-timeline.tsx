import { ArrowRight, Laptop, MapPin, ShieldCheck } from "lucide-react";
import type { AuditLog } from "@/lib/types";
import { formatDateTime, formatTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function AuditTimeline({ logs, compact = false }: { logs: AuditLog[]; compact?: boolean }) {
  return (
    <ol className="relative space-y-0">
      {logs.map((log, i) => (
        <li key={log.id} className="relative flex gap-4 pb-6 last:pb-0">
          {i !== logs.length - 1 && (
            <span className="absolute left-[15px] top-8 bottom-0 w-px bg-border" />
          )}
          <span className="relative z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-accent-foreground">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1 rounded-2xl border border-border bg-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[13.5px] font-medium text-foreground">{log.action}</p>
              <span className="font-mono text-[11.5px] text-muted-foreground">
                {compact ? formatTime(log.timestamp) : formatDateTime(log.timestamp)}
              </span>
            </div>
            <p className="mt-0.5 text-[12.5px] text-muted-foreground">{log.actor}</p>

            {log.before && log.after && (
              <div className="mt-2 flex items-center gap-2 text-[12.5px]">
                <Badge variant="outline" className="rounded-md font-mono font-normal text-muted-foreground">
                  {log.before}
                </Badge>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                <Badge className="rounded-md bg-accent font-mono font-normal text-accent-foreground">
                  {log.after}
                </Badge>
              </div>
            )}

            {!compact && (
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> {log.location}
                </span>
                <span className="flex items-center gap-1">
                  <Laptop className="h-3 w-3" /> {log.device}
                </span>
                <span className="font-mono">{log.ip}</span>
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
