/* AUCTION — the live countdowns, and the status slot that turns into "Closed" at zero. Ticks only while the page is open. */
import { onPage, $, $$ } from '../lib/dom';

const fmt = (s: number) => [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map(n => String(n).padStart(2, '0')).join(':');

onPage('#slot', slot => {
  const clocks = $$('[data-clock]').map(el => ({ el, left: Number(el.dataset.clock) }));
  let slotLeft = 12;
  const renderSlot = () => {
    slot.innerHTML =
      slotLeft <= 0
        ? '<span style="display:flex;flex-direction:column;gap:6px"><span class="closed subrow">Closed</span><span class="caption">Closed on 23 Nov 2026, 19:00</span></span>'
        : `<span class="clock">${fmt(slotLeft)}</span>`;
  };
  renderSlot();
  const timer = window.setInterval(() => {
    clocks.forEach(c => {
      if (c.el.closest('#slot')) return;
      c.left = Math.max(0, c.left - 1);
      c.el.textContent = fmt(c.left);
    });
    if (slotLeft > 0) {
      slotLeft--;
      renderSlot();
    }
  }, 1000);
  $('#slotReset').addEventListener('click', () => {
    slotLeft = 12;
    renderSlot();
  });
  return () => window.clearInterval(timer);
});
