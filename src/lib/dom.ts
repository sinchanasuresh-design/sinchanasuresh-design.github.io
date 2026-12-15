/* Small helpers shared by the islands. */
export function $<T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T {
  const el = root.querySelector<T>(sel);
  if (!el) throw new Error(`missing element: ${sel}`);
  return el;
}
export const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T[] =>
  Array.from(root.querySelectorAll<T>(sel));
export const maybe = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T | null => root.querySelector<T>(sel);
export const reduceMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

export type Cleanup = (() => void) | void;

/** Runs an island each time its page is shown (works with Astro's smooth page changes).
    setup(root) may return a function that cleans up timers when the visitor leaves. */
export function onPage<T extends HTMLElement = HTMLElement>(selector: string, setup: (root: T) => Cleanup): void {
  let cleanup: (() => void) | null = null;
  let current: T | null = null;
  const run = () => {
    const root = document.querySelector<T>(selector);
    if (!root || root === current) return;
    cleanup?.();
    current = root;
    cleanup = setup(root) || null;
  };
  document.addEventListener('astro:page-load', run);
  document.addEventListener('astro:before-swap', () => {
    cleanup?.();
    cleanup = null;
    current = null;
  });
  if (document.readyState !== 'loading') run();
  else document.addEventListener('DOMContentLoaded', run);
}

/** a row of toggle buttons where one is pressed at a time */
export function segBind(sel: string, cb: (label: string) => void, root: ParentNode = document): void {
  const btns = $$<HTMLButtonElement>(`${sel} button`, root);
  btns.forEach(b =>
    b.addEventListener('click', () => {
      btns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      cb((b.textContent ?? '').trim());
    })
  );
}

export const esc = (t: unknown): string =>
  String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] as string);
