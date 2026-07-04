"use client";

import * as React from "react";
import { Bell, CircleDollarSign, Cog, Store } from "lucide-react";
import { NOTIFICATIONS } from "@/lib/data/notifications";
import type { AppNotification, NotificationCategory } from "@/lib/types";
import { formatDateTime, cn } from "@/lib/utils";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

const CATEGORY_ICON: Record<NotificationCategory, typeof Bell> = {
  system: Cog,
  branch: Store,
  finance: CircleDollarSign,
};

const FILTERS: (NotificationCategory | "all")[] = ["all", "system", "branch", "finance"];

export default function NotificationsPage() {
  const [items, setItems] = React.useState<AppNotification[]>(NOTIFICATIONS);
  const [filter, setFilter] = React.useState<NotificationCategory | "all">("all");

  const filtered = items.filter((n) => filter === "all" || n.category === filter);
  const unreadCount = items.filter((n) => !n.read).length;

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function toggleRead(id: string) {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  }

  return (
    <div>
      <PageHeader
        title="Notifications"
        description={`${unreadCount} unread`}
        actions={
          <Button variant="outline" className="rounded-xl" onClick={markAllRead} disabled={unreadCount === 0}>
            Mark all as read
          </Button>
        }
      />

      <div className="mb-5 flex flex-wrap gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-xl border px-3 py-1.5 text-[13px] font-medium capitalize transition-colors",
              filter === f
                ? "border-primary/20 bg-accent text-accent-foreground"
                : "border-border bg-card text-muted-foreground hover:bg-muted"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Bell} title="You're all caught up" description="No notifications in this category." />
      ) : (
        <ul className="space-y-2">
          {filtered.map((n) => {
            const Icon = CATEGORY_ICON[n.category];
            return (
              <li key={n.id}>
                <button
                  onClick={() => toggleRead(n.id)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-2xl border border-border bg-card p-4 text-left transition-colors hover:bg-muted/40",
                    !n.read && "border-l-4 border-l-primary"
                  )}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className={cn("text-[13.5px]", n.read ? "font-medium text-foreground" : "font-semibold text-foreground")}>
                        {n.title}
                      </p>
                      <span className="shrink-0 text-[11px] text-muted-foreground">{formatDateTime(n.timestamp)}</span>
                    </div>
                    <p className="mt-0.5 text-[12.5px] text-muted-foreground">{n.message}</p>
                  </div>
                  {!n.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
