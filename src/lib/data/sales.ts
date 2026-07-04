import type { BranchFilter, BranchId, DayPoint, PaymentMix, TopItem } from "@/lib/types";
import { BRANCH_IDS, branchById } from "@/lib/data/branches";
import { PRODUCTS } from "@/lib/data/products";
import { createRng, dayLabel, isoDate, last, randFloat, randInt, round2 } from "@/lib/data/seed";

const BRANCH_SEED: Record<BranchId, number> = { b1: 11, b2: 27, b3: 43, b4: 59 };
const BRANCH_BASE_SALES: Record<BranchId, number> = { b1: 68000, b2: 52000, b3: 81000, b4: 39000 };

function branchSeries(branchId: BranchId, days = 365): DayPoint[] {
  const rng = createRng(BRANCH_SEED[branchId]);
  const base = BRANCH_BASE_SALES[branchId];
  return last(days).map((d, i) => {
    const dow = d.getDay();
    const weekendBoost = dow === 0 || dow === 6 ? 1.22 : 1;
    const drift = 1 + (i / days) * 0.08;
    const noise = randFloat(rng, 0.88, 1.12);
    const sales = round2(base * weekendBoost * drift * noise);
    const expenseRatio = randFloat(rng, 0.52, 0.64);
    const expenses = round2(sales * expenseRatio);
    const profit = round2(sales - expenses);
    return { date: isoDate(d), label: dayLabel(d), sales, expenses, profit };
  });
}

const SERIES: Record<BranchId, DayPoint[]> = BRANCH_IDS.reduce(
  (acc, id) => ({ ...acc, [id]: branchSeries(id) }),
  {} as Record<BranchId, DayPoint[]>
);

export function getSalesTrend(filter: BranchFilter, days = 14): DayPoint[] {
  const ids = filter === "all" ? BRANCH_IDS : [filter];
  const base = SERIES[ids[0]].slice(-days);
  return base.map((point, i) => {
    if (ids.length === 1) return point;
    let sales = 0, expenses = 0, profit = 0;
    for (const id of ids) {
      const p = SERIES[id].slice(-days)[i];
      sales += p.sales;
      expenses += p.expenses;
      profit += p.profit;
    }
    return { date: point.date, label: point.label, sales: round2(sales), expenses: round2(expenses), profit: round2(profit) };
  });
}

export function getTodayStats(filter: BranchFilter) {
  const ids = filter === "all" ? BRANCH_IDS : [filter];
  let sales = 0, expenses = 0, orders = 0;
  let ySales = 0, yExpenses = 0;
  for (const id of ids) {
    const series = SERIES[id];
    const today = series[series.length - 1];
    const yesterday = series[series.length - 2];
    sales += today.sales;
    expenses += today.expenses;
    ySales += yesterday.sales;
    yExpenses += yesterday.expenses;
    const rng = createRng(BRANCH_SEED[id] + 500);
    orders += randInt(rng, 90, 210);
  }
  const profit = sales - expenses;
  const yProfit = ySales - yExpenses;
  const pct = (curr: number, prev: number) => (prev === 0 ? 0 : round2(((curr - prev) / prev) * 100));
  const rng = createRng(ids.length * 71 + 3);
  const cashInHand = round2(sales * randFloat(rng, 0.18, 0.26));
  const pendingBills = randInt(rng, ids.length * 2, ids.length * 9);
  return {
    sales: round2(sales),
    expenses: round2(expenses),
    profit: round2(profit),
    orders,
    cashInHand,
    pendingBills,
    deltaSales: pct(sales, ySales),
    deltaExpenses: pct(expenses, yExpenses),
    deltaProfit: pct(profit, yProfit),
  };
}

export function getBranchComparison() {
  return BRANCH_IDS.map((id) => {
    const series = SERIES[id];
    const today = series[series.length - 1];
    return {
      branchId: id,
      name: branchById(id).name,
      sales: today.sales,
      expenses: today.expenses,
      profit: today.profit,
    };
  });
}

export function getMonthlyTrend(filter: BranchFilter, months = 12): DayPoint[] {
  const daily = getSalesTrend(filter, 365);
  const buckets = new Map<string, { label: string; sales: number; expenses: number; profit: number }>();
  for (const point of daily) {
    const d = new Date(point.date + "T00:00:00");
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    const label = d.toLocaleDateString("en-IN", { month: "short" });
    const existing = buckets.get(key) ?? { label, sales: 0, expenses: 0, profit: 0 };
    existing.sales += point.sales;
    existing.expenses += point.expenses;
    existing.profit += point.profit;
    buckets.set(key, existing);
  }
  return Array.from(buckets.entries())
    .slice(-months)
    .map(([key, v]) => ({ date: key, label: v.label, sales: round2(v.sales), expenses: round2(v.expenses), profit: round2(v.profit) }));
}

const ITEM_NAMES = PRODUCTS.map((p) => p.name);

export function getTopItems(filter: BranchFilter): TopItem[] {
  const seedBase = filter === "all" ? 900 : BRANCH_SEED[filter] + 900;
  const rng = createRng(seedBase);
  const shuffled = [...ITEM_NAMES].sort(() => rng() - 0.5).slice(0, 6);
  return shuffled
    .map((name) => {
      const qty = randInt(rng, 18, 140);
      const product = PRODUCTS.find((p) => p.name === name)!;
      return { name, qty, revenue: round2(qty * product.price) };
    })
    .sort((a, b) => b.revenue - a.revenue);
}

export function getPaymentMix(filter: BranchFilter): PaymentMix[] {
  const seedBase = filter === "all" ? 1200 : BRANCH_SEED[filter] + 1200;
  const rng = createRng(seedBase);
  const raw = {
    cash: randFloat(rng, 22, 32),
    upi: randFloat(rng, 26, 36),
    phonepe: randFloat(rng, 16, 24),
    card: randFloat(rng, 10, 18),
  };
  const total = raw.cash + raw.upi + raw.phonepe + raw.card;
  return [
    { mode: "cash", label: "Cash", value: round2((raw.cash / total) * 100) },
    { mode: "upi", label: "UPI", value: round2((raw.upi / total) * 100) },
    { mode: "phonepe", label: "PhonePe", value: round2((raw.phonepe / total) * 100) },
    { mode: "card", label: "Card", value: round2((raw.card / total) * 100) },
  ];
}
