const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const parse = (iso: string) => { const [y, m] = iso.split('-').map(Number); return { y, m: m - 1 }; };
const plural = (n: number, unit: string) => (n ? `${n} ${unit}${n > 1 ? 's' : ''}` : '');

/** "Mar 2026 - Present · 8 months" from ISO months; an open period runs until `now`. */
export function period(start: string, end?: string, now = new Date()): string {
  const from = parse(start);
  const to = end ? parse(end) : { y: now.getFullYear(), m: now.getMonth() };
  const total = Math.max(0, (to.y - from.y) * 12 + to.m - from.m);
  const length = [plural(Math.floor(total / 12), 'year'), plural(total % 12, 'month')].filter(Boolean).join(' ') || 'less than a month';
  const label = (d: { y: number; m: number }) => `${MONTHS[d.m]} ${d.y}`;
  return `${label(from)} - ${end ? label(to) : 'Present'} · ${length}`;
}
