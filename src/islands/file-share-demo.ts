/* HOME — the "File Share · Upload" demo: choosing a product reshapes the form. */
import { onPage, $, $$, reduceMotion } from '../lib/dom';
import { PRODUCTS, formFor, type ScanType } from '../lib/logic/form-rules';

onPage('#demo', demo => {
  const chipWrap = $('#productChips');
  let cur = 0,
    touched = false;
  const scan = (): ScanType | undefined =>
    document.querySelector<HTMLInputElement>('input[name="scan"]:checked')?.value as ScanType | undefined;

  chipWrap.innerHTML = '';
  PRODUCTS.forEach((p, i) => {
    const b = document.createElement('button');
    b.className = 'chip';
    b.type = 'button';
    b.textContent = p.name;
    b.setAttribute('aria-pressed', String(i === 0));
    b.addEventListener('click', () => {
      touched = true;
      setProduct(i);
    });
    chipWrap.appendChild(b);
  });

  function setProduct(i: number): void {
    cur = i;
    const p = PRODUCTS[i]!;
    const shape = formFor(p, scan());
    $$('.chip', chipWrap).forEach((c, j) => c.setAttribute('aria-pressed', String(j === i)));
    $$<HTMLElement>('#demo .step').forEach(s => s.classList.toggle('off', !shape.visible.has(s.dataset.f as never)));
    if (p.auto) $('#autoType').textContent = p.auto;
    $('#actNum').textContent = String(shape.numbers.action ?? 2);
    $('#fileNum').textContent = String(shape.numbers.file ?? 3);
    $$('#demo .step[data-f="group"] .step-num, #demo .step[data-f="scan"] .step-num, #demo .step[data-f="other"] .step-num').forEach(
      e => (e.textContent = '1')
    );
    $('#actHint').textContent = p.id === 'rm' ? 'shown for ongoing monitoring' : '';
    $('#fieldCount').textContent = `${shape.fieldCount} fields`;
    $('#demoNote').textContent = p.note;
  }

  $$<HTMLInputElement>('input[name="scan"]').forEach(r =>
    r.addEventListener('change', () => {
      touched = true;
      setProduct(cur);
    })
  );
  $$<HTMLButtonElement>('#actSeg button').forEach(b =>
    b.addEventListener('click', () => {
      touched = true;
      $$('#actSeg button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    })
  );
  demo.addEventListener('pointerdown', () => (touched = true));
  demo.addEventListener('focusin', () => (touched = true));
  setProduct(0);

  /* auto-cycle until someone touches it, and only while the demo is on screen */
  if (reduceMotion()) return;
  let tick = 0,
    timer: number | undefined;
  const stop = () => {
    window.clearInterval(timer);
    timer = undefined;
  };
  const step = () => {
    if (touched || document.hidden) {
      stop();
      return;
    }
    tick++;
    if (cur === 1 && tick % 2 === 1 && !['ongoing', 'both'].includes(scan() ?? '')) {
      $<HTMLInputElement>('#scan-o').checked = true;
      setProduct(1);
      return;
    }
    if (cur === 1) $<HTMLInputElement>('#scan-p').checked = true;
    setProduct((cur + 1) % PRODUCTS.length);
  };
  const start = () => {
    if (!timer && !touched) timer = window.setInterval(step, 2600);
  };
  const io = new IntersectionObserver(es => es.forEach(e => (e.isIntersecting ? start() : stop())));
  io.observe(demo);
  const vis = () => {
    if (document.hidden) stop();
  };
  document.addEventListener('visibilitychange', vis);
  return () => {
    stop();
    io.disconnect();
    document.removeEventListener('visibilitychange', vis);
  };
});
