import { describe, expect, it } from 'vitest';
import { pageInfo, parsePageInput } from '../../src/lib/logic/pagination';

describe('File Share pagination', () => {
  it('first page of 19,283 requests at 15 a page', () => {
    expect(pageInfo(19283, 15, 1)).toEqual({ page: 1, pages: 1286, from: 1, to: 15 });
  });
  it('jumping to page 400 shows rows 5,986–6,000', () => {
    expect(pageInfo(19283, 15, 400)).toEqual({ page: 400, pages: 1286, from: 5986, to: 6000 });
  });
  it('the last page is short', () => {
    expect(pageInfo(19283, 15, 1286)).toMatchObject({ from: 19276, to: 19283 });
  });
  it('out-of-range pages are pulled back in', () => {
    expect(pageInfo(19283, 15, 0).page).toBe(1);
    expect(pageInfo(19283, 15, 99999).page).toBe(1286);
    expect(pageInfo(19283, 15, Number.NaN).page).toBe(1);
  });
  it('more rows per page means fewer pages', () => {
    expect(pageInfo(8412, 50, 1).pages).toBe(169);
  });
  it('reads messy typing in the page box', () => {
    expect(parsePageInput(' 12 ')).toBe(12);
    expect(parsePageInput('4o0')).toBe(40);
    expect(parsePageInput('')).toBe(1);
  });
});
