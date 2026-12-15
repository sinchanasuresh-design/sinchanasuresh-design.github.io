import { describe, expect, it } from 'vitest';
import { PRODUCTS, formFor, scanNeedsAction } from '../../src/lib/logic/form-rules';

const byId = (id: string) => PRODUCTS.find(p => p.id === id)!;

describe('File Share form rules', () => {
  it('merchant screening: group → action → file, numbered 1-2-3', () => {
    const f = formFor(byId('ms'));
    expect([...f.visible]).toEqual(['group', 'action', 'file']);
    expect(f.numbers).toEqual({ group: 1, action: 2, file: 3 });
    expect(f.fieldCount).toBe(4);
  });
  it('reputation monitoring shows the action step only for ongoing monitoring', () => {
    expect(formFor(byId('rm'), 'portfolio').visible.has('action')).toBe(false);
    expect(formFor(byId('rm'), 'ongoing').visible.has('action')).toBe(true);
    expect(formFor(byId('rm'), 'both').numbers).toEqual({ scan: 1, action: 2, file: 3 });
    expect(scanNeedsAction(undefined)).toBe(false);
  });
  it('auto-typed products ask for one less field', () => {
    for (const id of ['cd', 'bd', 'mcc']) expect(formFor(byId(id)).fieldCount).toBe(2);
  });
  it('"Other" asks for a type and mandatory notes', () => {
    expect(formFor(byId('ot')).fieldCount).toBe(4);
  });
  it('every product has a note and ends with the file step', () => {
    for (const p of PRODUCTS) {
      expect(p.note.length).toBeGreaterThan(10);
      expect(p.fields.at(-1)).toBe('file');
    }
  });
});
