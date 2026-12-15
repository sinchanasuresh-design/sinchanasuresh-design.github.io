/* ==========================================================================
   SITE — things every page shares: colour theme, top bar, buttons that open
   another page (data-go), the "On this page" list, cursor, card tilt, reels,
   the faint "S" watermark, the résumé link and offline support.
   Each interactive demo is its own island in src/islands/.
   ========================================================================== */
import { navigate } from 'astro:transitions/client';
import { urlFor } from '../lib/routes';
import { $$, maybe, onPage, reduceMotion } from '../lib/dom';
import { config } from '../config';

const reduce = reduceMotion();
const root = document.documentElement;

/* ---------- theme (kept across page changes) ---------- */
const savedTheme = (): string | null => {
  try {
    return localStorage.getItem('ss-theme');
  } catch {
    return null;
  }
};
document.addEventListener('astro:before-swap', e => {
  const t = savedTheme();
  if (t) e.newDocument.documentElement.setAttribute('data-theme', t);
});
document.addEventListener('click', e => {
  if (!(e.target as HTMLElement).closest('#themeBtn')) return;
  const cur = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const next = cur === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try {
    localStorage.setItem('ss-theme', next);
  } catch {
    /* private mode */
  }
});

/* ---------- buttons that open another page ---------- */
document.addEventListener('click', e => {
  const g = (e.target as HTMLElement).closest<HTMLElement>('[data-go]');
  if (!g || g.tagName === 'A') return;
  e.preventDefault();
  void navigate(urlFor(g.dataset.go ?? 'home'));
});

/* ---------- links to a section on the same page (e.g. Contact): keep going until it is reached,
   even if pictures load and the page grows while scrolling ---------- */
document.addEventListener('click', e => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
  const id = a?.getAttribute('href')?.slice(1);
  const target = id ? document.getElementById(id) : null;
  if (!a || !target) return;
  e.preventDefault();
  history.replaceState(history.state, '', `#${id}`);
  let tries = 0,
    last = -1;
  const go = () => {
    const top = target.getBoundingClientRect().top + scrollY - 80;
    const goal = Math.min(top, document.documentElement.scrollHeight - innerHeight);
    if (Math.abs(scrollY - goal) < 4 || tries++ > 8) return;
    scrollTo({ top: goal, behavior: reduce || last >= 0 ? 'auto' : 'smooth' });
    last = goal;
    window.setTimeout(go, reduce ? 50 : 700);
  };
  go();
});

/* ---------- email links: also copy the address, for visitors with no email app set up ---------- */
document.addEventListener('click', e => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="mailto:"]');
  if (!a || !navigator.clipboard) return;
  const email = a.href.replace(/^mailto:/, '').split('?')[0] ?? '';
  navigator.clipboard.writeText(email).then(
    () => {
      let toast = maybe('#copyToast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'copyToast';
        toast.className = 'copy-toast';
        toast.setAttribute('role', 'status');
        document.body.appendChild(toast);
      }
      toast.textContent = `Email copied: ${email}`;
      toast.classList.add('on');
      window.setTimeout(() => toast?.classList.remove('on'), 2600);
    },
    () => {
      /* copying not allowed: the email app still opens */
    }
  );
});

/* ---------- top bar shadow ---------- */
addEventListener('scroll', () => maybe('#nav')?.classList.toggle('scrolled', scrollY > 8), { passive: true });

/* ---------- "On this page" list on case studies ---------- */
onPage('.view .toc', toc => {
  const view = toc.closest('.view') as HTMLElement;
  const secs = $$<HTMLElement>('.cs-sec', view);
  toc.innerHTML =
    '<span class="mono" style="color:var(--ink-3);margin-bottom:10px">On this page</span>' +
    secs.map((s, i) => `<button data-i="${i}">${s.dataset.toc ?? ''}</button>`).join('');
  const btns = $$<HTMLButtonElement>('button', toc);
  btns.forEach(b =>
    b.addEventListener('click', () => secs[Number(b.dataset.i)]?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }))
  );
  btns[0]?.classList.add('on');
  const io = new IntersectionObserver(
    ents =>
      ents.forEach(en => {
        if (en.isIntersecting) {
          const i = secs.indexOf(en.target as HTMLElement);
          btns.forEach((b, j) => b.classList.toggle('on', i === j));
        }
      }),
    { rootMargin: '-30% 0px -60% 0px' }
  );
  secs.forEach(s => io.observe(s));
  return () => io.disconnect();
});

