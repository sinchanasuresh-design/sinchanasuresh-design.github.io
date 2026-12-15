/* AUCTION — the three-tab timeline (as presented / shipped / needed) with 8/4/2/1h zoom.
   Bars show their details on hover, keyboard focus or a tap. */
import { onPage, $, $$, maybe } from '../lib/dom';
import { fmtHour, tickStep, zoomWindow } from '../lib/logic/timeline';

type Bid = [start: number, end: number, kbps: number, type: 'l' | 'c', bidder: string, amount: number];
const BIDS: Bid[] = [
  [11.2, 13.4, 340, 'l', 'Bidder Kestrel', 420],
  [12.1, 15.0, 250, 'c', 'Bidder Orion', 610],
  [13.6, 15.1, 300, 'l', 'Bidder Vega', 380],
  [14.2, 16.6, 160, 'c', 'Bidder Lyra', 540],
  [14.8, 16.0, 90, 'l', 'Bidder Kestrel', 260],
  [15.4, 16.4, 210, 'l', 'Bidder Atlas', 300],
  [16.6, 18.6, 280, 'l', 'Bidder Vega', 470],
  [17.2, 18.4, 120, 'c', 'Bidder Orion', 350],
  [11.8, 12.9, 60, 'l', 'Bidder Atlas', 150]
];

function draw(
  el: HTMLElement,
  xel: HTMLElement,
  lo: number,
  hi: number,
  opts: { finished?: boolean; yTicks?: boolean; badTip?: boolean }
): void {
  el.innerHTML = '';
  xel.innerHTML = '';
  const span = hi - lo,
    step = tickStep(span),
    box = el.parentElement as HTMLElement;
  for (let t = Math.ceil(lo / step) * step; t <= hi + 1e-6; t += step) {
    const x = ((t - lo) / span) * 100;
    const g = document.createElement('div');
    g.className = 'grid-v';
    g.style.left = `${x}%`;
    el.appendChild(g);
    const lab = document.createElement('span');
    lab.style.left = `${x}%`;
    lab.textContent = fmtHour(t);
    if (span >= 8 || Math.round((t - lo) / step) % (span >= 4 ? 2 : 1) === 0 || span <= 2) xel.appendChild(lab);
  }
  if (opts.yTicks)
    [0, 100, 200, 300, 400].forEach(v => {
      const g = document.createElement('div');
      g.className = 'grid-h';
      g.style.bottom = `${(v / 400) * 100}%`;
      el.appendChild(g);
    });
  let pinned: HTMLElement | null = null;
  BIDS.forEach(b => {
    const d = document.createElement('div');
    d.className = `bid ${b[3]}`;
    d.style.left = `${((b[0] - lo) / span) * 100}%`;
    d.style.width = `${((b[1] - b[0]) / span) * 100}%`;
    d.style.bottom = `calc(${(b[2] / 400) * 100}% - 8px)`;
    if (opts.finished) {
      d.tabIndex = 0;
      d.setAttribute('role', 'button');
      d.setAttribute(
        'aria-label',
        `${b[4]}, ${b[3] === 'l' ? 'linear' : 'composite'}, ${fmtHour(b[0])} to ${fmtHour(b[1])}, ${b[2]} KBps, $${b[5]}`
      );
      const show = () => {
        let tip = maybe('.tip', box);
        if (!tip) {
          tip = document.createElement('div');
          tip.className = 'tip';
          box.appendChild(tip);
        }
        tip.innerHTML = `<b>${b[4]}</b> · ${b[3] === 'l' ? 'Linear' : 'Composite'}<br>${fmtHour(b[0])}–${fmtHour(b[1])} · ${b[2]} KBps · $${b[5]}`;
        const r = d.getBoundingClientRect(),
          pr = box.getBoundingClientRect();
        tip.style.opacity = '1';
        tip.style.left = `${Math.max(0, Math.min(pr.width - tip.offsetWidth, r.left - pr.left + r.width / 2 - tip.offsetWidth / 2))}px`;
        tip.style.top = `${r.top - pr.top - tip.offsetHeight - 10}px`;
      };
      const hide = () => {
        const tip = maybe('.tip', box);
        if (tip) tip.style.opacity = '0';
      };
      d.addEventListener('mouseenter', show);
      d.addEventListener('focus', show);
      d.addEventListener('mouseleave', () => {
        if (pinned !== d) hide();
      });
      d.addEventListener('blur', () => {
        pinned = null;
        hide();
      });
      d.addEventListener('click', () => {
        if (pinned === d) {
          pinned = null;
          hide();
        } else {
          pinned = d;
          show();
        }
      }); // tap on phones
      d.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          pinned = null;
          hide();
        }
      });
    }
    el.appendChild(d);
  });
  if (opts.badTip) {
    // the original's tooltip, sitting on top of the bar it describes
    const b = BIDS[2]!;
    const tip = document.createElement('div');
    tip.className = 'tip ov';
    tip.innerHTML = `${b[4]}<br>$${b[5]} · ${fmtHour(b[0])}`;
    tip.style.left = `calc(44px + ${((b[0] - lo) / span) * 100}% + 6px)`;
    tip.style.top = `calc(${(1 - b[2] / 400) * 240}px - 14px)`;
    box.appendChild(tip);
  }
}

onPage('#tlA', () => {
  let zoom = 8;
  const drawFinished = () => {
    const [lo, hi] = zoomWindow(zoom);
    draw($('#tlB'), $('#tlBx'), lo, hi, { finished: true, yTicks: true });
    $('#tlBy').innerHTML = [100, 200, 300, 400].map(v => `<span style="top:${(1 - v / 400) * 100}%">${v}</span>`).join('');
  };
  draw($('#tlA'), $('#tlAx'), 11, 19, { badTip: true });
  drawFinished();
  $$<HTMLButtonElement>('#zoom button').forEach(b =>
    b.addEventListener('click', () => {
      $$('#zoom button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      zoom = Number(b.dataset.z);
      drawFinished();
    })
  );
  const tabs = $$<HTMLButtonElement>('.tl-tabs button');
  const select = (t: HTMLButtonElement) => {
    tabs.forEach(x => {
      x.setAttribute('aria-selected', String(x === t));
      x.tabIndex = x === t ? 0 : -1;
    });
    $$('.tl-pane').forEach(p => p.classList.toggle('on', p.dataset.pane === t.dataset.tl));
    if (t.dataset.tl === 'finished') drawFinished();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      // arrow keys move between tabs
      const k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (k) {
        const next = tabs[(i + k + tabs.length) % tabs.length]!;
        select(next);
        next.focus();
      }
    });
  });
});
