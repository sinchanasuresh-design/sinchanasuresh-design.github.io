/* Chitthi app: scenes, sound, letter, sending. Settings live in js/config.js. */
(() => {
  /* Letters go to this inbox through FormSubmit.
     The very first letter sends you an activation email: click the link in it once. */
  const TO = (window.CHITTHI_CONFIG && window.CHITTHI_CONFIG.email) || 'hello.sinchanadesigns@gmail.com';
  const ENDPOINT = 'https://formsubmit.co/ajax/' + TO;

  const $ = s => document.querySelector(s);
  const reduce = false;   // the dove always does its job, even with reduced motion turned on
  const dove = $('#dove'), flip = $('#doveFlip'), box = $('#box');
  const feed = $('.feed'), rwrap = $('#paper'), form = $('#letter'), msg = $('#msg'), addr = $('#addr'), from = $('#from');
  const printBtn = $('#getBtn'), sendBtn = form.querySelector('.send');
  const note = $('#note'), scroll = $('#scroll'), live = $('#live'), muteBtn = $('#mute');
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  /* ---------------- sound (made in the browser, no files) ---------------- */
  const Sound = (() => {
    let ctx, master, on = true, buf, flut = null;
    function init(){
      if (ctx){ ctx.resume(); return; }
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = on ? 1 : 0; master.connect(ctx.destination);
      buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const noise = () => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; return s; };
    function env(g, t, dur, level, a = .03, r = .06){
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + a);
      g.gain.setValueAtTime(level, t + Math.max(a, dur - r)); g.gain.linearRampToValueAtTime(0, t + dur);
    }
    // thermal printer: buzzing stepper motor + paper hiss, chopped by the motor steps
    function print(dur){
      if (!ctx) return; const t = ctx.currentTime;
      const lfo = ctx.createOscillator(); lfo.type = 'square'; lfo.frequency.value = 52;
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(1180, t); o.frequency.linearRampToValueAtTime(1240, t + dur);
      const chop1 = ctx.createGain(); chop1.gain.value = .5; const d1 = ctx.createGain(); d1.gain.value = .5; lfo.connect(d1); d1.connect(chop1.gain);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2300; bp.Q.value = 1.4;
      const g1 = ctx.createGain(); env(g1, t, dur, .05);
      o.connect(chop1); chop1.connect(bp); bp.connect(g1); g1.connect(master);
      const n = noise(); const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3800;
      const chop2 = ctx.createGain(); chop2.gain.value = .6; const d2 = ctx.createGain(); d2.gain.value = .4; lfo.connect(d2); d2.connect(chop2.gain);
      const g2 = ctx.createGain(); env(g2, t, dur, .09);
      n.connect(hp); hp.connect(chop2); chop2.connect(g2); g2.connect(master);
      // low motor hum
      const hum = ctx.createOscillator(); hum.type = 'triangle'; hum.frequency.value = 104; const g3 = ctx.createGain(); env(g3, t, dur, .05);
      hum.connect(g3); g3.connect(master);
      [lfo, o, n, hum].forEach(s => { s.start(t); s.stop(t + dur + .05); });
    }
    function beep(){
      if (!ctx) return; const t = ctx.currentTime;
      [0, .13].forEach(dt => {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 2350;
        const g = ctx.createGain(); env(g, t + dt, .08, .05, .005, .02); o.connect(g); g.connect(master); o.start(t + dt); o.stop(t + dt + .1);
      });
    }
    // paper tear: a rough burst of crackle sweeping upward
    function tear(){
      if (!ctx) return; const t = ctx.currentTime, dur = .34;
      const n = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = .9;
      bp.frequency.setValueAtTime(1400, t); bp.frequency.exponentialRampToValueAtTime(5200, t + dur);
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t);
      for (let x = 0; x < dur; x += .012) g.gain.setValueAtTime((.05 + Math.random() * .22) * (1 - x / dur * .6), t + x);
      g.gain.linearRampToValueAtTime(0, t + dur + .02);
      n.connect(bp); bp.connect(g); g.connect(master); n.start(t); n.stop(t + dur + .05);
    }
    // soft paper rustle while the letter rolls up
    function rustle(dur){
      if (!ctx) return; const t = ctx.currentTime;
      const n = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = .6;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t);
      for (let x = 0; x < dur; x += .03) g.gain.setValueAtTime(.015 + Math.random() * .05, t + x);
      g.gain.linearRampToValueAtTime(0, t + dur + .05);
      n.connect(bp); bp.connect(g); g.connect(master); n.start(t); n.stop(t + dur + .1);
    }
    // soft wing flutter while the dove flies
    function flutterStart(){
      if (!ctx || flut) return; const t = ctx.currentTime;
      const n = noise(); const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
      const g = ctx.createGain(); g.gain.value = .0;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 8.4; const depth = ctx.createGain(); depth.gain.value = .035;
      const out = ctx.createGain(); out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(1, t + .12);
      g.gain.value = .04; lfo.connect(depth); depth.connect(g.gain);
      n.connect(lp); lp.connect(g); g.connect(out); out.connect(master); n.start(t); lfo.start(t);
      flut = {n, lfo, out};
    }
    function flutterStop(){
      if (!ctx || !flut) return; const t = ctx.currentTime, f = flut; flut = null;
      f.out.gain.cancelScheduledValues(t); f.out.gain.setValueAtTime(f.out.gain.value, t); f.out.gain.linearRampToValueAtTime(0, t + .18);
      f.n.stop(t + .2); f.lfo.stop(t + .2);
    }
    return {init, print, beep, tear, rustle, flutterStart, flutterStop,
      toggle(){ on = !on; if (master) master.gain.value = on ? 1 : 0; return on; }};
  })();
  muteBtn.addEventListener('click', () => {
    const on = Sound.toggle(); muteBtn.textContent = 'Sound: ' + (on ? 'on' : 'off'); muteBtn.setAttribute('aria-pressed', String(!on));
  });

  /* ---------------- dove ---------------- */
  const VB = {w:300, h:200, ax:159, ay:151};          // anchor = the dove's feet
  const bird = createDove(flip);
  const D = {x:-220, y:200, face:1, angle:0, scale:1};
  const size = () => { const w = dove.offsetWidth; return {w, h:w * VB.h / VB.w}; };
  const anchor = () => { const {w,h} = size(); return {ax:(D.face > 0 ? VB.ax : VB.w - VB.ax) / VB.w * w, ay:VB.ay / VB.h * h}; };
  function render(){
    const {ax, ay} = anchor();
    dove.style.transformOrigin = ax + 'px ' + ay + 'px';
    dove.style.transform = `translate(${D.x - ax}px,${D.y - ay}px) rotate(${D.angle}deg) scale(${D.scale})`;
    if (carry) scroll.style.transform = `translate(${D.x - carry.sw / 2}px,${D.y - 4}px) rotate(${D.angle * .8 - 5}deg) scale(${D.scale})`;
  }
  let carry = null;
  function face(dir){ D.face = dir; flip.style.transform = dir > 0 ? '' : 'scaleX(-1)'; }
  function mode(m){
    dove.classList.toggle('perched', m === 'perch');
    bird.setPose(m === 'perch' ? 'perch' : m === 'flare' ? 'flare' : 'flap');
    m === 'perch' ? Sound.flutterStop() : Sound.flutterStart();
  }
  function perch(){ mode('perch'); D.angle = 0; render(); }

  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  // a smooth curve through waypoints (Catmull-Rom); the bird banks into the turns and eases in and out
  function flyPath(pts, dur, {land = false, toScale = D.scale} = {}){
    return new Promise(res => {
      const P = [{x:D.x, y:D.y}, ...pts], s0 = D.scale, n = P.length - 1;
      const at = (t) => {
        const f = Math.min(n - 1e-6, t * n), i = Math.floor(f), u = f - i;
        const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n, i + 2)];
        const c = (a, b, c2, d) => .5 * ((2 * b) + (-a + c2) * u + (2 * a - 5 * b + 4 * c2 - d) * u * u + (-a + 3 * b - 3 * c2 + d) * u * u * u);
        return {x:c(p0.x, p1.x, p2.x, p3.x), y:c(p0.y, p1.y, p2.y, p3.y)};
      };
      mode('fly');
      const t0 = performance.now(); let prev = performance.now(), px = D.x, py = D.y;
      (function step(now){
        const dt = Math.min(.05, (now - prev) / 1000); prev = now;
        const t = Math.min(1, (now - t0) / dur), e = ease(t), q = at(e);
        const vx = q.x - px, vy = q.y - py; px = q.x; py = q.y;
        if (Math.abs(vx) > 2.5 && Math.sign(vx) !== D.face && t < .6) face(Math.sign(vx));
        D.x = q.x; D.y = q.y; D.scale = s0 + (toScale - s0) * e;
        bird.setEffort(vy < -.4 ? 1.35 : vy > .6 ? .6 : 1);
        let target = Math.max(-24, Math.min(24, Math.atan2(vy, Math.abs(vx) + .001) * 180 / Math.PI * .4)) * D.face;
        if (land && t > .7){ if (bird.pose !== 'flare') mode('flare'); target = -12 * D.face * Math.sin(Math.PI * Math.min(1, (t - .7) / .3)); }
        D.angle += (target - D.angle) * Math.min(1, dt * 9);
        if (t >= 1) D.angle = 0;
        render();
        t < 1 ? requestAnimationFrame(step) : res();
      })(t0);
    });
  }
  function flyTo(tx, ty, dur, arc = -80, land = false, toScale = D.scale){
    const mid = {x:(D.x + tx) / 2, y:Math.min(D.y, ty) + arc};
    return flyPath([mid, {x:tx, y:ty}], dur, {land, toScale});
  }
  // a small crouch before take-off, and a soft settle after landing
  function dip(px, ms){
    const y0 = D.y, t0 = performance.now();
    return new Promise(res => (function step(now){
      const t = Math.min(1, (now - t0) / ms); D.y = y0 + Math.sin(Math.PI * t) * px; render();
      t < 1 ? requestAnimationFrame(step) : (D.y = y0, render(), res());
    })(t0));
  }

  // the pigeon sits on the booth's top-left corner, like the myna on the cart
  function lidPt(){ const r = box.getBoundingClientRect(); return {x:r.left + r.width * .2, y:r.top - 14}; }
  let where = 'away';

  /* ---------------- scenes ---------------- */
  async function arrive(){
    dove.style.visibility = 'visible';
    const p = lidPt();
    D.scale = 1; dove.style.opacity = '';
    if (reduce){ D.x = p.x; D.y = p.y; face(1); perch(); where = 'lid'; return; }
    D.x = -220; D.y = innerHeight * .26; face(1); render();
    await flyPath([
      {x:Math.min(p.x - 260, innerWidth * .12), y:innerHeight * .2},
      {x:p.x - 140, y:p.y - 110},
      {x:p.x - 40, y:p.y - 30},
      {x:p.x, y:p.y}
    ], 3000, {land:true});
    perch(); where = 'lid';
    await dip(4, 260);
    await sleep(260);
    if (D.face < 0){ face(1); render(); }          // turn to face the letter, like the myna
    await sleep(150);
    say(first ? 'Coo! Got something to tell Sinchana?' : 'Back for another one? Coo!', 3600);
    first = false;
  }
  let first = true;

  function stamp(){
    const now = new Date();
    $('#rNo').textContent = String(Math.floor(1000 + Math.random() * 9000));
    $('#rDate').textContent = now.toLocaleDateString('en-GB', {day:'2-digit', month:'short', year:'numeric'}).toUpperCase();
    $('#rTime').textContent = now.toLocaleTimeString('en-GB', {hour:'2-digit', minute:'2-digit'});
  }

  const scrim = document.getElementById('scrim');
  function bigRect(){
    const W = Math.min(440, innerWidth - 32), room = Math.round(dove.offsetWidth * .5) + 16;   // space for the pigeon on top
    const H = Math.min(660, innerHeight - room - 22);
    return {W, H, L:(innerWidth - W) / 2, T:Math.max(room, (innerHeight - H) / 2 + 10)};
  }
  function setK(){ // how small the letter is while it is still in the slot
    const k = Math.min(.62, (box.clientWidth * .64) / bigRect().W);
    document.documentElement.style.setProperty('--k', k.toFixed(3)); return k;
  }
  async function printLetter(){
    stamp();
    const k = setK();
    rwrap.classList.add('show');
    const Hv = rwrap.offsetHeight * k + 6;                     // how much paper shows once printed
    const dur = Math.max(1700, Hv * 7);
    Sound.print(dur / 1000);
    rwrap.style.transform = `translate(-50%,0) scale(${k})`;
    // header first: the paper unrolls downward out of the slot in quick motor steps
    const frames = [], n = Math.round(dur / 70);
    for (let i = 0; i <= n; i++){
      const p = i / n, jitter = i % 2 ? .35 : 0;
      const hidden = 100 * (1 - Math.min(1, p + jitter / n));
      frames.push({clipPath:`inset(0 -40px ${hidden.toFixed(2)}% -40px)`, offset:p});
    }
    await rwrap.animate(frames, {duration:dur, easing:'linear', fill:'forwards'}).finished;
    Sound.beep();
    await sleep(350);
    await liftOut();
    fitLines();
    await hopOntoLetter();
  }
  function paperPt(){ const r = rwrap.getBoundingClientRect(); return {x:r.right - 46, y:r.top + 3}; }
  function hopOntoLetter(){ return (window.__hop = hopOntoLetterInner()); }
  async function hopOntoLetterInner(){
    hush();
    const p = paperPt();
    await dip(4, 140);
    await flyPath([{x:(D.x + p.x) / 2, y:Math.min(D.y, p.y) - 70}, p], 1200, {land:true});
    perch(); where = 'paper';
    await dip(3, 220);
    if (D.face > 0){ face(-1); render(); }            // turns to watch the visitor write
  }
  // the printed letter is pulled out of the slot and grows into a big letter in the middle of the screen
  async function liftOut(){
    const r = rwrap.getBoundingClientRect(), b = bigRect();
    rwrap.getAnimations().forEach(a => a.cancel());
    document.body.appendChild(rwrap);
    rwrap.classList.add('loose');
    Object.assign(rwrap.style, {left:b.L + 'px', top:b.T + 'px', width:b.W + 'px', height:b.H + 'px', transform:'none'});
    scrim.classList.add('on');
    const sc = r.width / b.W;
    await rwrap.animate([
      {transform:`translate(${r.left - b.L}px,${r.top - b.T}px) scale(${sc})`},
      {transform:`translate(${(r.left - b.L) * .25}px,${(r.top - b.T) * .2 - 30}px) scale(${.82 + sc * .1}) rotate(-2.5deg)`, offset:.45},
      {transform:'translate(0,-4px) rotate(.4deg) scale(1.01)', offset:.8},
      {transform:'none'}
    ], {duration:1100, easing:'cubic-bezier(.3,.7,.2,1)'}).finished;
  }
  // the writing area always shows whole lines, so text never looks cut in half when it scrolls
  function fitLines(){
    msg.style.height = ''; msg.style.flex = ''; msg.style.minHeight = '';
    const lh = parseFloat(getComputedStyle(msg).lineHeight) || 23, h = msg.clientHeight;
    if (h > lh * 2){ msg.style.flex = 'none'; msg.style.height = msg.style.minHeight = (Math.floor(h / lh) * lh) + 'px'; }
  }
  addEventListener('resize', () => {
    if (rwrap.classList.contains('loose') && !form.classList.contains('torn')){
      const b = bigRect(); Object.assign(rwrap.style, {left:b.L + 'px', top:b.T + 'px', width:b.W + 'px', height:b.H + 'px'}); fitLines();
      if (where === 'paper' && dove.classList.contains('perched')){ const p = paperPt(); D.x = p.x; D.y = p.y; render(); }
    }
  });

  printBtn.addEventListener('click', async () => {
    Sound.init();
    printBtn.classList.remove('on');
    await printLetter();
    if (matchMedia('(pointer:fine)').matches) (from.value.trim() ? msg : from).focus({preventScroll:true});
    if (!sendBtn.disabled) say("Write from the heart. I'll wait right here.", 3600);
    live.textContent = 'Your letter is ready. Write your message, then tear and send.';
  });

  function resetReceipt(){
    feed.appendChild(rwrap);
    rwrap.classList.remove('loose', 'show');
    rwrap.removeAttribute('style');
    scrim.classList.remove('on');
    rwrap.getAnimations().forEach(a => a.cancel());
    form.classList.remove('torn');
    sendBtn.disabled = false;
    checkLetter();
  }

  async function tearAndCarry(){
    const r = rwrap.getBoundingClientRect();
    if (reduce){
      await rwrap.animate([{opacity:1},{opacity:0}], {duration:250, fill:'forwards'}).finished;
      rwrap.classList.remove('show'); return;
    }
    Sound.tear();
    scrim.classList.remove('on');
    say("Hold tight, I've got it!", 1700);
    document.body.appendChild(rwrap);
    rwrap.classList.add('loose');
    Object.assign(rwrap.style, {left:r.left + 'px', top:r.top + 'px', width:r.width + 'px', height:r.height + 'px'});
    form.classList.add('torn');
    // the dove hops off as the paper is torn away
    await Promise.all([
      dip(4, 140).then(() => flyTo(D.x + 30 * D.face, D.y - 64, 620, -30)),
      rwrap.animate([{transform:'none'}, {transform:'translateY(18px)'}], {duration:340, easing:'cubic-bezier(.2,1.4,.4,1)', fill:'forwards'}).finished
    ]);
    // the letter rolls up from the bottom edge, gathering into a scroll that gets thicker as it climbs
    const pr = rwrap.getBoundingClientRect();
    const PW = pr.width, PH = pr.height, PT = pr.top, PL = pr.left, rollMs = 1400;
    scroll.classList.add('rolling'); scroll.style.display = 'block';
    Sound.rustle && Sound.rustle(rollMs / 1000);
    const hover = flyTo(D.x - 10 * D.face, D.y + 6, rollMs, -14);
    let lastD = 12, lastEdge = PT + PH;
    await new Promise(res => {
      const t0 = performance.now();
      (function step(now){
        const t = Math.min(1, (now - t0) / rollMs);
        const p = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const d = 12 + 24 * Math.sqrt(p);                    // thickness grows with the paper rolled in
        const edge = PT + PH * (1 - p);                      // where the flat paper meets the roll
        rwrap.style.clipPath = `inset(0 -30px ${(Math.max(0, PH * p - d * .35) / PH * 100).toFixed(2)}% -30px)`;
        Object.assign(scroll.style, {width:PW + 'px', height:d + 'px', transform:`translate(${PL}px,${edge - d * .65}px)`});
        lastD = d; lastEdge = edge;
        t < 1 ? requestAnimationFrame(step) : res();
      })(t0);
    });
    await hover;
    rwrap.classList.remove('show'); rwrap.style.clipPath = '';
    // the thread is tied round the middle
    scroll.classList.remove('rolling');
    await scroll.animate([{transform:`translate(${PL}px,${lastEdge - lastD * .65}px) scale(1)`},
                          {transform:`translate(${PL}px,${lastEdge - lastD * .65}px) scale(1.04,.9)`, offset:.4},
                          {transform:`translate(${PL}px,${lastEdge - lastD * .65}px) scale(1)`}], {duration:260}).finished;

    // ...then it tightens into a hand-sized scroll for the dove to carry
    const cx = PL + PW / 2, cy = Math.max(innerHeight * .2, lastEdge - lastD * .65 - 6);   // tightens where it finished rolling
    const sw = Math.round(Math.min(150, Math.max(112, PW * .5))), sh = 30;
    const sa = scroll.animate([
      {width:PW + 'px', height:lastD + 'px', transform:`translate(${PL}px,${lastEdge - lastD * .65}px)`},
      {width:sw + 'px', height:sh + 'px', transform:`translate(${cx - sw / 2}px,${cy + 6}px) rotate(-6deg)`}
    ], {duration:650, easing:'cubic-bezier(.22,.8,.24,1)', fill:'forwards'});
    // the dove swoops down while the letter is still rolling, and catches it
    await Promise.all([sa.finished, sleep(150).then(() => flyTo(cx, cy + 4, 1050, -100, true))]);
    mode('flare');
    // the dove grips the scroll; from now on the scroll hangs from its feet
    Object.assign(scroll.style, {width:sw + 'px', height:sh + 'px'});
    carry = {sw}; bird.setCarry(true); sa.cancel(); render();
    hearts(D.x, D.y - size().h * .5);
    await sleep(320);
    scroll.style.transformOrigin = (sw / 2) + 'px 0px';
    await flyOverVillage();
    carry = null; bird.setCarry(false); scroll.style.display = 'none'; scroll.removeAttribute('style');
    hush(); mode('perch'); dove.style.visibility = 'hidden'; D.scale = 1;
    where = 'away';
  }

  // map a point of the village painting (viewBox 1600 x 1000) to the screen
  function vpt(x, y){             // a point of the village painting (1672 x 941) on screen, kept inside the view
    const r = document.querySelector('.vimg').getBoundingClientRect();
    return {x:Math.max(40, Math.min(innerWidth - 40, r.left + x * r.width / 1672)), y:Math.max(60, Math.min(innerHeight - 40, r.top + y * r.height / 941))};
  }
  async function flyOverVillage(){
    // up past the booth, over the gulmohar branch, and away into the sky
    await flyPath([
      {x:D.x + 60, y:D.y - innerHeight * .12},
      {x:innerWidth * .6, y:innerHeight * .3},
      {x:innerWidth * .82, y:innerHeight * .12},
      {x:innerWidth + 200, y:-170}
    ], 3000, {toScale:1});            // stays full size the whole way
  }

  function showNote(title, text, buttons){
    $('#noteTitle').textContent = title;
    $('#noteText').textContent = text;
    const btns = $('#noteBtns'); btns.innerHTML = '';
    buttons.forEach(b => {
      const el = document.createElement(b.href ? 'a' : 'button');
      el.className = 'btn' + (b.ghost ? ' ghost' : '');
      el.textContent = b.label;
      if (b.href) el.href = b.href; else el.type = 'button';
      if (b.onClick) el.addEventListener('click', b.onClick);
      btns.appendChild(el);
    });
    note.classList.add('show');
    if (!reduce) note.animate([{transform:'translate(-50%,-50%) scale(.85) rotate(-3deg)', opacity:0},{transform:'translate(-50%,-50%) rotate(.8deg)', opacity:1}], {duration:500, easing:'cubic-bezier(.34,1.56,.64,1)'});
    live.textContent = title + ' ' + text;
  }
  async function again(keepText){
    note.classList.remove('show');
    if (!keepText){ msg.value = ''; from.value = ''; checkLetter(); }
    hush();
    resetReceipt();
    await arrive();
    printBtn.classList.add('on');
  }

  /* ---------------- the dove talks ---------------- */
  const bubble = document.createElement('div'); bubble.className = 'bubble'; bubble.setAttribute('aria-hidden', 'true'); document.body.appendChild(bubble);
  let sayTimer = 0;
  function placeBubble(){
    const {w, h} = size(), bw = bubble.offsetWidth, bh = bubble.offsetHeight;
    const headX = D.x + (D.face > 0 ? .32 : -.32) * w, top = D.y - h * .78 - bh - 8;
    if (top >= 56){
      bubble.classList.remove('side');
      const left = Math.max(10, Math.min(innerWidth - bw - 10, headX - bw * .7));
      bubble.style.setProperty('--tail', Math.max(14, Math.min(bw - 14, headX - left)) + 'px');
      bubble.style.left = left + 'px'; bubble.style.top = top + 'px';
    } else {
      // no room above the dove: speak from beside its head
      bubble.classList.add('side');
      let left = D.x - w * .5 - bw - 4;
      const right = D.face > 0 && left < 10;          // no room on the left: speak from the right of its head
      bubble.classList.toggle('r', right);
      if (right) left = Math.min(innerWidth - bw - 10, D.x + w * .48 + 6);
      left = Math.max(10, left);
      bubble.style.left = left + 'px'; bubble.style.top = Math.max(52, D.y - h * .62 - bh / 2) + 'px';
    }
  }
  function say(text, ms = 3200){
    if (dove.style.visibility === 'hidden') return;
    bubble.textContent = text; placeBubble(); bubble.classList.add('on');
    live.textContent = text;
    clearTimeout(sayTimer); sayTimer = setTimeout(hush, ms);
  }
  function hush(){ bubble.classList.remove('on'); }
  function hearts(x, y){
    for (let i = 0; i < 7; i++){
      const el = document.createElement('span'); el.className = 'heart'; el.textContent = '♥';
      el.style.fontSize = (12 + Math.random() * 14) + 'px'; document.body.appendChild(el);
      const dx = (Math.random() - .5) * 120, dy = -70 - Math.random() * 90;
      el.animate([
        {transform:`translate(${x}px,${y}px) scale(.4)`, opacity:0},
        {transform:`translate(${x + dx * .4}px,${y + dy * .4}px) scale(1)`, opacity:1, offset:.3},
        {transform:`translate(${x + dx}px,${y + dy}px) scale(.8) rotate(${dx / 4}deg)`, opacity:0}
      ], {duration:1300 + Math.random() * 600, delay:i * 70, easing:'cubic-bezier(.2,.7,.3,1)', fill:'both'}).finished.then(() => el.remove());
    }
  }

  /* ---------------- the letter must say who it's from ---------------- */
  const EMAIL = /[^\s@<>()"',;:]+@[^\s@<>()"',;:]+\.[a-z]{2,}/i;
  function findPhone(t){
    const m = t.match(/\+?\d[\d\s().-]{8,}\d/g) || [];
    const hit = m.find(x => { const n = x.replace(/\D/g, '').length; return n >= 10 && n <= 13; });
    return hit ? hit.trim() : null;
  }
  function contactOf(t){
    const e = (t.match(EMAIL) || [])[0];
    if (e) return {email:e, label:e};
    const ph = findPhone(t);
    return ph ? {phone:ph, label:ph} : null;
  }
  let hadContact = false;
  // The reply address comes from the "From" line at the top; an email or phone written inside the letter still counts.
  function checkLetter(){
    const t = msg.value, typed = from.value.trim();
    const c = contactOf(typed) || contactOf(t);
    const body = (c && !contactOf(typed) ? t.replace(c.label, '') : t).replace(/\s+/g, ' ').trim();
    const ok = !!c && body.length >= 10;
    addr.classList.toggle('ok', !!c);
    addr.classList.toggle('bad', !!typed && !c);
    addr.querySelector('.stampo').textContent = c ? '✓' : '?';
    const tip = document.getElementById('addrText');
    if (tip) tip.textContent = c ? 'got it, I\'ll write back here' : (typed ? 'not an email or phone yet' : 'so I can write back to you');
    if (c && !hadContact && where !== 'away') say('Perfect! Now she knows where to write back.', 2600);
    hadContact = !!c;
    sendBtn.classList.toggle('wait', !ok);
    return {ok, c, body, typed};
  }
  from.addEventListener('input', checkLetter);
  // Enter on the From line moves on to the letter instead of sending it
  from.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing){ e.preventDefault(); msg.focus(); } });
  msg.addEventListener('input', checkLetter);
  // keep the scrolled text aligned to whole lines while typing
  msg.addEventListener('input', () => requestAnimationFrame(() => {
    const lh = parseFloat(getComputedStyle(msg).lineHeight) || 23;
    msg.scrollTop = Math.min(msg.scrollHeight - msg.clientHeight, Math.ceil(msg.scrollTop / lh - .01) * lh);
  }));
  function nope(text, field){
    form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
    addr.classList.remove('nudge'); void addr.offsetWidth; addr.classList.add('nudge');
    addr.scrollIntoView({block:'nearest', behavior:'smooth'});
    say(text, 4200);
    (field || msg).focus({preventScroll:true});
  }

  /* ---------------- send ---------------- */
  // The button works on click as well as on submit: some preview frames block form submission.
  sendBtn.addEventListener('click', e => { e.preventDefault(); handleSend(); });
  // Enter tears and sends; Shift + Enter adds a new line. On phones Enter stays a new line, since the keyboard has no Shift + Enter.
  msg.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing || matchMedia('(pointer:coarse)').matches) return;
    e.preventDefault(); handleSend();
  });
  form.addEventListener('submit', e => { e.preventDefault(); handleSend(); });
  async function handleSend(){
    if (form.elements._honey.value) return;
    if (sendBtn.disabled) return;
    const text = msg.value.trim();
    const {ok, c, typed} = checkLetter();
    if (!text) return nope("An empty letter? Even I can't carry nothing! Write her a few words.");
    if (!c && typed) return nope("Hmm, that doesn't look like an email or phone number. Check the From line at the top?", from);
    if (!c) return nope('Wait! Where should she write back? Add your email or phone on the From line at the top.', from);
    if (!ok) return nope("A little more, please! Tell her what it's about.");

    Sound.init();
    sendBtn.disabled = true;

    const payload = {message:text, contact:c.label, _subject:'🕊️ A new chitthi from your portfolio', _template:'table', _captcha:'false'};
    if (c.email) payload.email = c.email;      // lets you hit Reply in Gmail
    // With the Google Apps Script mailer set up (js/config.js → appsScriptUrl), it sends you the letter
    // and the visitor their secret chit. Without it, FormSubmit delivers the letter only.
    const MAILER = window.CHITTHI_CONFIG && window.CHITTHI_CONFIG.appsScriptUrl;
    const post = MAILER
      ? fetch(MAILER, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({message:text, contact:c.label, email:c.email || '', _honey:''})})
      : fetch(ENDPOINT, {method:'POST', headers:{'Content-Type':'application/json', 'Accept':'application/json'}, body:JSON.stringify(payload)});
    const request = Promise.race([
      post.then(r => r.json()).then(j => String(j.success) === 'true' ? true : Promise.reject(j)),
      sleep(20000).then(() => Promise.reject('timeout'))
    ]).then(() => true, () => false);

    await (window.__hop || Promise.resolve());     // let the pigeon finish landing on the letter first
    await tearAndCarry();
    const sent = await request;
    if (sent){
      showNote('Delivered with love!',
        `Your chitthi is on its way to my inbox. Thank you for writing, it really made my day. I'll reply to ${c.label} soon.`,
        [{label:'Write another', onClick:() => again(false)}]);
    } else {
      const mail = `mailto:${TO}?subject=${encodeURIComponent('A chitthi from your portfolio')}&body=${encodeURIComponent(text)}`;
      showNote('Oops, the dove got lost in a cloud.',
        "Your letter didn't reach me, but your words are safe. Try once more, or send them by email instead.",
        [{label:'Try again', onClick:() => again(true)}, {label:'Send by email', href:mail, ghost:true}]);
    }
  }

  addEventListener('resize', () => {
    if (!dove.classList.contains('perched') || where === 'away') return;
    const p = lidPt(); D.x = p.x; D.y = p.y; render(); if (bubble.classList.contains('on')) placeBubble();
  });
  addEventListener('scroll', () => { if (where === 'lid'){ const p = lidPt(); D.x = p.x; D.y = p.y; render(); } }, {passive:true});

  // now and then a gulmohar petal drifts down
  function petal(){
    if (document.body.classList.contains('flying') || document.hidden) return;
    const el = document.createElement('i'); el.className = 'petal';
    el.style.background = ['#e8461f', '#f05a24', '#d9361a', '#f2702e'][Math.random() * 4 | 0];
    document.body.appendChild(el);
    const x0 = innerWidth * (.45 + Math.random() * .5), y0 = innerHeight * (.1 + Math.random() * .3);
    const fall = innerHeight * .9 - y0, drift = -60 - Math.random() * 140, rot = 360 + Math.random() * 540;
    el.animate([
      {transform:`translate(${x0}px,${y0}px) rotate(0deg)`, opacity:0},
      {transform:`translate(${x0 + drift * .3 + 30}px,${y0 + fall * .3}px) rotate(${rot * .3}deg)`, opacity:1, offset:.15},
      {transform:`translate(${x0 + drift * .6 - 30}px,${y0 + fall * .65}px) rotate(${rot * .65}deg)`, opacity:1, offset:.6},
      {transform:`translate(${x0 + drift}px,${y0 + fall}px) rotate(${rot}deg)`, opacity:0}
    ], {duration:6000 + Math.random() * 3000, easing:'linear'}).finished.then(() => el.remove());
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(petal, 1700);

  // keep the booth on the wall: its bottom sits just above the floor line of the courtyard painting
  const court = document.querySelector('.court');
  function fitWall(){
    const W = court.clientWidth, H = Math.max(innerHeight, court.clientHeight);
    const sc = Math.max(W / 1672, H / 941), floor = (941 - 790) * sc;   // painting is 1672 x 941, floor line at y=790
    const top = parseFloat(getComputedStyle(document.querySelector('.scene')).paddingTop) || 150;
    const ground = Math.round(floor + 26);
    const bh = Math.round(Math.max(300, Math.min(400, innerHeight * .44)));      // variant B: a small booth
    document.documentElement.style.setProperty('--ground', ground + 'px');
    document.documentElement.style.setProperty('--bh', bh + 'px');
  }
  fitWall(); addEventListener('resize', () => { fitWall(); setK(); });

  const start = async () => { await sleep(300); await arrive(); printBtn.classList.add('on'); };
  document.readyState === 'complete' ? start() : addEventListener('load', start);
})();
