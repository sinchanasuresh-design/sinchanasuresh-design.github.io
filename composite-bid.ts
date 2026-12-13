/* AUCTION — the bid builder: a composite bid expands into its real, binding sub-bids before anyone commits. */
import { onPage, $, $$, segBind } from '../lib/dom';
import { LIMITS, clamp, expandBid, fmtMinutes } from '../lib/logic/composite-bid';

const IDS = { windowMin: 'cb-len', payloadMb: 'cb-pay', amount: 'cb-amt', stepMin: 'cb-step', repeats: 'cb-rep' } as const;
type Key = keyof typeof IDS;
const n = (x: number) => x.toLocaleString('en-IN');

onPage('#cbRows', () => {
  let composite = true;
  const input = (id: string) => $<HTMLInputElement>(`#${id}`);
  const read = (k: Key) => clamp(input(IDS[k]).value, LIMITS[k]);
  function render(): void {
    (Object.keys(IDS) as Key[]).forEach(k => (input(IDS[k]).value = String(read(k))));
    const { rows, late, totalMb, totalAmount } = expandBid({
      start: input('cb-start').value,
      windowMin: read('windowMin'),
      payloadMb: read('payloadMb'),
      amount: read('amount'),
      stepMin: read('stepMin'),
      repeats: read('repeats'),
      composite
    });
    const pay = read('payloadMb'),
      amt = read('amount');
    $('#cbRows').innerHTML = rows
      .map(
        (r, i) =>
          `<tr class="subrow" style="animation-delay:${i * 40}ms"><td class="fname">${r.id}</td><td class="tnum">${fmtMinutes(r.startMin)}–${fmtMinutes(r.endMin)}</td><td class="tnum">${pay} MB</td><td class="tnum">$${n(amt)}</td></tr>`
      )
      .join('');
    $('#cbWarn').innerHTML = late.length
      ? `<div class="warn"><span aria-hidden="true">!</span><span>${late.map(r => r.id).join(', ')} ${late.length > 1 ? 'end' : 'ends'} after the auction window closes at 19:00. Reduce the repeats or step length.</span></div>`
      : '';
    const add = $<HTMLButtonElement>('#cbAdd');
    add.disabled = late.length > 0;
    add.style.opacity = late.length ? '.4' : '1';
    $('#cbTotal').textContent = `${rows.length} binding ${rows.length > 1 ? 'bids' : 'bid'} · ${n(totalMb)} MB · $${n(totalAmount)}`;
    const badge = $('#cbBadge');
    badge.textContent = composite ? 'COMPOSITE' : 'LINEAR';
    badge.className = `pill ${composite ? 'comp' : 'lin'}`;
    $('#compFields').classList.toggle('off', !composite);
  }
  $$<HTMLButtonElement>('button[data-s]').forEach(b =>
    b.addEventListener('click', () => {
      const id = b.dataset.s!,
        key = (Object.keys(IDS) as Key[]).find(k => IDS[k] === id)!;
      input(id).value = String(read(key) + Number(b.dataset.d));
      render();
    })
  );
  ['cb-start', ...Object.values(IDS)].forEach(id => input(id).addEventListener('change', render));
  segBind('#bidType', v => {
    composite = v === 'Composite';
    render();
  });
  $('#cbAdd').addEventListener('click', () => {
    const b = $('#cbAdd');
    b.textContent = 'Added ✓';
    window.setTimeout(() => (b.textContent = 'Add bid'), 1400);
  });
  render();
});
