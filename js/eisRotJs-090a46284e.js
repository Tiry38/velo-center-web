
/* Diagnose (Tiry 15.11.2026): nur mit ?diag in der Adresse – zeigt, was das Gerät meldet (Bewegung reduzieren, laufende Animationen) */
if(/[?&]diag\b/.test(location.search))addEventListener('load',()=>setTimeout(()=>{const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,an=document.getAnimations?document.getAnimations().filter(a=>a.playState==='running').length:-1,
 d=document.createElement('div');d.setAttribute('style','position:fixed;z-index:99999;left:12px;right:12px;top:12px;padding:16px 18px;border-radius:22px;background:rgba(16,17,24,.94);color:#fff;font:600 15px/1.5 system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.5)');
 d.innerHTML='<b style="font-size:17px">Diagnose</b><br>Bewegung reduzieren: <b style="color:'+(rm?'#FF5466':'#4ADE80')+'">'+(rm?'AN – Gerät will keine Animationen':'AUS')+'</b><br>Laufende Animationen: <b>'+an+'</b><br>Bildschirm: '+innerWidth+' × '+innerHeight+' · Pixel '+devicePixelRatio+'<br><small style="opacity:.7">'+navigator.userAgent.replace(/[<>&]/g,'')+'</small>';
 d.addEventListener('click',()=>d.remove());document.body.appendChild(d)},2500));
(function(){const n=document.getElementById('nav');if(!n)return;
const NS='http://www.w3.org/2000/svg';const sv=document.createElementNS(NS,'svg');sv.setAttribute('width','0');sv.setAttribute('height','0');sv.style.position='absolute';
sv.innerHTML='<filter id="lqf" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="7" result="t"/><feGaussianBlur in="t" stdDeviation="2" result="b"/><feDisplacementMap in="SourceGraphic" in2="b" scale="8" xChannelSelector="R" yChannelSelector="G"/></filter>';document.body.appendChild(sv);
const lq=document.createElement('span');lq.className='lq';const la=document.createElement('span');la.className='lqa';[lq,la].forEach(e=>e.setAttribute('aria-hidden','true'));n.prepend(la,lq);
// Feder je Kante: Linse dehnt sich beim Gleiten wie ein Tropfen
const S={l:0,r:0,vl:0,vr:0,tl:0,tr:0,run:0};const A={l:0,r:0,vl:0,vr:0,tl:0,tr:0,run:0};
function step(o,el){const dt=1/60;let moving=false;for(const k of ['l','r']){const kk=(o['t'+k]>o[k])===(k==='r')?260:120;const c=2*Math.sqrt(kk)*.62;const f=kk*(o['t'+k]-o[k])-c*o['v'+k];o['v'+k]+=f*dt;o[k]+=o['v'+k]*dt;if(Math.abs(o['t'+k]-o[k])>.2||Math.abs(o['v'+k])>.2)moving=true}
 el.style.left=o.l+'px';el.style.width=Math.max(10,o.r-o.l)+'px';if(moving)o.run=requestAnimationFrame(()=>step(o,el));else o.run=0}
function aim(o,el,a,jump){o.tl=a.offsetLeft;o.tr=a.offsetLeft+a.offsetWidth;if(jump){o.l=o.tl;o.r=o.tr;o.vl=o.vr=0;el.style.left=o.l+'px';el.style.width=(o.r-o.l)+'px';return}if(!o.run)o.run=requestAnimationFrame(()=>step(o,el))}
let first=true;n.querySelectorAll('a[data-r]').forEach(a=>a.addEventListener('pointerenter',()=>{aim(S,lq,a,!lq.classList.contains('on'));lq.classList.add('on')}));
n.addEventListener('pointerleave',()=>lq.classList.remove('on'));
function act(){const a=n.querySelector('a.on');la.style.opacity=a?'1':'0';if(a){aim(A,la,a,first);first=false}}
new MutationObserver(act).observe(n,{subtree:true,attributes:true,attributeFilter:['class']});if(window.ResizeObserver)new ResizeObserver(()=>{first=true;act()}).observe(n);act();
if(typeof hdrFit==='function')setTimeout(hdrFit,60)})();

(function(){const m=document.querySelector('main');if(m&&!m.querySelector('.erl')){const d=document.createElement('div');d.className='erl';d.setAttribute('aria-hidden','true');d.innerHTML='<i class="erg"></i><span class="errw"><i class="erh"></i><i class="err"></i><i class="erx"></i></span>';m.prepend(d)}
/* Rote Fläche auf der Startseite beginnt genau in der Mitte des Laufbands (beide Bänder sind dort zentriert und decken die Kante immer ab).
   Vorher fester Abstand → auf Handy/Tablet Lücke zwischen Laufband und Rot (Tiry 15.11.2026). */
(function(){const m=document.querySelector('main'),e=m&&m.querySelector(':scope > .erl'),b=document.querySelector('main > section.view[data-v="start"] .bands');if(!e||!b)return;
 const fit=()=>{const s=b.closest('section.view');if(s.hidden){
   /* i:SY Experte (Tiry 15.11.2026): Rot beginnt erst unter dem großen Foto – Fotokante rechts liegt bei 94 % (clip-path), links tiefer und deckt ab */
   const ih=m.querySelector(':scope > section.view[data-v="isy"]:not([hidden]) .isyhero'),hr=ih&&ih.getBoundingClientRect();
   const ti=hr&&hr.height?Math.round(hr.top+hr.height*.94-m.getBoundingClientRect().top-2)+'px':'';if(e.style.top!==ti)e.style.top=ti;return}const r=b.getBoundingClientRect();if(!r.height){e.style.top='';return}
  const t=Math.round(r.top+r.height/2-m.getBoundingClientRect().top)+'px';if(e.style.top!==t)e.style.top=t};
 let q=0;const go=()=>{cancelAnimationFrame(q);q=requestAnimationFrame(fit)};
 addEventListener('resize',go);addEventListener('load',go);addEventListener('hashchange',()=>{setTimeout(go,520);setTimeout(go,1100)});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);if(window.ResizeObserver)new ResizeObserver(go).observe(m);go()})();
const k=document.body;if(k&&!document.querySelector('.strk')){const t=document.createElement('div');t.className='strk';t.setAttribute('aria-hidden','true');t.innerHTML='<i class="sa"></i><i class="sb"></i><i class="sc"></i>';k.prepend(t)}})();

