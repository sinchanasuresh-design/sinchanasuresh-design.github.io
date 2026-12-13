/* SVASTHA — Standard vs Elderly-first: the same screen re-laid for an older reader. */
import { onPage, $, $$, segBind } from '../lib/dom';
onPage('#modeSeg', () => {
  segBind('#modeSeg', v => {
    const elder = v === 'Elderly-first';
    $('#phone').classList.toggle('elder', elder);
    $$('#modeList dd').forEach(dd => (dd.textContent = (elder ? dd.dataset.e : dd.dataset.s) ?? ''));
  });
});
