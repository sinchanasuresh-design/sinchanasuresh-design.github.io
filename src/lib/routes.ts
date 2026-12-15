/* Page ids (used in content files and data-go="...") → their web addresses.
   A case study with id "work-something" lives at /work/something/. */
export const urlFor = (id: string): string => {
  if (!id || id === 'home') return '/';
  if (id.startsWith('/')) return id;
  if (id.startsWith('work-')) return `/work/${id.slice(5)}/`;
  return `/${id}/`;
};

/** the reverse: which page id is this address? */
export const idFor = (path: string): string => {
  const p = path.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
  if (p === '/') return 'home';
  const m = p.match(/^\/work\/([^/]+)\/$/);
  if (m) return `work-${m[1]}`;
  return p.slice(1, -1);
};

/** old single-page links (#work-auction, #about …) → their new addresses */
export const legacyHashTarget = (hash: string): string | null => {
  const h = hash.replace(/^#/, '');
  if (h === 'about') return '/about/';
  if (h === 'work-auction') return '/work/bandwidth-auction/';
  if (/^work-[\w-]+$/.test(h)) return urlFor(h);
  return null;
};
