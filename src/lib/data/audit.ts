import type { AuditLog, BranchFilter } from "@/lib/types";
import { BRANCH_IDS, branchById } from "@/lib/data/branches";
import { createRng, last, pick, randInt } from "@/lib/data/seed";

const ACTORS = ["Manager Ravi", "Manager Anitha", "Manager Suresh", "Manager Fatima", "Cashier Kiran", "Owner"];
const DEVICES = ["Chrome / Windows", "Safari / iPhone", "Chrome / Android", "Edge / Windows"];

interface Template {
  action: string;
  field?: string;
  before?: () => string;
  after?: () => string;
}

function amt(rng: () => number, min: number, max: number) {
  return `₹${randInt(rng, min, max).toLocaleString("en-IN")}`;
}

function generateAudit(): AuditLog[] {
  const rng = createRng(888);
  const logs: AuditLog[] = [];
  let id = 1;
  const templates: Template[] = [
    { action: "Changed Chicken Expense", field: "amount", before: () => amt(rng, 8000, 12000), after: () => amt(rng, 1500, 3000) },
    { action: "Generated Bill", field: "invoice total", before: () => "-", after: () => amt(rng, 400, 2200) },
    { action: "Approved Withdrawal", field: "amount", before: () => "pending", after: () => amt(rng, 2000, 8000) },
    { action: "Edited Vegetable Expense", field: "quantity", before: () => `${randInt(rng, 20, 40)} kg`, after: () => `${randInt(rng, 8, 19)} kg` },
    { action: "Added Employee", field: "status", before: () => "-", after: () => "active" },
    { action: "Updated Menu Price", field: "price", before: () => `₹${randInt(rng, 180, 220)}`, after: () => `₹${randInt(rng, 221, 260)}` },
    { action: "Deleted Draft Bill", field: "invoice", before: () => "draft", after: () => "removed" },
    { action: "Cash Register Closed", field: "closing balance", before: () => "-", after: () => amt(rng, 8000, 24000) },
  ];
  for (const day of last(10)) {
    for (const branchId of BRANCH_IDS) {
      const count = randInt(rng, 1, 3);
      for (let i = 0; i < count; i++) {
        const t = pick(rng, templates);
        const branch = branchById(branchId);
        const hh = String(randInt(rng, 8, 22)).padStart(2, "0");
        const mm = String(randInt(rng, 0, 59)).padStart(2, "0");
        logs.push({
          id: `AUD-${String(id).padStart(4, "0")}`,
          timestamp: `${day.toISOString().slice(0, 10)}T${hh}:${mm}:00`,
          actor: pick(rng, ACTORS),
          action: t.action,
          field: t.field,
          before: t.before?.(),
          after: t.after?.(),
          branchId,
          ip: `192.168.${randInt(rng, 0, 255)}.${randInt(rng, 1, 254)}`,
          device: pick(rng, DEVICES),
          location: `${branch.name}, ${branch.city}`,
        });
        id++;
      }
    }
  }
  return logs.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}

export const AUDIT_LOGS: AuditLog[] = generateAudit();

export function getAuditLogs(filter: BranchFilter) {
  if (filter === "all") return AUDIT_LOGS;
  return AUDIT_LOGS.filter((a) => a.branchId === filter);
}

export function getRecentActivity(filter: BranchFilter, limit = 6) {
  return getAuditLogs(filter)
    .slice(0, limit)
    .map((a) => ({ id: a.id, time: a.timestamp, actor: a.actor, action: a.action, branchId: a.branchId }));
}
