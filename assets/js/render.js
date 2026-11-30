/* ==========================================================================
   RENDER — builds the project cards, the art dice, the collection wall and
   the lightbox from the lists in content/. Runs before main.js.
   ========================================================================== */
(function(){
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  /* ---------- project cards ---------- */
  const list = document.getElementById('workList');
  if (list && window.PROJECTS) {
    list.innerHTML = window.PROJECTS.map(p => {
      let thumb;
      if (p.thumbnailTemplate) {
        thumb = `<div class="thumb-inner">${document.getElementById(p.thumbnailTemplate).innerHTML}</div>`;
      } else {
        thumb = `<div class="thumb-inner real-fan">\n              ${(p.thumbnails||[]).map((src,i)=>`<img src="${esc(src)}" alt="" class="f${i+1}">`).join('')}\n            </div>`;
      }
      return `
        <a class="pcard reveal c-${esc(p.colour)}" href="#${esc(p.id)}" data-go="${esc(p.id)}">
          <div class="pcard-copy"><span class="num-big" aria-hidden="true">${esc(p.number)}</span>
            <div style="display:flex;flex-direction:column;gap:14px">
              <span class="mono" style="color:var(--accent-ink)">${esc(p.number)} · ${esc(p.label)}</span>
              <h3 class="h3">${esc(p.title)}</h3>
              <p class="muted small" style="margin:0">${esc(p.summary)}</p>
            </div>
            <div>
              <dl class="pcard-meta">
                ${p.meta.map(([k,v])=>`<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n                ')}
              </dl>
              <div style="margin-top:20px"><span class="arrow-link">Read case study <span class="ar" aria-hidden="true">→</span></span></div>
            </div>
          </div>
          <div class="thumb" aria-hidden="true">
            ${thumb}
          </div>
        </a>`;
    }).join('\n');
  }
})();

/* ---------- art: dice + collection wall + lightbox ---------- */
(function(){
  const ART = (window.ART||[]).map(a => ({...a, image: a.image||`assets/images/art/${a.id}.webp`, thumb: a.thumb||`assets/images/art/thumbs/${a.id}.webp`}));
  const box = document.getElementById('artbox'); if (!box || !ART.length) return;
  const $ = s => box.querySelector(s), esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* preload every full-size artwork so a roll never waits on a download */
  ART.forEach(a => { const im = new Image(); im.decoding = 'async'; im.src = a.image; });

  /* wall */
  $('#artWall').innerHTML = ART.map((a,i) => `<figure class="art-piece"><button type="button" data-i="${i}" aria-label="Open ${esc(a.title)}"><img src="${esc(a.image)}" alt="${esc(a.title)}, ${esc(a.medium)}" loading="lazy"></button><figcaption><span class="t">${esc(a.title)}</span><span class="m">${esc(a.medium)}</span></figcaption></figure>`).join('');
  $('#artTotal').textContent = `${ART.length} pieces`;

  /* dice faces: front, back, right, left, top, bottom → rotation that brings each face to the front */
  const faces = [...box.querySelectorAll('.face')];
  const show = [[0,0],[0,180],[0,-90],[0,90],[-90,0],[90,0]];
  const onFace = faces.map((f,i) => i % ART.length);
  const paint = (fi) => { const a = ART[onFace[fi]]; faces[fi].innerHTML = `<img src="${esc(a.thumb)}" alt="">`; };
  faces.forEach((_,i) => paint(i));

  let cur = 0, rx = 0, ry = 0, rolling = false, current = onFace[0], seen = new Set([current]);
  const dice = $('#dice'), col = box.querySelector('.dice-col'), now = $('#artNow');
  function setNow(i, animate){
    const a = ART[i]; current = i;
    const apply = () => {
      $('#artNowImg').src = a.image; $('#artNowImg').alt = `${a.title}, ${a.medium}`;
      $('#artNowTitle').textContent = a.title; $('#artNowMedium').textContent = a.medium;
      $('#artCount').textContent = `${seen.size} of ${ART.length} discovered`;
      now.classList.remove('swap');
    };
    if (animate && !reduce) { now.classList.add('swap'); setTimeout(apply, 160); } else apply();
  }
  setNow(current, false);

  const R = (min, max) => min + Math.random() * (max - min);
  const RI = (min, max) => Math.floor(R(min, max + 1));
  const sign = () => (Math.random() < .5 ? -1 : 1);
  const easings = ['cubic-bezier(.25,.9,.35,1)','cubic-bezier(.2,.8,.25,1)','cubic-bezier(.3,.85,.3,1.05)','cubic-bezier(.33,.95,.4,1)'];
  const REST_X = 0, REST_Y = 0; /* the one clean angle the cube always lands at */
  let rz = 0;
  function roll(){
    if (rolling) return; rolling = true; col.classList.add('is-rolling'); dice.classList.add('rolling');
    /* any face except the one showing, any artwork except the one showing */
    let face; do { face = RI(0,5); } while (face === cur);
    let pick; do { pick = RI(0, ART.length-1); } while (ART.length > 1 && pick === current);
    onFace[face] = pick; paint(face);
    /* a different throw every time: spins on all three axes, direction, speed, landing angle */
    const [tx,ty] = show[face];
    const turns = () => 360 * RI(1,4) * sign();
    const kx = Math.round((rx + turns()) / 360) * 360, ky = Math.round((ry + turns()) / 360) * 360;
    rz = Math.round((rz + turns()) / 360) * 360;
    rx = kx + tx; ry = ky + ty;
    const dur = Math.round(R(850,1300)), ease = easings[RI(0,easings.length-1)];
    dice.style.transition = reduce ? 'none' : `transform ${dur}ms ${ease}`;
    dice.style.transform = `rotateZ(${rz}deg) rotateX(${REST_X}deg) rotateY(${REST_Y}deg) rotateX(${rx}deg) rotateY(${ry}deg)`;
    /* random hop: height, sideways drift and a bounce or two */
    if (!reduce && dice.closest('.dice-btn').animate) {
      const h = R(50,100), dx = R(-40,40), b = RI(1,2);
      const frames = [{transform:'translate(0,0)'},{transform:`translate(${dx*.5}px,${-h}px)`,offset:.32},{transform:`translate(${dx}px,0)`,offset:.62}];
      if (b === 2) frames.push({transform:`translate(${dx*.8}px,${-h*.3}px)`,offset:.78});
      frames.push({transform:'translate(0,0)'});
      dice.closest('.dice-btn').animate(frames,{duration:Math.round(dur*.9),easing:'cubic-bezier(.3,.7,.4,1)'});
    }
    cur = face;
    setTimeout(() => {
      /* settle: drop the built-up spin so the next throw starts clean and the cube sits square */
      rx = tx; ry = ty; rz = 0;
      dice.style.transition = 'none';
      dice.style.transform = `rotateZ(0deg) rotateX(${REST_X}deg) rotateY(${REST_Y}deg) rotateX(${rx}deg) rotateY(${ry}deg)`;
      void dice.offsetWidth;
      if (!reduce && dice.animate) dice.closest('.dice-btn').animate([{transform:'scale(1)'},{transform:'scale(1.04,.96)'},{transform:'scale(1)'}],{duration:220,easing:'ease-out'});
      seen.add(pick); setNow(pick, true); rolling = false; col.classList.remove('is-rolling'); dice.classList.remove('rolling');
    }, reduce ? 0 : dur + 20);
  }
  document.getElementById('rollBtn').addEventListener('click', roll);
  document.getElementById('diceBtn').addEventListener('click', roll);

  /* lightbox */
  const lb = document.body.appendChild(document.getElementById('lightbox')), lbImg = lb.querySelector('img'), lbCap = lb.querySelector('figcaption');
  let li = 0, lastFocus = null;
  const lbShow = i => { li = (i + ART.length) % ART.length; const a = ART[li]; lbImg.src = a.image; lbImg.alt = `${a.title}, ${a.medium}`; lbCap.innerHTML = `<b>${esc(a.title)}</b>${esc(a.medium)} · ${li+1} / ${ART.length}`; };
  const open = i => { lastFocus = document.activeElement; lbShow(i); lb.hidden = false; lb.querySelector('.lb-close').focus(); document.body.style.overflow = 'hidden'; };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
  $('#artWall').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) open(+b.dataset.i); });
  document.getElementById('artNowBtn').addEventListener('click', () => open(current));
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', () => lbShow(li-1));
  lb.querySelector('.lb-next').addEventListener('click', () => lbShow(li+1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') lbShow(li-1); if (e.key === 'ArrowRight') lbShow(li+1); });
})();
