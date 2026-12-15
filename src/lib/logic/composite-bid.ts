/* Composite bids: a rule ("start here, repeat every N minutes, this many times") expanded into the real, binding sub-bids. */
export interface BidInput {
  start: string; // "HH:MM"
  windowMin: number;
  payloadMb: number;
  amount: number;
  stepMin: number;
  repeats: number;
  composite: boolean;
}
export interface SubBid {
  id: string;
  startMin: number;
  endMin: number;
}
export interface Expansion {
  rows: SubBid[];
  late: SubBid[];
  totalMb: number;
  totalAmount: number;
}

export const LIMITS = {
  windowMin: [5, 240],
  payloadMb: [10, 5000],
  amount: [10, 100000],
  stepMin: [1, 240],
  repeats: [1, 12]
} as const satisfies Record<string, readonly [number, number]>;

/** the auction window closes at 19:00 */
export const AUCTION_CLOSE_MIN = 19 * 60;

/** keeps a typed value inside its limits; anything unreadable becomes the minimum */
export function clamp(raw: string | number, [lo, hi]: readonly [number, number]): number {
  const n = typeof raw === 'number' ? Math.trunc(raw) : parseInt(String(raw).replace(/\D/g, ''), 10);
  if (Number.isNaN(n)) return lo;
  return Math.min(hi, Math.max(lo, n));
}

export const toMinutes = (t: string): number => {
  const [h, m] = (t || '14:00').split(':').map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};
export const fmtMinutes = (m: number): string => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export function expandBid(b: BidInput, baseId = 'B121'): Expansion {
  const start = toMinutes(b.start);
  const reps = b.composite ? b.repeats : 1;
  const rows: SubBid[] = [];
  for (let i = 0; i < reps; i++) {
    const s = start + i * (b.composite ? b.stepMin : 0);
    rows.push({ id: b.composite ? `${baseId}-${i + 1}` : baseId, startMin: s, endMin: s + b.windowMin });
  }
  return {
    rows,
    late: rows.filter(r => r.endMin > AUCTION_CLOSE_MIN),
    totalMb: b.payloadMb * rows.length,
    totalAmount: b.amount * rows.length
  };
}
