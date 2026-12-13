import { describe, expect, it } from 'vitest';
import { LIMITS, clamp, expandBid, fmtMinutes, toMinutes } from '../../src/lib/logic/composite-bid';

const base = { start: '14:00', windowMin: 30, payloadMb: 100, amount: 150, stepMin: 31, repeats: 2, composite: true };

describe('composite bid expansion', () => {
  it('"step 31 minutes, repeat 2" becomes B121-1 and B121-2 with their real windows', () => {
    const e = expandBid(base);
    expect(e.rows.map(r => [r.id, fmtMinutes(r.startMin), fmtMinutes(r.endMin)])).toEqual([
      ['B121-1', '14:00', '14:30'],
      ['B121-2', '14:31', '15:01']
    ]);
    expect(e.totalMb).toBe(200);
    expect(e.totalAmount).toBe(300);
    expect(e.late).toEqual([]);
  });
  it('flags sub-bids that end after the 19:00 close', () => {
    const e = expandBid({ ...base, repeats: 12 });
    expect(e.rows).toHaveLength(12);
    expect(e.late.map(r => r.id)).toEqual(['B121-10', 'B121-11', 'B121-12']);
  });
  it('a linear bid is always a single bid', () => {
    const e = expandBid({ ...base, composite: false, repeats: 9 });
    expect(e.rows).toEqual([{ id: 'B121', startMin: 840, endMin: 870 }]);
  });
  it('keeps typed values inside their limits', () => {
    expect(clamp('999', LIMITS.repeats)).toBe(12);
    expect(clamp('0', LIMITS.repeats)).toBe(1);
    expect(clamp('abc', LIMITS.windowMin)).toBe(5);
    expect(clamp('1,200', LIMITS.payloadMb)).toBe(1200);
  });
  it('reads and writes clock times', () => {
    expect(toMinutes('02:05')).toBe(125);
    expect(fmtMinutes(25 * 60 + 5)).toBe('01:05');
  });
});
