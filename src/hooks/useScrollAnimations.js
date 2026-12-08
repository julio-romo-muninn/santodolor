import { useEffect } from 'react';

// Motor de animación portado íntegro del index.html original (IIFE basado en
// selectores). Corre una vez tras el montaje y limpia en unmount.
// Las libs (gsap, ScrollTrigger, lenis) se cargan con import() dinámico dentro
// del efecto: así el prerender SSR en Node nunca las evalúa, y no bloquean el
// primer render en el cliente.
export default function useScrollAnimations() {
  useEffect(() => {
    let cancelled = false;
    let dispose = () => {};
    Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')])
      .then(([gsapMod, stMod, lenisMod]) => {
        if (cancelled) return;
        dispose = runAnimations(gsapMod.default, stMod.ScrollTrigger, lenisMod.default);
      });
    return () => { cancelled = true; dispose(); };
  }, []);
}

function runAnimations(gsap, ScrollTrigger, Lenis) {
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var G = true;
    gsap.registerPlugin(ScrollTrigger);
    var css = getComputedStyle(document.documentElement);
    function tok(n){ return css.getPropertyValue(n).trim(); }

    /* ---------- seeded random ---------- */
    function rng(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }

    /* ---------- mezcal stains ---------- */
    function drawSplat(cv, color, seed){
      var d = Math.min(devicePixelRatio||1, 2), W = cv.clientWidth*d; if(!W) return;
      cv.width = cv.height = W; var c = cv.getContext('2d'), r = rng(seed), C = W/2, R = W*.25;
      c.fillStyle = color;
      // body: noisy blob
      c.beginPath();
      var n = 72, ph = r()*6;
      for (var i=0;i<=n;i++){ var a=i/n*Math.PI*2, k=1+.12*Math.sin(a*5+ph)+.08*Math.sin(a*11+ph*2)+(r()-.5)*.08;
        var x=C+Math.cos(a)*R*k, y=C+Math.sin(a)*R*k; i?c.lineTo(x,y):c.moveTo(x,y); }
      c.fill();
      // spikes
      for (var s=0;s<16;s++){ var a=r()*Math.PI*2, L=R*(1.15+r()*.75), w=R*(.05+r()*.09);
        c.beginPath(); c.moveTo(C+Math.cos(a+1.57)*w, C+Math.sin(a+1.57)*w);
        c.lineTo(C+Math.cos(a)*L, C+Math.sin(a)*L); c.lineTo(C+Math.cos(a-1.57)*w, C+Math.sin(a-1.57)*w); c.fill();
        c.beginPath(); c.arc(C+Math.cos(a)*L, C+Math.sin(a)*L, w*.55, 0, 7); c.fill(); }
      // satellite droplets
      for (var j=0;j<46;j++){ var a=r()*Math.PI*2, dist=R*(1.1+Math.pow(r(),.7)*.85), rr=W*(.003+Math.pow(r(),3)*.03);
        c.beginPath(); c.arc(C+Math.cos(a)*dist, C+Math.sin(a)*dist, rr, 0, 7); c.fill(); }
    }
    function drawRing(cv, color, seed){
      var d = Math.min(devicePixelRatio||1, 2), W = cv.clientWidth*d; if(!W) return;
      cv.width = cv.height = W; var c = cv.getContext('2d'), r = rng(seed), C = W/2, R = W*.36;
      c.strokeStyle = color; c.fillStyle = color; c.lineCap='round';
      for (var p=0;p<3;p++){ // three passes, slightly offset, like a copita set down twice
        var ox=(r()-.5)*W*.03, oy=(r()-.5)*W*.03;
        for (var i=0;i<120;i++){ var a0=i/120*Math.PI*2, a1=a0+Math.PI*2/120+.01;
          c.globalAlpha = .35 + .55*Math.pow(Math.abs(Math.sin(a0*1.5+p)),.6)*r();
          c.lineWidth = W*(.004+.012*Math.abs(Math.sin(a0*2+p*1.7)));
          c.beginPath(); c.arc(C+ox, C+oy, R*(1+(r()-.5)*.012), a0, a1); c.stroke(); } }
      c.globalAlpha = .85;
      for (var j=0;j<22;j++){ var a=r()*Math.PI*2, dist=R*(1.04+r()*.25);
        c.beginPath(); c.arc(C+Math.cos(a)*dist, C+Math.sin(a)*dist, W*(.003+Math.pow(r(),3)*.014), 0, 7); c.fill(); }
      c.globalAlpha = 1;
    }
    function paintStains(){
      document.querySelectorAll('.splat').forEach(function(el){
        var cv = el.querySelector('canvas'), seed = +el.dataset.seed||1;
        if (el.dataset.ring) drawRing(cv, tok('--grana'), seed);
        else drawSplat(cv, tok(el.dataset.color==='grana' ? '--grana' : '--tinta'), seed);
      });
    }

    /* ---------- agave field at dusk ---------- */
    function drawField(){
      var cv = document.getElementById('field'), d = Math.min(devicePixelRatio||1,2);
      if(!cv) return;
      var W = cv.clientWidth*d, H = cv.clientHeight*d; if(!W||!H) return;
      cv.width=W; cv.height=H; var c=cv.getContext('2d'), r=rng(42);
      var sky=c.createLinearGradient(0,0,0,H);
      sky.addColorStop(0,'#1a0508'); sky.addColorStop(.38,tok('--grana-night')); sky.addColorStop(.62,tok('--grana')); sky.addColorStop(.74,'#d0562f'); sky.addColorStop(.8,'#2a0a0d');
      c.fillStyle=sky; c.fillRect(0,0,W,H);
      var sun=c.createRadialGradient(W*.68,H*.72,0,W*.68,H*.72,W*.35);
      sun.addColorStop(0,'rgba(255,170,90,.55)'); sun.addColorStop(1,'rgba(255,120,60,0)');
      c.fillStyle=sun; c.fillRect(0,0,W,H);
      function hill(y0,amp,col,seed){ var rr=rng(seed); c.fillStyle=col; c.beginPath(); c.moveTo(0,H);
        for(var x=0;x<=W;x+=W/80){ c.lineTo(x, y0 + Math.sin(x/W*3.1+seed)*amp + Math.sin(x/W*9+seed*2)*amp*.3 + rr()*amp*.05); }
        c.lineTo(W,H); c.fill(); }
      hill(H*.70,H*.035,'#4a1218',3); hill(H*.75,H*.03,'#2e0b10',7);
      function agave(x,y,s,col){ c.fillStyle=col; var n=14;
        for(var i=0;i<n;i++){ var a=-Math.PI/2 + (i/(n-1)-.5)*Math.PI*1.05 + (r()-.5)*.12, L=s*(.65+r()*.45)*(1-.35*Math.abs(i/(n-1)-.5)*2*.6), w=s*.07;
          c.beginPath(); c.moveTo(x-w,y); c.quadraticCurveTo(x+Math.cos(a)*L*.5-w*.3, y+Math.sin(a)*L*.5, x+Math.cos(a)*L, y+Math.sin(a)*L); c.quadraticCurveTo(x+Math.cos(a)*L*.5+w*.3, y+Math.sin(a)*L*.5, x+w, y); c.fill(); } }
      // rows recede toward horizon
      var rows=7;
      for(var k=0;k<rows;k++){ var t=k/(rows-1), y=H*(.77+t*t*.3), s=H*(.03+t*t*.16), gap=s*1.5;
        var col = k<3 ? '#200609' : '#120305';
        for(var x=-gap*r(); x<W+gap; x+=gap*(.85+r()*.3)) agave(x, y+(r()-.5)*s*.1, s, col); }
      // one quiote (flowering stalk) on the ridge
      var qx=W*.8, qy=H*.745; c.strokeStyle='#120305'; c.lineWidth=Math.max(2,W*.0022);
      c.beginPath(); c.moveTo(qx,qy); c.quadraticCurveTo(qx+W*.006,qy-H*.2,qx-W*.004,qy-H*.4); c.stroke();
      c.fillStyle='#120305';
      for(var b=0;b<9;b++){ var by=qy-H*(.22+b*.02), bw=W*(.012+(b%3)*.004);
        c.beginPath(); c.ellipse(qx-W*.002+(b%2?bw:-bw)*.6, by, bw*.6, H*.006, b%2?.3:-.3, 0, 7); c.fill(); }
      agave(qx, qy, H*.07, '#120305');
    }

    /* ---------- gate ---------- */
    var gate=document.getElementById('gate'), seen=false;
    try{ seen = sessionStorage.getItem('sd-gate')==='1'; }catch(e){}
    if (seen) { if(gate) gate.classList.add('off'); } else { document.documentElement.style.overflow='hidden'; }
    var gateYes=document.getElementById('gate-yes');
    function onGateYes(){
      if(gate) gate.classList.add('off'); try{ sessionStorage.setItem('sd-gate','1'); }catch(e){}
      document.documentElement.style.overflow=''; intro();
    }
    if(gateYes) gateYes.addEventListener('click', onGateYes);

    /* ---------- smooth scroll ---------- */
    var lenis=null, tickerFn=null;
    if (Lenis && G && !reduce){
      lenis = new Lenis({ lerp:.09 });
      lenis.on('scroll', ScrollTrigger.update);
      tickerFn = function(t){ lenis.raf(t*1000); };
      gsap.ticker.add(tickerFn); gsap.ticker.lagSmoothing(0);
    }
    var anchors = Array.prototype.slice.call(document.querySelectorAll('a[href^="#"]'));
    function onAnchor(e){
      var a=e.currentTarget, id=a.getAttribute('href'); if(id.length<2) return; var t=document.querySelector(id); if(!t) return;
      e.preventDefault(); if(lenis) lenis.scrollTo(t,{duration:1.6}); else t.scrollIntoView({behavior: reduce?'auto':'smooth'});
    }
    anchors.forEach(function(a){ a.addEventListener('click', onAnchor); });

    /* ---------- menu ---------- */
    var burger=document.getElementById('burger'), menu=document.getElementById('menu');
    function setMenu(o){ if(!menu||!burger) return; menu.classList.toggle('open',o); document.body.classList.toggle('menu-open',o); burger.setAttribute('aria-expanded',o); burger.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú'); if(lenis) o?lenis.stop():lenis.start(); }
    function onBurger(){ setMenu(!menu.classList.contains('open')); }
    if(burger) burger.addEventListener('click', onBurger);
    var closers = menu ? Array.prototype.slice.call(menu.querySelectorAll('[data-close]')) : [];
    function onClose(){ setMenu(false); }
    closers.forEach(function(a){ a.addEventListener('click', onClose); });
    function onKey(e){ if(e.key==='Escape') setMenu(false); }
    document.addEventListener('keydown', onKey);

    /* ---------- intro ---------- */
    var introDone=false;
    function intro(){
      if(introDone||!G||reduce) return; introDone=true;
      var tl=gsap.timeline({defaults:{ease:'expo.out'}});
      tl.from('.hero h1 .ln>span',{yPercent:105,duration:1.5,stagger:.12})
        .from('#stage-inner',{y:-innerHeight*0.9,rotation:-40,duration:1.8,ease:'power3.out'},'-=1.2')
        .from('.hero .tag, .hero .cue, .hero .stamp, .nav',{opacity:0,y:12,duration:1,stagger:.08},'-=1');
    }

    /* ---------- choreography (desktop only) ---------- */
    var STATES = {
      hero:     {x:0,  y:3,   r:24, s:1.1,  o:1},
      reserva:  {x:0,  y:0,   r:0,  s:1,    o:1},
      final:    {x:0,  y:-9,  r:0,  s:.92,  o:1},
      notas:    {x:0,  y:2,   r:-5, s:.9,   o:1},
      coleccion:{x:0,  y:2,   r:0,  s:1,    o:1},
      lineup:   {x:0,  y:-55, r:0,  s:.55,  o:0}
    };
    function px(st){ return { x:st.x*innerWidth/100, y:st.y*innerHeight/100, rotation:st.r, scale:st.s, autoAlpha:st.o }; }

    var mm = null;
    if (G){
      gsap.to('#rail',{scaleY:1,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:true}});
      mm = gsap.matchMedia();
      mm.add({desk:'(min-width:761px)', motion:'(prefers-reduced-motion: no-preference)'}, function(ctx){
        if(!ctx.conditions.desk) return;
        var stage='#stage', imgs=gsap.utils.toArray('#stage img');
        gsap.set(stage, px(STATES.hero));

        // collection: pin and swap bottle + spread (created first so later triggers include its pin spacing)
        var col=document.getElementById('coleccion'); col.classList.add('pin-mode');
        var pieces=gsap.utils.toArray('.piece'), dots=gsap.utils.toArray('#dots i');
        gsap.set(pieces,{autoAlpha:0}); gsap.set(pieces[0],{autoAlpha:1});
        var keyed={}; imgs.forEach(function(im){ keyed[im.dataset.k]=im; });
        var tl=gsap.timeline({ scrollTrigger:{ trigger:'#frame', start:'top top', end:'+='+(innerHeight*3), pin:true, scrub:1, invalidateOnRefresh:true,
          onUpdate:function(st){ var k=Math.min(3,Math.floor(st.progress*4)); dots.forEach(function(d,i){ d.classList.toggle('on',i===k); }); } } });
        for (var p=1;p<pieces.length;p++){
          var prev=pieces[p-1], cur=pieces[p], pk=keyed[prev.dataset.k], ck=keyed[cur.dataset.k];
          tl.to(prev.querySelector('.name'),{yPercent:-60,autoAlpha:0,duration:.5},p)
            .to(prev,{autoAlpha:0,duration:.5},p)
            .to('#stage-inner',{rotationY:90,duration:.25,ease:'power2.in'},p)
            .set(pk,{opacity:0},p+.25).set(ck,{opacity:1},p+.25)
            .to('#stage-inner',{rotationY:0,duration:.25,ease:'power2.out'},p+.25)
            .fromTo(cur,{autoAlpha:0},{autoAlpha:1,duration:.5},p+.2)
            .fromTo(cur.querySelector('.name'),{yPercent:60,autoAlpha:0},{yPercent:0,autoAlpha:1,duration:.6},p+.2);
        }
        tl.to({}, {duration:.6});

        // the bottle's journey: one paused timeline whose time is the scroll position in px
        var segs=[['hero','reserva','#espadin','top top'],['reserva','final','.final','top top'],['final','notas','#notas','top top'],
                  ['notas','coleccion','#coleccion','top top'],['coleccion','lineup','#piezas','top 35%']];
        var marks=segs.map(function(s){ return ScrollTrigger.create({trigger:s[2],start:'top bottom',end:s[3]}); });
        var master=null;
        function build(){
          if(master) master.kill();
          master=gsap.timeline({paused:true});
          master.set(stage, px(STATES.hero), 0);
          segs.forEach(function(s,i){ var m=marks[i];
            master.fromTo(stage, px(STATES[s[0]]), Object.assign(px(STATES[s[1]]),{ease:'power1.inOut',immediateRender:false,duration:Math.max(1,m.end-m.start)}), m.start); });
          master.time(window.scrollY);
        }
        function follow(){ if(master) gsap.to(master,{time:window.scrollY,duration:.5,ease:'power3.out',overwrite:true}); }
        ScrollTrigger.addEventListener('refresh', build);
        var drive=ScrollTrigger.create({start:0,end:'max',onUpdate:follow});
        build();

        // stains bloom
        gsap.utils.toArray('.splat').forEach(function(el,i){
          gsap.fromTo(el,{scale:.2,rotation:-30+i*15,autoAlpha:0},{scale:1,rotation:0,autoAlpha:1,ease:'back.out(1.6)',
            scrollTrigger:{trigger:'#notas',start:'top '+(70-i*8)+'%',end:'top '+(30-i*8)+'%',scrub:1}});
        });

        // giant type drifts
        gsap.fromTo('.final .big',{xPercent:8},{xPercent:-8,ease:'none',scrollTrigger:{trigger:'.final',start:'top bottom',end:'bottom top',scrub:true}});
        gsap.fromTo('.footer .mega',{xPercent:10},{xPercent:-6,ease:'none',scrollTrigger:{trigger:'.footer',start:'top bottom',end:'bottom bottom',scrub:true}});

        return function(){ ScrollTrigger.removeEventListener('refresh', build); if(master) master.kill(); col.classList.remove('pin-mode'); gsap.set(pieces,{clearProps:'all'}); imgs.forEach(function(im,i){ im.style.opacity=''; }); };
      });

      // reveals everywhere (start visible, animate from offset)
      if(!reduce){
        gsap.utils.toArray('.reserva .l > *, .reserva .facts li, .final .r > *, .final figure, .lineup .head > *, .row li, .mesa .r > *, .mesa figure, .campo .t > *').forEach(function(el){
          gsap.from(el,{y:40,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}});
        });
        gsap.fromTo('#field',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'#campo',start:'top bottom',end:'bottom top',scrub:true}});
      }
    }

    /* ---------- paint + resize ---------- */
    function paint(){ paintStains(); drawField(); }
    paint();
    var rt; function onResize(){ clearTimeout(rt); rt=setTimeout(paint,200); }
    addEventListener('resize', onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ if(G) ScrollTrigger.refresh(); });
    function onLoad(){ if(G) ScrollTrigger.refresh(); }
    addEventListener('load', onLoad);
    if (seen) intro();

    /* ---------- list form + copy ---------- */
    var listForm=document.getElementById('list-form');
    function onSubmit(e){
      e.preventDefault(); var v=document.getElementById('list-email').value.trim(), ok=document.getElementById('list-ok');
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){ ok.textContent='Escribe un correo válido, por ejemplo nombre@dominio.com.'; return; }
      ok.textContent='Registro de prueba: este formulario aún no está conectado a un servicio de correo.';
    }
    if(listForm) listForm.addEventListener('submit', onSubmit);
    var cp=document.getElementById('copy-mail');
    function onCopy(){
      function sel(){ var r=document.createRange(); r.selectNodeContents(cp.previousElementSibling); var s=getSelection(); s.removeAllRanges(); s.addRange(r); }
      try{ navigator.clipboard.writeText('hola@santodolor.com').then(function(){ cp.textContent='Copiado'; setTimeout(function(){cp.textContent='Copiar';},1600); }, sel); }catch(e){ sel(); }
    }
    if(cp) cp.addEventListener('click', onCopy);

    /* ---------- cleanup ---------- */
    return function cleanup(){
      ScrollTrigger.getAll().forEach(function(t){ t.kill(); });
      if (mm) mm.revert();
      if (lenis){ if(tickerFn) gsap.ticker.remove(tickerFn); lenis.destroy(); }
      removeEventListener('resize', onResize);
      removeEventListener('load', onLoad);
      document.removeEventListener('keydown', onKey);
      if(gateYes) gateYes.removeEventListener('click', onGateYes);
      if(burger) burger.removeEventListener('click', onBurger);
      anchors.forEach(function(a){ a.removeEventListener('click', onAnchor); });
      closers.forEach(function(a){ a.removeEventListener('click', onClose); });
      if(listForm) listForm.removeEventListener('submit', onSubmit);
      if(cp) cp.removeEventListener('click', onCopy);
      clearTimeout(rt);
      document.documentElement.style.overflow='';
    };
}
