/* ==========================================================================
   MAIN — navigation between pages, theme toggle, the interactive demos
   (upload form, table, auction timeline, bid builder, Svastha modes) and
   small animations. Content you add regularly lives in content/, not here.
   ========================================================================== */
(function(){
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- theme ---------- */
  const root=document.documentElement;
  try{const t=localStorage.getItem('ss-theme'); if(t) root.setAttribute('data-theme',t);}catch(e){}
  $('#themeBtn').addEventListener('click',()=>{
    const cur=root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
    const next=cur==='dark'?'light':'dark';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('ss-theme',next);}catch(e){}
  });

  /* ---------- nav shadow ---------- */
  const nav=$('#nav');
  addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>8),{passive:true});

  /* ---------- router ---------- */
  const views=$$('.view'); const names=views.map(v=>v.dataset.view);
  function show(name,push){
    if(!names.includes(name)) name='home';
    const swap=()=>{
      views.forEach(v=>v.classList.toggle('active',v.dataset.view===name));
      $$('[data-navkey]').forEach(a=>a.toggleAttribute('aria-current',false));
      const key=name==='about'?'about':'home';
      const cur=$(`[data-navkey="${key}"]`); if(cur) cur.setAttribute('aria-current','page');
      window.scrollTo({top:0,behavior:'instant'});
      setupToc(name);
      {const t=$(`[data-view="${name}"]`).dataset.title||'';document.title = name==='home' ? t : t+' · Sinchana S';}
    };
    if(document.startViewTransition && !reduce) document.startViewTransition(swap); else swap();
    if(push && location.hash!=='#'+name){ history.pushState(null,'','#'+name); }
  }
  document.addEventListener('click',e=>{
    const g=e.target.closest('[data-go]'); if(g){e.preventDefault(); show(g.dataset.go,true); return;}
    const r=e.target.closest('a[data-route]'); if(r){e.preventDefault(); show(r.dataset.route,true);}
  });
  addEventListener('hashchange',()=>show(location.hash.slice(1)||'home'));
  addEventListener('popstate',()=>show(location.hash.slice(1)||'home'));

  /* ---------- TOC ---------- */
  let tocObs;
  function setupToc(name){
    if(tocObs) tocObs.disconnect();
    const view=$(`[data-view="${name}"]`); const toc=$('.toc',view); if(!toc) return;
    const secs=$$('.cs-sec',view);
    toc.innerHTML='<span class="mono" style="color:var(--ink-3);margin-bottom:10px">On this page</span>'+secs.map((s,i)=>`<button data-i="${i}">${s.dataset.toc}</button>`).join('');
    const btns=$$('button',toc);
    btns.forEach(b=>b.addEventListener('click',()=>secs[+b.dataset.i].scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})));
    btns[0]&&btns[0].classList.add('on');
    tocObs=new IntersectionObserver(ents=>{
      ents.forEach(en=>{ if(en.isIntersecting){ const i=secs.indexOf(en.target); btns.forEach((b,j)=>b.classList.toggle('on',i===j)); } });
    },{rootMargin:'-30% 0px -60% 0px'});
    secs.forEach(s=>tocObs.observe(s));
  }

  /* ---------- hero demo: conditional upload form ---------- */
  const products=[
    {id:'ms',name:'Merchant screening',fields:['group','action','file'],note:'Group, then action, then file. The order users already knew.'},
    {id:'rm',name:'Reputation monitoring',fields:['scan','file'],note:'Action only appears if ongoing monitoring is part of the scan.'},
    {id:'cd',name:'Change detection',fields:['auto','file'],auto:'Change detection list',note:'The product decides the file type. One less thing to get wrong.'},
    {id:'bd',name:'Brand detection',fields:['auto','file'],auto:'Brand detection list',note:'The product decides the file type. One less thing to get wrong.'},
    {id:'mcc',name:'MCC verification',fields:['auto','file'],auto:'MCC verification list',note:'The product decides the file type. One less thing to get wrong.'},
    {id:'ot',name:'Other',fields:['other','file'],note:'Free-text type, and notes become mandatory so analysts know what to do.'}
  ];
  const chipWrap=$('#productChips'); let curP=0, userTouched=false;
  products.forEach((p,i)=>{const b=document.createElement('button');b.className='chip';b.textContent=p.name;b.type='button';b.setAttribute('aria-pressed',i===0);b.addEventListener('click',()=>{userTouched=true;setProduct(i);});chipWrap.appendChild(b);});
  function scanNeedsAction(){const v=($('input[name="scan"]:checked')||{}).value; return v==='ongoing'||v==='both';}
  function setProduct(i){
    curP=i; const p=products[i];
    $$('.chip',chipWrap).forEach((c,j)=>c.setAttribute('aria-pressed',j===i));
    let on=new Set(p.fields);
    if(p.id==='rm' && scanNeedsAction()) on.add('action');
    $$('#demo .step').forEach(s=>s.classList.toggle('off',!on.has(s.dataset.f)));
    if(p.auto) $('#autoType').textContent=p.auto;
    // renumber visible steps
    const order=['group','scan','other','auto','action','file']; let n=0;
    const num={};order.forEach(f=>{ if(on.has(f)) num[f]=++n; });
    $('#actNum').textContent=num.action||2; $('#fileNum').textContent=num.file||3;
    $$('#demo .step[data-f="group"] .step-num, #demo .step[data-f="scan"] .step-num, #demo .step[data-f="other"] .step-num').forEach(e=>e.textContent=1);
    $('#actHint').textContent = p.id==='rm' ? 'shown for ongoing monitoring' : '';
    const fc = [...on].reduce((a,f)=>a+({other:2,auto:0}[f]??1),0)+1;
    $('#fieldCount').textContent = fc+' fields';
    $('#demoNote').textContent=p.note;
  }
  $$('input[name="scan"]').forEach(r=>r.addEventListener('change',()=>{userTouched=true;setProduct(curP);}));
  $$('#actSeg button').forEach(b=>b.addEventListener('click',()=>{userTouched=true;$$('#actSeg button').forEach(x=>x.setAttribute('aria-pressed',x===b));}));
  $('#demo').addEventListener('pointerdown',()=>userTouched=true);
  $('#demo').addEventListener('focusin',()=>userTouched=true);
  setProduct(0);
  // auto-cycle until someone touches it
  if(!reduce){
    let tick=0;
    const cyc=setInterval(()=>{
      if(userTouched){clearInterval(cyc);return;}
      if(!$('#v-home').classList.contains('active')) return;
      tick++;
      // on reputation monitoring, flip scan type halfway to show the conditional field appear
      if(curP===1 && tick%2===1 && !scanNeedsAction()){ $('#scan-o').checked=true; setProduct(1); return; }
      if(curP===1){ $('#scan-p').checked=true; }
      setProduct((curP+1)%products.length);
    },2600);
  }

  /* ---------- File Share table ---------- */
  const rowsData={
    Requests:[
      ['west-region-portfolio.csv','Merchant screening','Harbor Trust Bank','23 Nov, 09:42','Processing'],
      ['marketplace-q4-adds.xlsx','Merchant screening','Northbay Payments','23 Nov, 09:15','Received'],
      ['ongoing-watch-nov.csv','Reputation monitoring','Harbor Trust Bank','22 Nov, 17:03','Received'],
      ['mcc-check-batch-12.csv','MCC verification','Coastline Pay','22 Nov, 14:20','Processing'],
      ['chargeback-export.csv','Other','Northbay Payments','22 Nov, 11:08','Received']
    ],
    Reports:[
      ['harbor-west-results.pdf','Merchant screening','Harbor Trust Bank','23 Nov, 08:30','Delivered'],
      ['brand-scan-nov.pdf','Brand detection','Coastline Pay','22 Nov, 18:44','Delivered'],
      ['changes-week-47.xlsx','Change detection','Northbay Payments','22 Nov, 16:10','Delivered'],
      ['mcc-batch-11-results.pdf','MCC verification','Coastline Pay','21 Nov, 12:02','Draft'],
      ['reputation-oct-summary.pdf','Reputation monitoring','Harbor Trust Bank','21 Nov, 09:55','Delivered']
    ]
  };
  const TOTAL={Requests:19283,Reports:8412};
  let tbl='Requests', role='Client', page=1, per=15;
  const pillCls={Processing:'wait',Received:'ok',Delivered:'ok',Draft:'wait'};
  function renderTable(){
    const analyst=role==='Analyst';
    $$('#fsTable .col-org').forEach(e=>e.style.display=analyst?'':'none');
    $('#fsTable tbody').innerHTML=rowsData[tbl].map(r=>`<tr class="subrow"><td class="fname">${r[0]}</td><td>${r[1]}</td>${analyst?`<td>${r[2]}</td>`:''}<td class="tnum">${r[3]}</td><td><span class="pill ${pillCls[r[4]]}">${r[4]}</span></td><td><span class="act"><button type="button">Download</button>${analyst?'<button type="button">Notify client</button>':''}</span></td></tr>`).join('');
    const total=TOTAL[tbl], pages=Math.ceil(total/per);
    page=Math.min(Math.max(1,page),pages);
    $('#pgInput').value=page; $('#pgTotal').textContent='of '+pages.toLocaleString('en-IN');
    const a=(page-1)*per+1, b=Math.min(page*per,total);
    $('#countLabel').textContent=`Showing ${a.toLocaleString('en-IN')}–${b.toLocaleString('en-IN')} of ${total.toLocaleString('en-IN')} ${tbl.toLowerCase()}`;
    $('#pgPrev').disabled=page<=1; $('#pgNext').disabled=page>=pages;
  }
  function segBind(sel,cb){ $$(sel+' button').forEach(b=>b.addEventListener('click',()=>{ $$(sel+' button').forEach(x=>x.setAttribute('aria-pressed',x===b)); cb(b.textContent.trim()); })); }
  segBind('#rtSeg',v=>{tbl=v;page=1;renderTable();});
  segBind('#roleSeg',v=>{role=v;renderTable();});
  $('#pgPrev').addEventListener('click',()=>{page--;renderTable();});
  $('#pgNext').addEventListener('click',()=>{page++;renderTable();});
  $('#pgInput').addEventListener('change',e=>{const n=parseInt(e.target.value.replace(/\D/g,''),10); page=isNaN(n)?1:n; renderTable();});
  $('#pgInput').addEventListener('keydown',e=>{if(e.key==='Enter'){e.target.blur();}});
  $('#pgRows').addEventListener('change',e=>{per=+e.target.value;page=1;renderTable();});
  renderTable();

  /* ---------- Auction timeline ---------- */
  const bids=[ // start hour, end hour, kbps, type, bidder, amount
    [11.2,13.4,340,'l','Bidder Kestrel',420],[12.1,15.0,250,'c','Bidder Orion',610],[13.6,15.1,300,'l','Bidder Vega',380],
    [14.2,16.6,160,'c','Bidder Lyra',540],[14.8,16.0,90,'l','Bidder Kestrel',260],[15.4,16.4,210,'l','Bidder Atlas',300],
    [16.6,18.6,280,'l','Bidder Vega',470],[17.2,18.4,120,'c','Bidder Orion',350],[11.8,12.9,60,'l','Bidder Atlas',150]
  ];
  const fmtH=h=>{const hh=Math.floor(h), mm=Math.round((h-hh)*60); return String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0');};
  function drawTL(el,xel,lo,hi,opts){
    el.innerHTML=''; xel.innerHTML='';
    const span=hi-lo; const step= span>=8?1: span>=4?0.5: span>=2?0.25: 1/6;
    for(let t=Math.ceil(lo/step)*step; t<=hi+1e-6; t+=step){
      const x=(t-lo)/span*100;
      const g=document.createElement('div'); g.className='grid-v'; g.style.left=x+'%'; el.appendChild(g);
      const lab=document.createElement('span'); lab.style.left=x+'%'; lab.textContent=fmtH(t);
      if(span>=8 || Math.round((t-lo)/step)%(span>=4?2:1)===0 || span<=2) xel.appendChild(lab);
    }
    if(opts.yTicks){[0,100,200,300,400].forEach(v=>{const g=document.createElement('div');g.className='grid-h';g.style.bottom=(v/400*100)+'%';el.appendChild(g);});}
    bids.forEach((b,i)=>{
      const d=document.createElement('div'); d.className='bid '+b[3];
      const l=(b[0]-lo)/span*100, w=(b[1]-b[0])/span*100;
      d.style.left=l+'%'; d.style.width=w+'%'; d.style.bottom=`calc(${b[2]/400*100}% - 8px)`;
      if(opts.finished){
        d.tabIndex=0; d.setAttribute('aria-label',`${b[4]}, ${b[3]==='l'?'linear':'composite'}, ${fmtH(b[0])} to ${fmtH(b[1])}, ${b[2]} KBps, $${b[5]}`);
        const showTip=()=>{
          let tip=$('.tip',el.parentElement); if(!tip){tip=document.createElement('div');tip.className='tip';el.parentElement.appendChild(tip);}
          tip.innerHTML=`<b>${b[4]}</b> · ${b[3]==='l'?'Linear':'Composite'}<br>${fmtH(b[0])}–${fmtH(b[1])} · ${b[2]} KBps · $${b[5]}`;
          const r=d.getBoundingClientRect(), pr=el.parentElement.getBoundingClientRect();
          tip.style.opacity=1; tip.style.left=Math.max(0,Math.min(pr.width-tip.offsetWidth,(r.left-pr.left)+r.width/2-tip.offsetWidth/2))+'px';
          tip.style.top=(r.top-pr.top-tip.offsetHeight-10)+'px';
        };
        const hide=()=>{const tip=$('.tip',el.parentElement); if(tip) tip.style.opacity=0;};
        d.addEventListener('mouseenter',showTip); d.addEventListener('focus',showTip);
        d.addEventListener('mouseleave',hide); d.addEventListener('blur',hide);
      }
      el.appendChild(d);
    });
    if(opts.badTip){ // tooltip sitting on top of the bar it describes
      const b=bids[2]; const tip=document.createElement('div'); tip.className='tip ov';
      tip.innerHTML=`${b[4]}<br>$${b[5]} · ${fmtH(b[0])}`;
      tip.style.left=`calc(44px + ${(b[0]-lo)/span*100}% + 6px)`; tip.style.top=`calc(${(1-b[2]/400)*240}px - 14px)`;
      el.parentElement.appendChild(tip);
    }
  }
  drawTL($('#tlA'),$('#tlAx'),11,19,{badTip:true});
  let zoomH=8; const center=15;
  function drawB(){
    let lo=center-zoomH/2, hi=center+zoomH/2; if(lo<11){hi+=11-lo;lo=11;} if(hi>19){lo-=hi-19;hi=19;}
    drawTL($('#tlB'),$('#tlBx'),lo,hi,{finished:true,yTicks:true});
    $('#tlBy').innerHTML=[100,200,300,400].map(v=>`<span style="top:${(1-v/400)*100}%">${v}</span>`).join('');
  }
  drawB();
  $$('#zoom button').forEach(b=>b.addEventListener('click',()=>{ $$('#zoom button').forEach(x=>x.setAttribute('aria-pressed',x===b)); zoomH=+b.dataset.z; drawB(); }));
  $$('.tl-tabs button').forEach(t=>t.addEventListener('click',()=>{
    $$('.tl-tabs button').forEach(x=>x.setAttribute('aria-selected',x===t));
    $$('.tl-pane').forEach(p=>p.classList.toggle('on',p.dataset.pane===t.dataset.tl));
    if(t.dataset.tl==='finished') drawB();
  }));

  /* ---------- countdowns ---------- */
  const clocks=$$('[data-clock]').map(el=>({el,left:+el.dataset.clock}));
  const fmtC=s=>[Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(n=>String(n).padStart(2,'0')).join(':');
  let slotLeft=12;
  function renderSlot(){
    const slot=$('#slot');
    if(slotLeft<=0){ slot.innerHTML='<span style="display:flex;flex-direction:column;gap:6px"><span class="closed subrow">Closed</span><span class="caption">Closed on 23 Nov 2026, 19:00</span></span>'; }
    else slot.innerHTML=`<span class="clock">${fmtC(slotLeft)}</span>`;
  }
  renderSlot();
  setInterval(()=>{
    clocks.forEach(c=>{ if(c.el.closest('#slot')) return; c.left=Math.max(0,c.left-1); c.el.textContent=fmtC(c.left); });
    if(slotLeft>0 && $('#v-au').classList.contains('active')){ slotLeft--; renderSlot(); }
  },1000);
  $('#slotReset').addEventListener('click',()=>{slotLeft=12;renderSlot();});

  /* ---------- composite bid builder ---------- */
  let composite=true;
  const lim={'cb-len':[5,240],'cb-pay':[10,5000],'cb-amt':[10,100000],'cb-step':[1,240],'cb-rep':[1,12]};
  function val(id){const [a,b]=lim[id]; let n=parseInt(($('#'+id).value||'').replace(/\D/g,''),10); if(isNaN(n)) n=a; n=Math.min(b,Math.max(a,n)); return n;}
  function toMin(t){const [h,m]=(t||'14:00').split(':').map(Number); return h*60+m;}
  const fmtM=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
  function renderBid(){
    ['cb-len','cb-pay','cb-amt','cb-step','cb-rep'].forEach(id=>$('#'+id).value=val(id));
    const start=toMin($('#cb-start').value), len=val('cb-len'), pay=val('cb-pay'), amt=val('cb-amt');
    const step=val('cb-step'), rep=composite?val('cb-rep'):1;
    const rows=[]; for(let i=0;i<rep;i++){const s=start+i*(composite?step:0); rows.push([composite?`B121-${i+1}`:'B121',s,s+len]);}
    $('#cbRows').innerHTML=rows.map((r,i)=>`<tr class="subrow" style="animation-delay:${i*40}ms"><td class="fname">${r[0]}</td><td class="tnum">${fmtM(r[1])}–${fmtM(r[2])}</td><td class="tnum">${pay} MB</td><td class="tnum">$${amt.toLocaleString('en-IN')}</td></tr>`).join('');
    const late=rows.filter(r=>r[2]>19*60);
    $('#cbWarn').innerHTML= late.length? `<div class="warn"><span aria-hidden="true">!</span><span>${late.map(r=>r[0]).join(', ')} ${late.length>1?'end':'ends'} after the auction window closes at 19:00. Reduce the repeats or step length.</span></div>`:'';
    $('#cbAdd').disabled=!!late.length; $('#cbAdd').style.opacity=late.length?.4:1;
    $('#cbTotal').textContent=`${rows.length} binding ${rows.length>1?'bids':'bid'} · ${(pay*rows.length).toLocaleString('en-IN')} MB · $${(amt*rows.length).toLocaleString('en-IN')}`;
    $('#cbBadge').textContent=composite?'COMPOSITE':'LINEAR'; $('#cbBadge').className='pill '+(composite?'comp':'lin');
    $('#compFields').classList.toggle('off',!composite);
  }
  $$('[data-s]').forEach(b=>{ if(b.tagName!=='BUTTON') return; b.addEventListener('click',()=>{const id=b.dataset.s; $('#'+id).value=val(id)+(+b.dataset.d); renderBid();}); });
  ['cb-start','cb-len','cb-pay','cb-amt','cb-step','cb-rep'].forEach(id=>$('#'+id).addEventListener('change',renderBid));
  segBind('#bidType',v=>{composite=v==='Composite';renderBid();});
  $('#cbAdd').addEventListener('click',()=>{const b=$('#cbAdd'); b.textContent='Added ✓'; setTimeout(()=>b.textContent='Add bid',1400);});
  renderBid();

  /* ---------- Svastha modes ---------- */
  segBind('#modeSeg',v=>{
    const elder=v==='Elderly-first';
    $('#phone').classList.toggle('elder',elder);
    $$('#modeList dd').forEach(dd=>dd.textContent=elder?dd.dataset.e:dd.dataset.s);
  });


  /* ---------- cursor + sticker parallax ---------- */
  if(matchMedia('(pointer:fine)').matches && !reduce){
    const c=$('#cursor'); let x=0,y=0,cx=0,cy=0;
    addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;c.style.opacity=1;
      c.classList.toggle('big',!!e.target.closest('a,button,[data-go],.bid,input,select,textarea,label'));});
    document.addEventListener('pointerleave',()=>c.style.opacity=0);
    (function loop(){cx+=(x-cx)*.22;cy+=(y-cy)*.22;c.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%)`;requestAnimationFrame(loop);})();
    const hb=$('#heroBlock');
    hb.addEventListener('pointermove',e=>{const r=hb.getBoundingClientRect();const dx=(e.clientX-r.left)/r.width-.5, dy=(e.clientY-r.top)/r.height-.5;
      $$('.st',hb).forEach(s=>{const d=+s.dataset.depth;s.style.translate=`${dx*d}px ${dy*d}px`;});});
    $$('.pcard').forEach(card=>{
      card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();const dx=(e.clientX-r.left)/r.width-.5, dy=(e.clientY-r.top)/r.height-.5;
        card.style.transform=`perspective(1200px) rotateX(${-dy*3}deg) rotateY(${dx*4}deg) translateY(-3px)`;});
      card.addEventListener('pointerleave',()=>card.style.transform='');
    });
  }


  /* ---------- reels: drag + buttons ---------- */
  $$('.reel-wrap').forEach(w=>{
    const r=$('.reel',w);
    $$('.reel-btn',w).forEach(b=>b.addEventListener('click',()=>r.scrollBy({left:+b.dataset.dir*r.clientWidth*.8,behavior:reduce?'auto':'smooth'})));
    let down=false,sx=0,sl=0,moved=false;
    r.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl=r.scrollLeft;});
    addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>4){moved=true;r.classList.add('drag');}r.scrollLeft=sl-dx;});
    addEventListener('pointerup',()=>{if(!down)return;down=false;r.classList.remove('drag');});
    r.addEventListener('keydown',e=>{if(e.key==='ArrowRight')r.scrollBy({left:240});if(e.key==='ArrowLeft')r.scrollBy({left:-240});});
  });

  show(location.hash.slice(1)||'home');
})();
