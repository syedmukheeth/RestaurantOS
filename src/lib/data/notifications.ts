import type { AppNotification, NotificationCategory } from "@/lib/types";
import { createRng, last, pick, randInt } from "@/lib/data/seed";

const TEMPLATES: { category: NotificationCategory; title: string; message: string }[] = [
  { category: "finance", title: "Pending bill approval", message: "3 bills at Gachibowli are awaiting owner approval." },
  { category: "branch", title: "Branch offline briefly", message: "Kukatpally lost connectivity for 4 minutes, now restored." },
  { category: "finance", title: "Large cash withdrawal", message: "₹6,000 withdrawn from Shapur cash register." },
  { category: "system", title: "Monthly report ready", message: "June performance report has been generated." },
  { category: "branch", title: "New employee added", message: "Suresh Naidu added a new waiter at Gachibowli." },
  { category: "finance", title: "Expense spike detected", message: "Vegetable spend at Secunderabad is 32% above average." },
  { category: "system", title: "Backup completed", message: "Nightly data backup completed successfully." },
  { category: "branch", title: "Attendance below threshold", message: "Kukatpally attendance dropped below 85% this week." },
];

function generate(): AppNotification[] {
  const rng = createRng(654);
  const days = last(6);
  const items: AppNotification[] = [];
  let id = 1;
  for (const day of days) {
    const count = randInt(rng, 1, 3);
    for (let i = 0; i < count; i++) {
      const t = pick(rng, TEMPLATES);
      const hh = String(randInt(rng, 8, 21)).padStart(2, "0");
      items.push({
        id: `NOTIF-${String(id).padStart(3, "0")}`,
        timestamp: `${day.toISOString().slice(0, 10)}T${hh}:00:00`,
        title: t.title,
        message: t.message,
        category: t.category,
        read: rng() > 0.4,
      });
      id++;
    }
  }
  return items.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}

export const NOTIFICATIONS: AppNotification[] = generate();
