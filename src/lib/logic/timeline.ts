/* The auction timeline: where the hour ticks go at each zoom level. */
export const fmtHour = (h: number): string => {
  const hh = Math.floor(h),
    mm = Math.round((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
};
export const tickStep = (spanHours: number): number => (spanHours >= 8 ? 1 : spanHours >= 4 ? 0.5 : spanHours >= 2 ? 0.25 : 1 / 6);

/** the visible window for a zoom level, kept inside the 11:00–19:00 auction day */
export function zoomWindow(zoomHours: number, center = 15, dayStart = 11, dayEnd = 19): [number, number] {
  let lo = center - zoomHours / 2,
    hi = center + zoomHours / 2;
  if (lo < dayStart) {
    hi += dayStart - lo;
    lo = dayStart;
  }
  if (hi > dayEnd) {
    lo -= hi - dayEnd;
    hi = dayEnd;
  }
  return [lo, hi];
}
