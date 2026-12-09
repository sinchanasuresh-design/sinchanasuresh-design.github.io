/* Chitthi dove: a shaded white pigeon drawn in SVG, with procedurally animated wings.
   createDove(container) -> { setPose(name), setCarry(on), svg, pose }
   Poses: 'flap' (flying), 'flare' (landing / hovering), 'perch' (wings folded). */
(function(){
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };
  let uid = 0;

  window.createDove = function(container){
    const id = 'dv' + (++uid);
    const svg = el('svg', {viewBox:'0 0 300 200', class:'dove-art'});
    el('defs', {}, svg).innerHTML = `
      <linearGradient id="${id}body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fffdf8"/><stop offset=".45" stop-color="#faf6f2"/><stop offset="1" stop-color="#d9cfd6"/>
      </linearGradient>
      <radialGradient id="${id}breast" cx=".5" cy=".4" r=".55">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${id}sheen" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#b9e3d3" stop-opacity=".55"/><stop offset=".55" stop-color="#d6c6ec" stop-opacity=".35"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${id}wing" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fffdf9"/><stop offset="1" stop-color="#e6dfe5"/>
      </linearGradient>
      <linearGradient id="${id}feather" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6e3ec"/>
      </linearGradient>
      <linearGradient id="${id}under" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ebe9f1"/><stop offset="1" stop-color="#cfcbd9"/>
      </linearGradient>
      <linearGradient id="${id}far" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e2dfe9"/><stop offset="1" stop-color="#c5c1cf"/>
      </linearGradient>
      <filter id="${id}soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4"/></filter>`;

    const root = el('g', {class:'dove-root'}, svg);
    const farWing = el('g', {}, root);
    const tail = el('g', {}, root);
    const legs = el('g', {}, root);
    const body = el('g', {}, root);
    const folded = el('g', {}, root);
    const nearWing = el('g', {}, root);
    // kept for compatibility with older pages
    el('g', {class:'beak-letter'}, root); el('g', {class:'feet-scroll'}, root);

    const STROKE = '#b7b0c0';   // soft painted edge, not an outline

    /* ---------- tail: a short fan, spread wide when landing ---------- */
    const tailFeathers = [];
    for (let i = 0; i < 7; i++) tailFeathers.push(el('path', {fill:`url(#${id}feather)`, stroke:STROKE, 'stroke-width':'.9', 'stroke-linejoin':'round'}, tail));

    /* ---------- legs ---------- */
    const legPath = el('path', {fill:'none', stroke:'#d2606f', 'stroke-width':'3.4', 'stroke-linecap':'round', 'stroke-linejoin':'round'}, legs);

    /* ---------- body: plump pigeon shape ---------- */
    const BODY = 'M241 66C238 55 222 52 214 60C209 65 208 73 209 80C196 84 178 84 160 86C136 89 114 98 100 108L104 124C124 136 150 142 178 140C210 137 234 120 238 100C240 91 237 85 236 80C241 77 244 72 241 66Z';
    el('path', {d:BODY, fill:`url(#${id}body)`, stroke:STROKE, 'stroke-width':'1.1', 'stroke-linejoin':'round'}, body);
    el('ellipse', {cx:'214', cy:'108', rx:'26', ry:'24', fill:`url(#${id}breast)`}, body);
    el('ellipse', {cx:'219', cy:'89', rx:'17', ry:'13', fill:`url(#${id}sheen)`}, body);              // neck sheen
    el('path', {d:'M118 128C142 139 172 141 198 132', fill:'none', stroke:'#c9c5d4', 'stroke-width':'7', 'stroke-linecap':'round', filter:`url(#${id}soft)`}, body);
    el('path', {d:'M212 64C216 58 226 57 232 60', fill:'none', stroke:'#ffffff', 'stroke-width':'3', 'stroke-linecap':'round', opacity:'.9'}, body);
    // beak + cere
    el('path', {d:'M241.5 68.5L255 72.6C256.2 73 256.2 74.4 255 74.8L241.5 77Z', fill:'#d7b2ae', stroke:'#8d6b6b', 'stroke-width':'.9', 'stroke-linejoin':'round'}, body);
    el('path', {d:'M249 71L255 72.6C256.2 73 256.2 74.4 255 74.8L249 75.8Z', fill:'#5b4547', opacity:'.55'}, body);
    el('path', {d:'M240.6 67.6C243.8 66 247.2 67.2 248 69.8C245.4 71 242.6 70.8 240.8 70Z', fill:'#f6f3f5', stroke:'#cbbfc8', 'stroke-width':'.6'}, body);
    // eye
    el('circle', {cx:'231', cy:'68.5', r:'4.6', fill:'#f2eef4', stroke:'#cbc5d3', 'stroke-width':'.7'}, body);
    el('circle', {cx:'231.3', cy:'68.5', r:'3.4', fill:'#e0812f'}, body);
    el('circle', {cx:'231.5', cy:'68.5', r:'2', fill:'#1d161f'}, body);
    el('circle', {cx:'232.5', cy:'67.4', r:'.9', fill:'#ffffff'}, body);
    const lid = el('ellipse', {cx:'231', cy:'68.5', rx:'4.9', ry:'0', fill:'#f3eee9'}, body);

    /* ---------- folded wing (perched) ---------- */
    el('path', {d:'M206 88C190 79 160 81 138 89C112 98 88 108 62 121C88 126 112 124 134 119C160 114 186 109 202 101C210 97 212 92 206 88Z',
      fill:`url(#${id}wing)`, stroke:STROKE, 'stroke-width':'1.1', 'stroke-linejoin':'round'}, folded);
    // primaries reaching over the tail
    [[136,110,62,121],[140,112,70,122],[146,113,80,122],[152,113,92,121]].forEach(([x1,y1,x2,y2]) =>
      el('path', {d:`M${x1} ${y1}C${x1 - 30} ${y1 + 4} ${x2 + 20} ${y2 + 1} ${x2} ${y2}`, fill:'none', stroke:'#c2bece', 'stroke-width':'1', 'stroke-linecap':'round'}, folded));
    // two rows of scalloped coverts
    let sc = '';
    for (let i = 0; i < 6; i++){ const x = 196 - i * 11, y = 92 + i * 2.2; sc += `M${x} ${y}q-5 6 -11 2.4`; }
    for (let i = 0; i < 6; i++){ const x = 190 - i * 12, y = 101 + i * 2; sc += `M${x} ${y}q-6 6.5 -12 2.4`; }
    el('path', {d:sc, fill:'none', stroke:'#cdc9d7', 'stroke-width':'1', 'stroke-linecap':'round'}, folded);
    el('path', {d:'M203 91C188 88 166 91 148 98', fill:'none', stroke:'#ffffff', 'stroke-width':'2.2', 'stroke-linecap':'round', opacity:'.9'}, folded);

    /* ---------- procedural flight wings ---------- */
    const N = 18;
    const mk = g => {
      const feathers = [];
      for (let i = 0; i < N; i++) feathers.push(el('path', {'stroke-width':'.8', 'stroke-linejoin':'round'}, g));
      const coverts = el('path', {'stroke-width':'.9', 'stroke-linejoin':'round'}, g);
      const rows = el('path', {fill:'none', 'stroke-width':'.9', 'stroke-linecap':'round'}, g);
      return {feathers, coverts, rows};
    };
    const W = {near:mk(nearWing), far:mk(farWing)};
    const S = {x:192, y:91};      // shoulder
    const L = 104;                // span at full extension
    const f2 = n => n.toFixed(1);

    function drawWing(w, e, sweep, spread, isFar){
      const cam = isFar ? -0.26 : 0.3;                     // camera a little above the bird
      const sy = -Math.sin(e) + cam * Math.cos(e);
      const scale = isFar ? .9 : 1, ox = isFar ? 6 : 0, oy = isFar ? -4 : 0;
      const under = !isFar && sy > 0.05;
      const fill = isFar ? `url(#${id}far)` : under ? `url(#${id}under)` : `url(#${id}feather)`;
      const stroke = isFar ? '#a6a2b3' : STROKE;

      const pts = [];
      for (let i = 0; i <= 24; i++){
        const u = i / 24, bend = Math.sin(Math.PI * Math.min(1, u / .9)) * 10;
        pts.push({x:S.x + ox - L * scale * u * (.12 + sweep * Math.pow(u, 1.6)) + bend * .6,
                  y:S.y + oy + L * scale * u * sy * spread - bend * .25 * Math.sign(sy || 1)});
      }
      const at = u => { const f = u * 24, i = Math.min(23, Math.floor(f)), t = f - i; return {x:pts[i].x + (pts[i + 1].x - pts[i].x) * t, y:pts[i].y + (pts[i + 1].y - pts[i].y) * t}; };
      const tip = pts[24], sdx = tip.x - pts[12].x, sdy = tip.y - pts[12].y, sl = Math.hypot(sdx, sdy) || 1;

      for (let k = 0; k < N; k++){
        const j = N - 1 - k, u = .1 + .9 * (j / (N - 1)), r = at(u);
        const prim = u > .62;                                  // primaries: the separated "fingers"
        const wgt = Math.pow(u, 3) * .9;
        // feathers trail behind the wing: mostly backward, partly square to the span, so the wing keeps its width at every angle
        let px = -sdy / sl, py = sdx / sl; if (px > 0){ px = -px; py = -py; }
        const bx = -.55 + px * .75, by = .08 + py * .75;
        let dx = bx * (1 - wgt) + (sdx / sl) * wgt, dy = by * (1 - wgt) + (sdy / sl) * wgt;
        const dl = Math.hypot(dx, dy); dx /= dl; dy /= dl;
        const nx = -dy, ny = dx;
        const len = (prim ? 40 + (u - .62) * 52 : 30 + u * 16) * scale * (.78 + .22 * spread);
        const wd = (prim ? 8.5 : 13) * scale;
        const tx = r.x + dx * len, ty = r.y + dy * len;
        const d = `M${f2(r.x)} ${f2(r.y)}C${f2(r.x + dx * len * .3 + nx * wd)} ${f2(r.y + dy * len * .3 + ny * wd)} ${f2(r.x + dx * len * .9 + nx * wd * .5)} ${f2(r.y + dy * len * .9 + ny * wd * .5)} ${f2(tx)} ${f2(ty)}C${f2(r.x + dx * len * .88 - nx * wd * .4)} ${f2(r.y + dy * len * .88 - ny * wd * .4)} ${f2(r.x + dx * len * .3 - nx * wd * .7)} ${f2(r.y + dy * len * .3 - ny * wd * .7)} ${f2(r.x)} ${f2(r.y)}Z`;
        const p = w.feathers[k];
        p.setAttribute('d', d); p.setAttribute('fill', fill); p.setAttribute('stroke', stroke);
      }

      // coverts: soft band along the leading edge, scalloped behind
      let d = `M${f2(pts[0].x)} ${f2(pts[0].y)}`;
      for (let i = 1; i <= 19; i++) d += `L${f2(pts[i].x)} ${f2(pts[i].y)}`;
      const back = [];
      for (let i = 19; i >= 0; i -= 2){ const u = i / 24, r = pts[i], depth = (32 - u * 22) * scale * (.8 + .2 * spread); back.push({x:r.x - depth * .95, y:r.y + depth * .25}); }
      back.forEach((a, i) => {
        const b = back[i + 1] || {x:pts[0].x - 6, y:pts[0].y + 10};
        d += (i === 0 ? `L${f2(a.x)} ${f2(a.y)}` : '') + `Q${f2((a.x + b.x) / 2 - 3)} ${f2((a.y + b.y) / 2 + 4)} ${f2(b.x)} ${f2(b.y)}`;
      });
      w.coverts.setAttribute('d', d + 'Z');
      w.coverts.setAttribute('fill', isFar ? '#eae8ef' : under ? '#eeecf3' : '#ffffff');
      w.coverts.setAttribute('stroke', stroke);

      let rd = '';
      [.42, .7].forEach(f => {
        for (let i = 0; i <= 17; i++){
          const r = pts[i], depth = (32 - (i / 24) * 22) * scale * f, x = r.x - depth * .95, y = r.y + depth * .25;
          rd += (i === 0 ? 'M' : (i % 2 ? 'Q' : ' ')) + f2(x + (i % 2 ? -1.5 : 0)) + ' ' + f2(y + (i % 2 ? 3 : 0));
        }
      });
      w.rows.setAttribute('d', rd);
      w.rows.setAttribute('stroke', isFar ? '#d3d0dc' : '#dcd9e4');
    }

    function drawTail(spread, lift){
      const base = {x:104, y:116};
      for (let i = 0; i < 7; i++){
        const t = (i - 3) / 3;
        const a = Math.PI - .16 + t * (.06 + .34 * spread) - lift;
        const len = 48 - Math.abs(t) * 7, wd = 11;
        const dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
        const tx = base.x + dx * len, ty = base.y + dy * len;
        tailFeathers[i].setAttribute('d',
          `M${f2(base.x + nx * 3)} ${f2(base.y + ny * 3)}C${f2(base.x + dx * len * .4 + nx * wd)} ${f2(base.y + dy * len * .4 + ny * wd)} ${f2(tx + nx * wd * .85)} ${f2(ty + ny * wd * .85)} ${f2(tx)} ${f2(ty)}C${f2(tx - nx * wd * .85)} ${f2(ty - ny * wd * .85)} ${f2(base.x + dx * len * .4 - nx * wd)} ${f2(base.y + dy * len * .4 - ny * wd)} ${f2(base.x - nx * 3)} ${f2(base.y - ny * 3)}Z`);
      }
      [0, 6, 1, 5, 2, 4, 3].forEach(i => tail.appendChild(tailFeathers[i]));
    }

    let carrying = false;
    function drawLegs(mode){
      let d;
      if (mode === 'perch') d = 'M156 139L154 149M154 149L146 152M154 149L162 152M154 149L152 154M170 138L170 148M170 148L162 151M170 148L178 151M170 148L168 153';
      else if (carrying || mode === 'flare') d = 'M154 138L156 149M156 149L150 153M156 149L162 153M168 137L170 148M170 148L164 152M170 148L176 152';
      else d = 'M152 139L136 142M136 142L130 140M136 142L131 145';
      legPath.setAttribute('d', d);
    }

    /* ---------- animation: always-on engine with smooth wing opening/folding ---------- */
    let pose = '', last = performance.now(), phase = 0, glideT = 0, open = 0, effort = 1;
    let tailSpread = .1, tailLift = 0, flick = 0;
    let nextBlink = last + 1400, blinkT = -1, nextFlick = last + 4200;
    const FOLD = {e:-.12, sweep:1.15, spread:.42};
    const mix = (a, b, t) => a + (b - a) * t;
    const smooth = t => t * t * (3 - 2 * t);
    function target(dt){
      if (pose === 'flap'){
        // real pigeon rhythm: a burst of wingbeats, then a short glide with wings held in a shallow V
        glideT = (glideT + dt) % 1.9;
        let g = 0;
        if (glideT > 1.35) g = smooth(Math.min(1, (glideT - 1.35) / .2)) * (glideT > 1.75 ? smooth((1.9 - glideT) / .15) : 1);
        const gw = Math.max(0, Math.min(1, g * (1.6 - effort)));          // climbing hard: no gliding
        phase = (phase + dt * 4.6 * (.85 + .3 * effort) * (1 - .92 * gw)) % 1;
        const down = phase < .4, k = down ? phase / .4 : (phase - .4) / .6, s = .5 - .5 * Math.cos(Math.PI * k);
        let e = down ? 1.2 - s * 1.62 : -.42 + s * 1.62;
        let sweep = down ? .22 + .1 * s : .32 + .45 * Math.sin(Math.PI * k);
        let spread = down ? 1 : 1 - .32 * Math.sin(Math.PI * k);
        e = mix(e, .4, gw); sweep = mix(sweep, .3, gw); spread = mix(spread, 1, gw);
        // the body rises on each downstroke and sinks on the upstroke
        const bob = (down ? -2.6 * Math.sin(Math.PI * k) : 1.8 * Math.sin(Math.PI * k)) * (1 - gw);
        return {e, sweep, spread, bob, tail:.4, lift:0};
      }
      if (pose === 'flare'){                                               // landing / hovering: wings high, tail fanned
        phase = (phase + dt * 3.4) % 1;
        return {e:1 + .34 * Math.sin(phase * Math.PI * 2), sweep:.28, spread:.96, bob:Math.sin(phase * Math.PI * 2) * 1.6, tail:1, lift:.14};
      }
      return {e:FOLD.e, sweep:FOLD.sweep, spread:FOLD.spread, bob:0, tail:.34, lift:0};
    }
    function idle(now, dt){
      if (now > nextBlink){ blinkT = 0; nextBlink = now + 2200 + Math.random() * 3400; }
      if (blinkT >= 0){
        blinkT += dt; const k = blinkT / .17;
        lid.setAttribute('ry', ((k < .5 ? k * 2 : Math.max(0, 2 - k * 2)) * 4.9).toFixed(2));
        if (k >= 1){ blinkT = -1; lid.setAttribute('ry', '0'); }
      }
      if (pose === 'perch' && now > nextFlick){ flick = .18; nextFlick = now + 3600 + Math.random() * 4200; }
      flick *= Math.pow(.015, dt);
    }
    function frame(now){
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      const flying = pose !== 'perch';
      open += ((flying ? 1 : 0) - open) * Math.min(1, dt * (flying ? 12 : 6.5));  // wings open fast, fold back a little slower
      const t = target(dt);
      const e = mix(FOLD.e, t.e, open), sweep = mix(FOLD.sweep, t.sweep, open), spread = mix(FOLD.spread, t.spread, open);
      const wv = open > .1;
      const swap = Math.max(0, Math.min(1, (open - .1) / .1));          // a quick hand-over only once the wing lies along the back
      nearWing.style.display = farWing.style.display = wv ? '' : 'none';
      nearWing.style.opacity = farWing.style.opacity = swap.toFixed(3);
      folded.style.display = open < .2 ? '' : 'none';
      folded.style.opacity = (1 - swap).toFixed(3);
      if (wv){ drawWing(W.far, e, sweep, spread, true); drawWing(W.near, e, sweep, spread, false); }
      tailSpread += (t.tail - tailSpread) * Math.min(1, dt * 8);
      tailLift += (t.lift - tailLift) * Math.min(1, dt * 8);
      idle(now, dt);
      drawTail(tailSpread, tailLift + flick);
      root.setAttribute('transform', `translate(0 ${(t.bob * open).toFixed(2)})`);
      requestAnimationFrame(frame);
    }
    function setPose(p){ if (p === pose) return; pose = p; drawLegs(p); }
    setPose('perch');
    requestAnimationFrame(frame);
    container.appendChild(svg);
    return {svg, setPose, setCarry(on){ carrying = on; drawLegs(pose); }, setEffort(v){ effort = v; }, get pose(){ return pose; }};
  };
})();
