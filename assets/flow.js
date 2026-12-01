// Section animations that follow the page's story: light travels down the page,
// the record falls, the window closes, the fibre is drawn, the link is joined.
// Everything is gated on .fx, so no-JS and reduced-motion visitors get the static page.
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const sol = !!$('.steps');
  root.classList.add('fx'); if (sol) root.classList.add('sol');

  const css = `
  .fx .hl{display:block;overflow:hidden;}
  .fx.sol .hl>span{display:block;transform:translateY(115%);transition:transform .9s cubic-bezier(.2,.65,.2,1);}
  .fx.sol.ready .hl>span{transform:none;}
  #flowprog{position:fixed;top:0;left:0;height:3px;width:100%;background:var(--goldfill,#F0C060);transform:scaleX(0);transform-origin:left;z-index:50;}

  /* light pulse along each main rule */
  .pulse{height:0;position:relative;}
  .pulse>span{position:absolute;left:0;right:0;top:-2px;height:2px;overflow:hidden;pointer-events:none;}
  .pulse i{position:absolute;top:0;left:0;height:2px;width:160px;opacity:0;
    background:linear-gradient(90deg,transparent,var(--goldfill,#F0C060) 70%,#fff);}
  .pulse.fin i{animation:fx-race 1.5s cubic-bezier(.45,0,.2,1) .25s 1 both;}
  @keyframes fx-race{0%{transform:translateX(-160px);opacity:1}85%{opacity:1}100%{transform:translateX(1200px);opacity:0}}

  /* 01 record chart: the newest record keeps pinging */
  #recchart .ping{fill:none;stroke:#A66A18;stroke-width:1.2;transform-box:fill-box;transform-origin:center;}
  .fx #recchart.in .ping{animation:fx-ping 2.4s ease-out 2s infinite;}
  @keyframes fx-ping{0%{transform:scale(1);opacity:.8}70%,100%{transform:scale(3.4);opacity:0}}

  /* 02 why now: a spine fills as you read down the timeline */
  .fx .tl{position:relative;}
  .fx .tl::before,.fx .tl::after{content:"";position:absolute;left:-14px;top:0;height:100%;width:1px;background:var(--hair);}
  .fx .tl::after{left:-14.5px;width:2px;background:var(--goldline,#A66A18);transform-origin:top;transform:scaleY(var(--p,0));}
  .fx .tlrow .yr{transition:color .5s ease;}
  .fx .tlrow.lit .yr{color:var(--brand);} .fx .tlrow.lit .yr.gold{color:var(--gold);}

  /* 03 the fibre: the cross-section draws itself, then the core lights up */
  .fx .xsec svg .draw{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.2s cubic-bezier(.6,0,.2,1);}
  .fx .xsec.fin svg .draw{stroke-dashoffset:0;}
  .fx .xsec svg .core,.fx .xsec svg .halo{opacity:0;transition:opacity .8s ease 1.5s;transform-box:fill-box;transform-origin:center;}
  .fx .xsec.fin svg .core,.fx .xsec.fin svg .halo{opacity:1;}
  .fx .xsec.fin svg .halo{animation:fx-spin 26s linear infinite;}
  .fx .xsec.fin svg .core{animation:fx-glow 2.6s ease-in-out 2.3s infinite;}
  @keyframes fx-spin{to{transform:rotate(360deg)}}
  @keyframes fx-glow{0%,100%{transform:scale(1)}50%{transform:scale(1.7)}}

  /* 04 one link: a line runs across each problem as it arrives */
  .fx .track{position:relative;}
  .fx .track::after{content:"";position:absolute;left:0;bottom:-1px;height:1px;width:100%;background:var(--brand);
    transform:scaleX(0);transform-origin:left;opacity:0;}
  .fx .track.fin::after{animation:fx-join 1.5s cubic-bezier(.6,0,.2,1) both;}
  .fx .track:nth-child(2).fin::after{animation-delay:.2s} .fx .track:nth-child(3).fin::after{animation-delay:.4s}
  @keyframes fx-join{0%{transform:scaleX(0);opacity:1}70%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}

  /* 05 beliefs: the claim lands first, the reason follows */
  .fx .creedrow h3 span{opacity:0;transition:opacity 1s ease .6s;}
  .fx .creedrow.fin h3 span{opacity:1;}

  /* Kao quote: written left to right, then the closing line is underlined */
  .fx .kao blockquote{clip-path:inset(0 100% 0 0);transition:opacity .75s,transform .75s,clip-path 1.7s cubic-bezier(.6,0,.2,1);}
  .fx .kao blockquote.fin{clip-path:inset(0 0 0 0);}
  .fx .kao blockquote em{background:linear-gradient(var(--goldfill,#F0C060),var(--goldfill,#F0C060)) no-repeat 0 96%/0% 5px;
    transition:background-size 1s ease 1.6s;-webkit-box-decoration-break:clone;box-decoration-break:clone;}
  .fx .kao blockquote.fin em{background-size:100% 5px;}

  /* contact + closing buttons arrive one after another */
  .fx .btns .btn,.fx.sol .close .btn{opacity:0;transform:translateY(12px);transition:opacity .6s ease,transform .6s ease,background .15s,color .15s,border-color .15s;}
  .fx .btns.fin .btn,.fx.sol .close.fin .btn{opacity:1;transform:none;}
  .fx .btns.fin .btn+.btn{transition-delay:.15s;}

  /* ---- solution pages ---- */
  .fx.sol .hero>div>p,.fx.sol .hero .cta,.fx.sol .hero .facts{opacity:0;transform:translateY(14px);transition:opacity .7s ease,transform .7s ease;}
  .fx.sol.ready .hero>div>p,.fx.sol.ready .hero .cta,.fx.sol.ready .hero .facts{opacity:1;transform:none;}
  .fx.sol.ready .hero>div>p{transition-delay:.45s} .fx.sol.ready .hero .cta{transition-delay:.6s} .fx.sol.ready .hero .facts{transition-delay:.75s}
  .fx.sol .hero>.frame{opacity:0;transform:perspective(1400px) rotateY(-9deg) translateX(28px);
    transition:opacity .9s ease .35s,transform 1.2s cubic-bezier(.2,.65,.2,1) .35s,box-shadow .2s;}
  .fx.sol.ready .hero>.frame{opacity:1;transform:none;}
  .fx.sol.ready .hero>a.frame:hover{transform:translateY(-3px);transition-delay:0s;}

  .fx .steps.rv{opacity:1;transform:none;} .fx .steps{position:relative;}
  .fx .steps::before{content:"";position:absolute;top:-1px;left:0;height:2px;width:100%;background:var(--goldline,#A66A18);
    transform:scaleX(0);transform-origin:left;transition:transform 1.5s cubic-bezier(.6,0,.2,1);}
  .fx .steps.fin::before{transform:scaleX(1);}
  .fx .steps a{opacity:0;transform:translateY(14px);transition:opacity .6s ease,transform .6s ease,background .15s;}
  .fx .steps.fin a{opacity:1;transform:none;}
  .fx .steps.fin a:nth-child(2){transition-delay:.3s,.3s,0s} .fx .steps.fin a:nth-child(3){transition-delay:.6s,.6s,0s} .fx .steps.fin a:nth-child(4){transition-delay:.9s,.9s,0s}

  .fx .tool.rv{opacity:1;transform:none;}
  .fx .tool .shot{opacity:0;transform:translateX(-28px);transition:opacity .8s ease,transform 1s cubic-bezier(.2,.65,.2,1),box-shadow .2s;}
  .fx .tool.flip .shot{transform:translateX(28px);}
  .fx .tool.fin .shot{opacity:1;transform:none;}
  .fx .tool.fin a.shot:hover{transform:translateY(-3px);}
  .fx .tool>div>*{opacity:0;transform:translateY(12px);transition:opacity .6s ease,transform .6s ease;}
  .fx .tool.fin>div>*{opacity:1;transform:none;}
  .fx .tool.fin>div>:nth-child(1){transition-delay:.15s} .fx .tool.fin>div>:nth-child(2){transition-delay:.23s}
  .fx .tool.fin>div>:nth-child(3){transition-delay:.31s} .fx .tool.fin>div>:nth-child(4){transition-delay:.39s}
  .fx .tool.fin>div>:nth-child(5){transition-delay:.5s}
  @media (max-width:900px){.fx .tool .shot,.fx .tool.flip .shot{transform:translateY(20px);} .fx.sol .hero>.frame{transform:translateY(20px);}}

  .fx .honest ul.rv{opacity:1;transform:none;}
  .fx .honest li{opacity:0;transform:translateX(16px);transition:opacity .6s ease,transform .6s ease;}
  .fx .honest ul.fin li{opacity:1;transform:none;}
  .fx .who.rv{opacity:1;transform:none;}
  .fx .who>div{opacity:0;transform:translateY(16px);transition:opacity .6s ease,transform .6s ease;}
  .fx .who.fin>div{opacity:1;transform:none;}
  .fx .who.fin>div:nth-child(2){transition-delay:.14s} .fx .who.fin>div:nth-child(3){transition-delay:.28s}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // one observer: add .fin the first time something scrolls into view
  // Position is measured directly (not IntersectionObserver): several targets start clipped or
  // scaled to zero area, which an observer never reports, and content must never stay hidden.
  let pending = [];
  const watch = (el, fn) => { if (!el) return; if (fn) el._onfin = fn; pending.push(el); };
  const seen = el => { const r = el.getBoundingClientRect(); return r.top < innerHeight*0.9; };   // also true for anything already scrolled past
  const sweep = () => {
    pending = pending.filter(el => { if (!seen(el)) return true;
      el.classList.add('fin'); if (el._onfin) el._onfin(); return false; });
    // same rule for the pages' own reveal targets, in case their observer is late
    for (const el of document.querySelectorAll('.rv:not(.in)')) if (seen(el)) el.classList.add('in');
  };
  let queued = false;
  const onMove = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; sweep(); }); };
  addEventListener('scroll', onMove, {passive: true}); addEventListener('resize', onMove);
  addEventListener('load', sweep); setTimeout(sweep, 60); setInterval(sweep, 500);

  // light pulse on every main rule
  $$('hr.rule:not(.thin)').forEach(hr => {
    const p = document.createElement('div'); p.className = 'pulse'; p.setAttribute('aria-hidden', 'true');
    p.innerHTML = '<span><i></i></span>'; hr.after(p); watch(hr, () => p.classList.add('fin'));
  });

  // section numbers tick up to their value
  $$('.secno b').forEach(b => {
    const n = parseInt(b.textContent, 10); if (!(n > 0) || !/^\d+$/.test(b.textContent.trim())) return;
    const pad = b.textContent.trim().length;
    watch(b, () => { const t0 = performance.now(); (function tick(now){
      const t = Math.min(1, (now - t0)/700);
      b.textContent = String(Math.round(n*t)).padStart(pad, '0'); if (t < 1) requestAnimationFrame(tick); })(t0); });
  });

  // third headline number: the exponent climbs 0 → 3
  const third = $$('.bignums .v')[2];
  if (third && third.querySelector('span')) { const sup = third.querySelector('span'), seq = ['⁰','¹','²','³'];
    if (sup.textContent === '³') watch(third, () => seq.forEach((c, i) => setTimeout(() => sup.textContent = c, i*330))); }

  // chart: ping ring on the newest record
  const chart = $('#recchart');
  if (chart) { const cs = $$('circle', chart), last = cs[cs.length - 1];
    if (last) { const ring = last.cloneNode(); ring.removeAttribute('fill'); ring.removeAttribute('stroke');
      ring.setAttribute('class', 'ping'); last.before(ring); } }

  // timeline spine follows the reader
  const tl = $('.tl');
  if (tl) { const rows = $$('.tlrow', tl);
    const upd = () => { const r = tl.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (innerHeight*0.62 - r.top) / Math.max(1, r.height)));
      tl.style.setProperty('--p', p.toFixed(3));
      rows.forEach(row => row.classList.toggle('lit', (row.offsetTop + row.offsetHeight*0.5) <= p*r.height + 1)); };
    addEventListener('scroll', upd, {passive: true}); addEventListener('resize', upd); upd(); }

  // cross-section: draw rings in order, then light the core
  const xsec = $('.xsec');
  if (xsec) { let i = 0;
    $$('svg circle', xsec).forEach(c => {
      if (c.getAttribute('stroke-dasharray')) { c.classList.add('halo'); return; }
      if (c.getAttribute('fill') && c.getAttribute('fill') !== 'none') { c.classList.add('core'); return; }
      const inherited = c.closest('g');
      if (c.getAttribute('fill') === 'none' || (inherited && inherited.getAttribute('fill') === 'none')) {
        c.setAttribute('pathLength', '1'); c.classList.add('draw'); c.style.transitionDelay = (i++ * 70) + 'ms'; }
    });
    watch(xsec); }

  $$('.track, .creedrow, .btns, .steps, .tool, .honest ul, .who, .close').forEach(el => watch(el));
  // the quote is clipped to nothing until it plays, so watch its container instead
  const bq = $('.kao blockquote');
  if (bq) watch(bq.parentElement, () => bq.classList.add('fin'));

  // solution pages: headline rises line by line, scroll progress hairline
  if (sol) {
    const h1 = $('.hero h1');
    if (h1 && !h1.querySelector('.hl')) {
      h1.innerHTML = h1.innerHTML.split(/<br\s*\/?>/i).map((l, i) =>
        `<span class="hl"><span style="transition-delay:${120 + i*140}ms">${l}</span></span>`).join('');
    }
    if (!$('#progress')) { const bar = document.createElement('div'); bar.id = 'flowprog'; bar.setAttribute('aria-hidden', 'true');
      document.body.prepend(bar);
      const prog = () => { const max = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? scrollY/max : 0})`; };
      addEventListener('scroll', prog, {passive: true}); prog(); }
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('ready')));
  }
})();
