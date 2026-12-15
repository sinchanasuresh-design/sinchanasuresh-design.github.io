/* ABOUT — the art dice, the collection wall and the lightbox. Artworks are listed in src/data/art.json. */
import { onPage, $, esc, reduceMotion } from '../lib/dom';
import { nextThrow } from '../lib/logic/dice';
import LIST from '../data/art.json';

interface Art {
  id: string;
  title: string;
  medium: string;
  image?: string;
  thumb?: string;
}
const ART = (LIST as Art[]).map(a => ({
  ...a,
  image: a.image ?? `/assets/images/art/${a.id}.webp`,
  medium640: `/assets/images/art/md/${a.id}.webp`,
  thumb: a.thumb ?? `/assets/images/art/thumbs/${a.id}.webp`
}));
const EASINGS = ['cubic-bezier(.25,.9,.35,1)', 'cubic-bezier(.2,.8,.25,1)', 'cubic-bezier(.3,.85,.3,1.05)', 'cubic-bezier(.33,.95,.4,1)'];

onPage('#artbox', box => {
  if (!ART.length) return;
  const reduce = reduceMotion();
  const q = <T extends HTMLElement = HTMLElement>(s: string) => $<T>(s, box);

  /* fetch the full-size artworks only when the sketchbook is close, so a roll never waits on a download */
  const pre = new IntersectionObserver(
    (es, io) => {
      if (!es.some(e => e.isIntersecting)) return;
      io.disconnect();
      ART.forEach(a => {
        const im = new Image();
        im.decoding = 'async';
        im.src = a.image;
      });
    },
    { rootMargin: '600px 0px' }
  );
  pre.observe(box);

  /* the whole collection */
  q('#artWall').innerHTML = ART.map(
    (a, i) =>
      `<figure class="art-piece"><button type="button" data-i="${i}" aria-label="Open ${esc(a.title)}"><img src="${esc(a.medium640)}" data-full="${esc(a.image)}" alt="${esc(a.title)}, ${esc(a.medium)}" loading="lazy" decoding="async"></button><figcaption><span class="t">${esc(a.title)}</span><span class="m">${esc(a.medium)}</span></figcaption></figure>`
  ).join('');
  // the wall uses the lighter 640px copies; if one hasn't been made yet (npm run images), it shows the full picture
  q('#artWall')
    .querySelectorAll<HTMLImageElement>('img[data-full]')
    .forEach(im =>
      im.addEventListener(
        'error',
        () => {
          if (im.src !== im.dataset.full) im.src = im.dataset.full!;
        },
        { once: true }
      )
    );
  q('#artTotal').textContent = `${ART.length} pieces`;

  const faces = Array.from(box.querySelectorAll<HTMLElement>('.face'));
  const onFace = faces.map((_, i) => i % ART.length);
  const paint = (fi: number) => {
    faces[fi]!.innerHTML = `<img src="${esc(ART[onFace[fi]!]!.thumb)}" alt="" width="520" height="520" loading="lazy" decoding="async">`;
  };
  faces.forEach((_, i) => paint(i));

  let face = 0,
    spin = { rx: 0, ry: 0, rz: 0 },
    rolling = false,
    current = onFace[0]!,
    settle = 0;
  const seen = new Set([current]);
  const dice = q('#dice'),
    col = q('.dice-col'),
    now = q('#artNow'),
    hop = dice.closest<HTMLElement>('.dice-btn')!;
  const nowImg = q<HTMLImageElement>('#artNowImg');

  function setNow(i: number, animate: boolean): void {
    const a = ART[i]!;
    current = i;
    const apply = () => {
      nowImg.src = a.image;
      nowImg.alt = `${a.title}, ${a.medium}`;
      q('#artNowTitle').textContent = a.title;
      q('#artNowMedium').textContent = a.medium;
      q('#artCount').textContent = `${seen.size} of ${ART.length} discovered`;
      now.classList.remove('swap');
    };
    if (animate && !reduce) {
      now.classList.add('swap');
      window.setTimeout(apply, 160);
    } else apply();
  }
  setNow(current, false);

  function roll(): void {
    if (rolling) return;
    rolling = true;
    col.classList.add('is-rolling');
    dice.classList.add('rolling');
    const t = nextThrow(face, current, ART.length, spin);
    onFace[t.face] = t.art;
    paint(t.face);
    spin = { rx: t.rx, ry: t.ry, rz: t.rz };
    dice.style.transition = reduce ? 'none' : `transform ${t.durationMs}ms ${EASINGS[Math.floor(Math.random() * EASINGS.length)]}`;
    dice.style.transform = `rotateZ(${t.rz}deg) rotateX(0deg) rotateY(0deg) rotateX(${t.rx}deg) rotateY(${t.ry}deg)`;
    if (!reduce && hop.animate) {
      /* a random hop: height, sideways drift and a bounce or two */
      const h = 50 + Math.random() * 50,
        dx = -40 + Math.random() * 80;
      const frames: Keyframe[] = [
        { transform: 'translate(0,0)' },
        { transform: `translate(${dx * 0.5}px,${-h}px)`, offset: 0.32 },
        { transform: `translate(${dx}px,0)`, offset: 0.62 }
      ];
      if (Math.random() < 0.5) frames.push({ transform: `translate(${dx * 0.8}px,${-h * 0.3}px)`, offset: 0.78 });
      frames.push({ transform: 'translate(0,0)' });
      hop.animate(frames, { duration: Math.round(t.durationMs * 0.9), easing: 'cubic-bezier(.3,.7,.4,1)' });
    }
    face = t.face;
    settle = window.setTimeout(
      () => {
        /* drop the built-up spin so it sits square and the next throw starts clean */
        spin = { rx: t.rest[0], ry: t.rest[1], rz: 0 };
        dice.style.transition = 'none';
        dice.style.transform = `rotateZ(0deg) rotateX(0deg) rotateY(0deg) rotateX(${spin.rx}deg) rotateY(${spin.ry}deg)`;
        void dice.offsetWidth;
        if (!reduce && hop.animate)
          hop.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.04,.96)' }, { transform: 'scale(1)' }], {
            duration: 220,
            easing: 'ease-out'
          });
        seen.add(t.art);
        setNow(t.art, true);
        rolling = false;
        col.classList.remove('is-rolling');
        dice.classList.remove('rolling');
      },
      reduce ? 0 : t.durationMs + 20
    );
  }
  $('#rollBtn').addEventListener('click', roll);
  $('#diceBtn').addEventListener('click', roll);

  /* lightbox */
  const lb = document.body.appendChild($('#lightbox'));
  const lbImg = $<HTMLImageElement>('img', lb),
    lbCap = $('figcaption', lb);
  let li = 0,
    lastFocus: HTMLElement | null = null;
  const lbShow = (i: number) => {
    li = (i + ART.length) % ART.length;
    const a = ART[li]!;
    lbImg.src = a.image;
    lbImg.alt = `${a.title}, ${a.medium}`;
    lbCap.innerHTML = `<b>${esc(a.title)}</b>${esc(a.medium)} · ${li + 1} / ${ART.length}`;
  };
  const open = (i: number) => {
    lastFocus = document.activeElement as HTMLElement | null;
    lbShow(i);
    lb.hidden = false;
    $('.lb-close', lb).focus();
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    lb.hidden = true;
    document.body.style.overflow = '';
    lastFocus?.focus();
  };
  q('#artWall').addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button[data-i]');
    if (b) open(Number(b.dataset.i));
  });
  $('#artNowBtn').addEventListener('click', () => open(current));
  $('.lb-close', lb).addEventListener('click', close);
  $('.lb-prev', lb).addEventListener('click', () => lbShow(li - 1));
  $('.lb-next', lb).addEventListener('click', () => lbShow(li + 1));
  lb.addEventListener('click', e => {
    if (e.target === lb) close();
  });
  const onKey = (e: KeyboardEvent) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') lbShow(li - 1);
    if (e.key === 'ArrowRight') lbShow(li + 1);
  };
  addEventListener('keydown', onKey);
  return () => {
    pre.disconnect();
    window.clearTimeout(settle);
    removeEventListener('keydown', onKey);
    document.body.style.overflow = '';
  };
});
