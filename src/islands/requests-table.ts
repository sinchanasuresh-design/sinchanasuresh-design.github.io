/* FILE SHARE — the Requests/Reports table with the Client/Analyst switch and paging. */
import { onPage, $, $$, segBind } from '../lib/dom';
import { pageInfo, parsePageInput } from '../lib/logic/pagination';

type Row = [file: string, product: string, org: string, when: string, status: 'Processing' | 'Received' | 'Delivered' | 'Draft'];
const ROWS: Record<'Requests' | 'Reports', Row[]> = {
  Requests: [
    ['west-region-portfolio.csv', 'Merchant screening', 'Harbor Trust Bank', '23 Nov, 09:42', 'Processing'],
    ['marketplace-q4-adds.xlsx', 'Merchant screening', 'Northbay Payments', '23 Nov, 09:15', 'Received'],
    ['ongoing-watch-nov.csv', 'Reputation monitoring', 'Harbor Trust Bank', '22 Nov, 17:03', 'Received'],
    ['mcc-check-batch-12.csv', 'MCC verification', 'Coastline Pay', '22 Nov, 14:20', 'Processing'],
    ['chargeback-export.csv', 'Other', 'Northbay Payments', '22 Nov, 11:08', 'Received']
  ],
  Reports: [
    ['harbor-west-results.pdf', 'Merchant screening', 'Harbor Trust Bank', '23 Nov, 08:30', 'Delivered'],
    ['brand-scan-nov.pdf', 'Brand detection', 'Coastline Pay', '22 Nov, 18:44', 'Delivered'],
    ['changes-week-47.xlsx', 'Change detection', 'Northbay Payments', '22 Nov, 16:10', 'Delivered'],
    ['mcc-batch-11-results.pdf', 'MCC verification', 'Coastline Pay', '21 Nov, 12:02', 'Draft'],
    ['reputation-oct-summary.pdf', 'Reputation monitoring', 'Harbor Trust Bank', '21 Nov, 09:55', 'Delivered']
  ]
};
const TOTAL = { Requests: 19283, Reports: 8412 } as const;
const PILL: Record<Row[4], string> = { Processing: 'wait', Received: 'ok', Delivered: 'ok', Draft: 'wait' };
const n = (x: number) => x.toLocaleString('en-IN');

onPage('#fsTable', () => {
  let table: keyof typeof ROWS = 'Requests',
    role = 'Client',
    page = 1,
    per = 15;
  const input = $<HTMLInputElement>('#pgInput');
  function render(): void {
    const analyst = role === 'Analyst';
    $$('#fsTable .col-org').forEach(e => (e.style.display = analyst ? '' : 'none'));
    $('#fsTable tbody').innerHTML = ROWS[table]
      .map(
        r =>
          `<tr class="subrow"><td class="fname">${r[0]}</td><td>${r[1]}</td>${analyst ? `<td>${r[2]}</td>` : ''}<td class="tnum">${r[3]}</td><td><span class="pill ${PILL[r[4]]}">${r[4]}</span></td><td><span class="act"><button type="button">Download</button>${analyst ? '<button type="button">Notify client</button>' : ''}</span></td></tr>`
      )
      .join('');
    const info = pageInfo(TOTAL[table], per, page);
    page = info.page;
    input.value = String(page);
    $('#pgTotal').textContent = `of ${n(info.pages)}`;
    $('#countLabel').textContent = `Showing ${n(info.from)}–${n(info.to)} of ${n(TOTAL[table])} ${table.toLowerCase()}`;
    $<HTMLButtonElement>('#pgPrev').disabled = page <= 1;
    $<HTMLButtonElement>('#pgNext').disabled = page >= info.pages;
  }
  segBind('#rtSeg', v => {
    table = v as keyof typeof ROWS;
    page = 1;
    render();
  });
  segBind('#roleSeg', v => {
    role = v;
    render();
  });
  $('#pgPrev').addEventListener('click', () => {
    page--;
    render();
  });
  $('#pgNext').addEventListener('click', () => {
    page++;
    render();
  });
  input.addEventListener('change', () => {
    page = parsePageInput(input.value);
    render();
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') input.blur();
  });
  $<HTMLSelectElement>('#pgRows').addEventListener('change', e => {
    per = +(e.target as HTMLSelectElement).value;
    page = 1;
    render();
  });
  render();
});