/* ---------- cursor (set up once; it stays across pages) ---------- */
const fine = matchMedia('(pointer:fine)').matches && !reduce;
if (fine) {
  const c = maybe('#cursor');
  if (c) {
    let x = 0,
      y = 0,
      cx = 0,
      cy = 0,
      raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      c.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    addEventListener(
      'pointermove',
      e => {
        x = e.clientX;
        y = e.clientY;
        c.style.opacity = '1';
        c.classList.toggle('big', !!(e.target as HTMLElement).closest('a,button,[data-go],.bid,input,select,textarea,label'));
        if (!raf) raf = requestAnimationFrame(loop);
      },
      { passive: true }
    );
    document.addEventListener('pointerleave', () => (c.style.opacity = '0'));
  }
}

/* ---------- hero stickers + card tilt (home, mouse only) ---------- */
onPage('#heroBlock', hb => {
  if (!fine) return;
  hb.addEventListener('pointermove', e => {
    const r = hb.getBoundingClientRect(),
      dx = (e.clientX - r.left) / r.width - 0.5,
      dy = (e.clientY - r.top) / r.height - 0.5;
    $$('.st', hb).forEach(s => {
      const d = Number(s.dataset.depth);
      s.style.translate = `${dx * d}px ${dy * d}px`;
    });
  });
  $$('.pcard').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect(),
        dx = (e.clientX - r.left) / r.width - 0.5,
        dy = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(1200px) rotateX(${-dy * 3}deg) rotateY(${dx * 4}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => (card.style.transform = ''));
  });
});

/* ---------- reels (drag with a mouse, swipe on touch, arrow buttons) and the résumé link ---------- */
onPage('main', main => {
  const offs: (() => void)[] = [];
  $$('.reel-wrap', main).forEach(w => {
    const r = maybe('.reel', w);
    if (!r) return;
    $$<HTMLButtonElement>('.reel-btn', w).forEach(b =>
      b.addEventListener('click', () =>
        r.scrollBy({ left: Number(b.dataset.dir) * r.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' })
      )
    );
    let down = false,
      sx = 0,
      sl = 0;
    r.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      down = true;
      sx = e.clientX;
      sl = r.scrollLeft;
    });
    const mv = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 4) r.classList.add('drag');
      r.scrollLeft = sl - dx;
    };
    const up = () => {
      if (!down) return;
      down = false;
      r.classList.remove('drag');
    };
    addEventListener('pointermove', mv);
    addEventListener('pointerup', up);
    offs.push(() => {
      removeEventListener('pointermove', mv);
      removeEventListener('pointerup', up);
    });
    r.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') r.scrollBy({ left: 240 });
      if (e.key === 'ArrowLeft') r.scrollBy({ left: -240 });
    });
  });
  const rr = maybe('#resumeRow');
  if (rr && config.RESUME_URL) {
    const a = document.createElement('a');
    a.href = config.RESUME_URL;
    a.target = '_blank';
    a.rel = 'noopener';
    a.innerHTML = '<span>Résumé</span><span class="mono">Download PDF ↗</span>';
    rr.replaceWith(a);
  }
  return () => offs.forEach(f => f());
});

/* ---------- decorative watermark: fetched only after the page is idle ---------- */
/* drawn into a canvas so this faint decoration never counts as the page's main image */
const wm = maybe('.watermark');
if (wm && !wm.firstChild) {
  const go = () => {
    const im = new Image();
    im.decoding = 'async';
    im.src = wm.dataset.src ?? '';
    im.onload = () => {
      const c = document.createElement('canvas');
      c.width = im.naturalWidth;
      c.height = im.naturalHeight;
      c.getContext('2d')?.drawImage(im, 0, 0);
      wm.appendChild(c);
    };
  };
  const later = () => ('requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 3000 }) : setTimeout(go, 1200));
  if (document.readyState === 'complete') later();
  else addEventListener('load', later);
}

/* ---------- offline support on the live site ---------- */
if ('serviceWorker' in navigator && /(\.github\.io|^localhost|^127\.0\.0\.1)$/.test(location.hostname)) {
  addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* offline support is optional */
    });
  });
}

/* ---------- slow phones: if the page can't keep up (under ~40 frames a second), ease off decorative motion ---------- */
if (!reduce && 'requestAnimationFrame' in window) {
  let frames = 0;
  const t0 = performance.now();
  const count = (t: number) => {
    frames++;
    if (t - t0 < 2000) {
      requestAnimationFrame(count);
      return;
    }
    if ((frames * 1000) / (t - t0) < 40) root.classList.add('low-fps');
  };
  addEventListener('load', () => requestAnimationFrame(count), { once: true });
}
