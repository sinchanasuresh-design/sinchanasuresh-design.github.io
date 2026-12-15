/* The File Share upload form: which steps show for each product, and how they are numbered. */
export type Field = 'group' | 'scan' | 'other' | 'auto' | 'action' | 'file';
export type ScanType = 'portfolio' | 'ongoing' | 'both';

export interface Product {
  id: string;
  name: string;
  fields: Field[];
  auto?: string;
  note: string;
}

export const PRODUCTS: readonly Product[] = [
  {
    id: 'ms',
    name: 'Merchant screening',
    fields: ['group', 'action', 'file'],
    note: 'Group, then action, then file. The order users already knew.'
  },
  {
    id: 'rm',
    name: 'Reputation monitoring',
    fields: ['scan', 'file'],
    note: 'Action only appears if ongoing monitoring is part of the scan.'
  },
  {
    id: 'cd',
    name: 'Change detection',
    fields: ['auto', 'file'],
    auto: 'Change detection list',
    note: 'The product decides the file type. One less thing to get wrong.'
  },
  {
    id: 'bd',
    name: 'Brand detection',
    fields: ['auto', 'file'],
    auto: 'Brand detection list',
    note: 'The product decides the file type. One less thing to get wrong.'
  },
  {
    id: 'mcc',
    name: 'MCC verification',
    fields: ['auto', 'file'],
    auto: 'MCC verification list',
    note: 'The product decides the file type. One less thing to get wrong.'
  },
  { id: 'ot', name: 'Other', fields: ['other', 'file'], note: 'Free-text type, and notes become mandatory so analysts know what to do.' }
];

const ORDER: readonly Field[] = ['group', 'scan', 'other', 'auto', 'action', 'file'];

/** Reputation monitoring needs the Add/Remove/Replace step only when ongoing monitoring is part of the scan. */
export const scanNeedsAction = (scan: ScanType | undefined): boolean => scan === 'ongoing' || scan === 'both';

export interface FormShape {
  visible: Set<Field>;
  /** step number for each visible field, 1-based, in the fixed order */
  numbers: Partial<Record<Field, number>>;
  /** how many inputs the person fills in: "other" counts twice (type + mandatory notes), auto-filled type counts zero, plus notes */
  fieldCount: number;
}

export function formFor(product: Product, scan?: ScanType): FormShape {
  const visible = new Set<Field>(product.fields);
  if (product.id === 'rm' && scanNeedsAction(scan)) visible.add('action');
  const numbers: Partial<Record<Field, number>> = {};
  let n = 0;
  for (const f of ORDER) if (visible.has(f)) numbers[f] = ++n;
  const weight: Partial<Record<Field, number>> = { other: 2, auto: 0 };
  const fieldCount = [...visible].reduce((a, f) => a + (weight[f] ?? 1), 0) + 1;
  return { visible, numbers, fieldCount };
}
