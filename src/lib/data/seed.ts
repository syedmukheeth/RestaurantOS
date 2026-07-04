// Deterministic PRNG (mulberry32) so mock numbers stay stable across
// server/client renders — Math.random() would cause hydration mismatches.
export function createRng(seed: number) {
  let a = seed;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randInt(rng: () => number, min: number, max: number) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function randFloat(rng: () => number, min: number, max: number) {
  return rng() * (max - min) + min;
}

export function pick<T>(rng: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

export function round2(n: number) {
  return Math.round(n * 100) / 100;
}

export function last(n: number, offsetDays = 0) {
  const days: Date[] = [];
  const today = new Date("2026-07-04T00:00:00");
  today.setDate(today.getDate() - offsetDays);
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push(d);
  }
  return days;
}

export const TODAY = new Date("2026-07-04T00:00:00");

export function isoDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

export function dayLabel(d: Date) {
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}
