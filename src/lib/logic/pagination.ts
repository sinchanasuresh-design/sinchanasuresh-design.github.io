/* Paging for the File Share table: "Showing 16–30 of 20,000". */
export interface PageInfo {
  page: number;
  pages: number;
  from: number;
  to: number;
}

/** clamps the requested page into range and works out which rows it shows */
export function pageInfo(total: number, perPage: number, requested: number): PageInfo {
  const pages = Math.max(1, Math.ceil(total / perPage));
  const page = Math.min(Math.max(1, Number.isFinite(requested) ? Math.trunc(requested) : 1), pages);
  return { page, pages, from: total === 0 ? 0 : (page - 1) * perPage + 1, to: Math.min(page * perPage, total) };
}

/** reads what someone typed into the page box ("4oo", " 12 ") as a page number */
export const parsePageInput = (raw: string): number => {
  const n = parseInt(raw.replace(/\D/g, ''), 10);
  return Number.isNaN(n) ? 1 : n;
};
