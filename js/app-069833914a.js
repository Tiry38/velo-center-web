
(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=false;/* Tiry 15.11.2026: Animationen laufen immer, auch bei „Bewegung reduzieren“ */
const ROUTES=['start','service','marken','lager','isy','treffen','dreirad','kontakt','impressum','datenschutz'];
const ALIAS={tflot:['isy','tflot'],deal:['start','deal'],termin:['service','tf'],dienstrad:['service','dienstrad'],beratung:['service','beratung-info'],werkstatt:['service','werkstatt-info'],finanzierung:['service','finanz-info'],versicherung:['service','enra-info'],leasing:['service','leasing-info'],finder:['marken','finder'],besuch:['start','besuch'],showroom:['marken','showroom2']};
const WA='491635343133';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- Marken ---------- */
const BR=[
 {k:'isy',n:'i:SY',m:'i:SY E5 ZR F CX Century',img:PV('img/p-isy.webp',600),logo:'img/marke-isy.svg',o:.5,c:'#FF7A1A',t:'Das 20-Zoll-Kompaktrad. Seit 2015 sind wir i:SY Experte und haben ständig über 100 i:SY vorrätig.',a:[['Mehr zu i:SY','#isy']]},
 {k:'ktm',n:'KTM',m:'KTM Macina Style 830',img:PV('img/p-ktm.webp',600),logo:'img/marke-ktm.svg',o:.23,c:'#FF6A00',t:'Traditionsmarke mit großer E-Bike-Auswahl, vom bequemen Tiefeinsteiger bis zum Trekking-Rad.',a:[['ktm-bikes.at','https://www.ktm-bikes.at/']]},
 {k:'qio',n:'QiO',m:'QiO EINS P-E Fine Line',img:PV('img/p-qio-eins-fineline.webp',600),logo:'img/marke-qio.svg',o:.22,c:'#38BDF8',t:'Innovatives Kompaktrad-Konzept. Am besten selbst erleben: Probefahrt bei uns im Laden.',a:[['qio-bikes.com','https://www.qio-bikes.com/']]},
 {k:'vdv',n:'Velo de Ville',m:'Velo de Ville AEB PRO',img:PV('img/p-vdv-aebpro.webp',600),logo:'img/marke-vdv.svg',o:.29,c:'#F97316',t:'Rad nach Wunsch: Rahmen, Farbe und Ausstattung stellst du selbst zusammen.',a:[['Zum Konfigurator','https://konfigurator.velo-de-ville.com/de?h_ident=28181&direct=true']]},
 {k:'vanraam',n:'Van Raam',m:'Van Raam Easy Rider',img:PV('img/p-vanraam.webp',600),logo:'img/marke-vanraam.svg',o:.47,c:'#A855F7',t:'E-Dreiräder vom Spezialrad-Hersteller aus Holland. Bei uns: Easy Rider Compact Plus und Easy Rider 3.',a:[['Mehr zu E-Dreirädern','#dreirad']]},
 {k:'gudereit',n:'Gudereit',m:'Gudereit EC-35 Evo',img:PV('img/p-gudereit.webp',600),logo:'img/marke-gudereit.svg',o:.4,c:'#E2232D',t:'Bei uns das EC-35 Evo von Gudereit.',a:[['gudereit.de','https://www.gudereit.de/']]},
 {k:'victoria',n:'Victoria',m:'Victoria Veloa 7',img:PV('img/p-victoria-veloa7.webp',600),logo:'img/marke-victoria.svg',o:.43,c:'#22D3EE',t:'Traditionsmarke mit alltagstauglichen E-Bikes.',a:[['victoria-bikes.com','https://www.victoria-bikes.com/']]},
 {k:'stevens',n:'Stevens',m:"Stevens E-Juke 29''",img:PV('img/show/rest-05.webp',600),logo:'img/marke-stevens.svg',o:.3,c:'#84CC16',t:'Bei uns das E-Juke 29\u2019\u2019 von Stevens.',a:[['stevensbikes.de','https://www.stevensbikes.de/']]}
];
const ACC=[['Bosch','bosch.svg','https://www.bosch-ebike.com/de'],['Shimano','shimano.webp','https://bike.shimano.com/de-DE.html'],['Schwalbe','schwalbe.webp','https://www.schwalbe.com/de/'],['Ortlieb','ortlieb.webp','https://de.ortlieb.com/'],['ABUS','abus.webp','https://www.abus.com/de'],['uvex','uvex.svg','https://www.uvex-sports.com/de/'],['Topeak','topeak.webp','https://www.topeak.com/'],['KLICKfix','klickfix.webp','https://www.klickfix.com/'],['Haberland','haberland.webp','https://www.haberland.de/'],['Ergon','ergon.webp','https://www.ergonbike.com/de'],['by.schulz','byschulz.webp','https://byschulz.com/'],['Contec','contec.webp','https://www.contec-parts.com/'],['i:SY','isy.svg','https://www.isy.de/'],['QiO','qio.svg','https://www.qio-bikes.com/'],['AirBell','airbell.webp','https://airbell.de/'],['M-Wave','mwave.webp','https://www.messingschlager.com/de/marken/m-wave'],['Hebie','hebie.webp','https://www.hebie.de/'],['SKS','sks.webp','https://www.sks-germany.com/de/'],['URSUS','ursus.webp','https://www.ursus.it/'],['Tubus','tubus.webp','https://www.tubus.com/'],['Busch & Müller','bumm.webp','https://www.bumm.de/de/'],['Magura','magura.webp','https://www.magura.com/de/'],['Terry','terry.webp','https://www.terry-comfort.de/de']];
$('#acc').innerHTML=ACC.map(([n,f,u])=>'<a href="'+u+'" target="_blank" rel="noopener" title="'+esc(n)+' – Website öffnen"><img'+WH('img/zub-'+f+'')+' decoding="async" src="img/zub-'+f+'" alt="'+esc(n)+'" loading="lazy"></a>').join('');

/* ---------- Laufbänder ---------- */
const tkIt=u=>u.split('|').map(x=>'<span>'+esc(x).replace('★','<b class="tks">★</b>').replace("i:SY&#39;s",'<b class="tko">i:SY&#39;s</b>').replace("i:SY's",'<b class="tko">i:SY\'s</b>').replace('i:SY Experte','<b class="tko">i:SY</b> Experte').replace('Bosch ','<b class="tkb">Bosch</b> ').replace('bei Google','bei <b class="tkg" aria-label="Google"><i>G</i><i>o</i><i>o</i><i>g</i><i>l</i><i>e</i></b>')+'<em aria-hidden="true">✦</em></span>').join('');
$$('.band .tk').forEach(t=>{const items=tkIt(t.dataset.t);t.innerHTML=items+items+items+items});
/* Google-Bewertung: google.json (alle 3 Tage vom GitHub-Lauf geschrieben); fehlt sie, bleiben die eingetragenen Werte */
fetch('google.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(g=>{if(!g)return;const v=Number(g.rating),n=Number(g.count);if(!(v>=1&&v<=5)||!(Number.isInteger(n)&&n>0))return;
 const vs=v.toFixed(1).replace('.',','),ns=n.toLocaleString('de-DE'),d=g.geprueft?new Date(g.geprueft):null;
 $$('[data-g="r"]').forEach(x=>x.textContent=vs);$$('[data-g="n"]').forEach(x=>x.textContent=ns+' Rezensionen bei Google');
 $$('[data-g="st"]').forEach(x=>x.textContent='('+vs+' bei '+ns+' Rezensionen, automatisch geprüft'+(d&&!isNaN(d)?' am '+d.toLocaleDateString('de-DE'):'')+')');
 $$('.band .tk').forEach(t=>{const o=t.dataset.t,u=o.replace(/\d,\d ★ bei Google/,vs+' ★ bei Google');if(u===o)return;t.dataset.t=u;const it=tkIt(u);t.innerHTML=it+it+it+it})}).catch(()=>{});

/* ---------- Showroom (Start + Marken) ---------- */
/* Showroom-Pool: zufällige Räder aus dem Bestand (nur mit Foto, freigestellt + geschärft in img/show/).
   Tiry 27.11.2026: komplett zufällig – jedes freigegebene Rad (alle Marken, inkl. Dreiräder) hat bei jedem Wechsel die gleiche Chance,
   nur nie zweimal direkt dasselbe Rad. Feste Plätze (Van Raam/VdV/Victoria/Stevens) und Marken-Runden gibt es nicht mehr. */
const SHOWOK=new Set(["b2-isy-0.webp","b2-isy-1.webp","b2-isy-10.webp","b2-ktm-0.webp","b2-ktm-10.webp","b2-ktm-11.webp","b2-ktm-12.webp","b2-ktm-13.webp","b2-ktm-14.webp","b2-ktm-15.webp","b2-ktm-16.webp","b2-ktm-17.webp","b2-ktm-2.webp","b2-ktm-3.webp","b2-ktm-4.webp","b2-ktm-5.webp","b2-ktm-6.webp","b2-ktm-7.webp","b2-ktm-8.webp","b2-ktm-9.webp","b2-qio-0.webp","b2-qio-1.webp","b2-qio-2.webp","b2-qio-3.webp","b2-qio-4.webp","b2-qio-5.webp","b2-qio-6.webp","b2-rest-0.webp","b2-rest-1.webp","b2-rest-2.webp","b2-rest-3.webp","b2-rest-4.webp","b2-rest-5.webp","b2-rest-8.webp","isy-01.webp","isy-02.webp","isy-03.webp","isy-04.webp","isy-05.webp","isy-06.webp","isy-07.webp","isy-08.webp","isy-11.webp","isy-12.webp","isy-13.webp","isy-14.webp","isy-15.webp","isy-16.webp","isy-17.webp","isy-18.webp","isy-19.webp","isy-20.webp","isy-21.webp","isy-22.webp","isy-23.webp","isy-24.webp","isy-25.webp","isy-26.webp","isy-27.webp","isy-28.webp","isy-29.webp","isy-30.webp","isy-31.webp","isy-32.webp","isy-33.webp","isy-34.webp","isy-36.webp","isy-37.webp","isy-45.webp","ktm-13.webp","ktm-15.webp","ktm-16.webp","ktm-17.webp","ktm-18.webp","ktm-19.webp","ktm-20.webp","ktm-21.webp","ktm-22.webp","ktm-23.webp","ktm-24.webp","ktm-25.webp","ktm-26.webp","ktm-27.webp","ktm-28.webp","ktm-29.webp","ktm-30.webp","ktm-31.webp","ktm-32.webp","ktm-33.webp","ktm-34.webp","qio-0.webp","qio-1.webp","qio-11.webp","qio-13.webp","qio-14.webp","qio-15.webp","qio-16.webp","qio-17.webp","qio-18.webp","qio-19.webp","qio-2.webp","qio-20.webp","qio-21.webp","qio-22.webp","qio-23.webp","qio-24.webp","qio-25.webp","qio-3.webp","qio-6.webp","qio-7.webp","rest-01.webp","rest-05.webp"]);
/* echter Zufall (crypto) */
const srRnd=n=>{try{const a=new Uint32Array(1);crypto.getRandomValues(a);return ((a[0]^(Date.now()*2654435761>>>0)^((performance.now()*1e3)|0))>>>0)%n}catch(e){return Math.floor(Math.random()*n)}};
const SR={pool:null,subs:[]};
/* Chip unter dem Showroom-Rad: bestelltes Rad = „Kommt bald“ statt „Live-Bestand“ (Tiry 15.11.2026) */
function liveSoon(el,on){if(!el)return;on=!!on;if(el.classList.contains('soon')===on)return;el.classList.toggle('soon',on);
 const lv=el.querySelector('.hlv'),st=el.querySelector('.hl strong'),go=el.querySelector('.hgo');
 lv.lastChild.nodeValue=on?'Bestellt':'Live';st.textContent=on?'Kommt bald zu uns':'Unser Live-Bestand';go.firstChild.nodeValue=on?'Ansehen':'Jetzt ansehen';
 el.setAttribute('aria-label',on?'Dieses Rad kommt bald zu uns – Räder auf Lager ansehen':'Unser Live-Bestand: Räder auf Lager ansehen')}
const srBase=b=>({k:b.k,m:b.m,f:'',img:b.img,st:'',cur:1});
/* Nachgereichte Fotos (Bilder-Agent, img/bestand/a-…, freigestellt) laufen automatisch mit – nur E-Bikes (Tiry 24.11.2026) */
const srAgent=x=>/^img\/bestand\/a-[a-z0-9-]+\.webp$/.test(x.bild)&&(!!x.motor||/pedelec|e-?bike|dreirad/i.test(x.typ||''));
const SRDUP=new Set(['isy-34.webp','isy-36.webp','qio-19.webp']);/* bildgleiche Dubletten */
function srBuild(){const P={},G=new Set();BR.forEach(b=>P[b.k]=[srBase(b)]);
 (LG.M||[]).forEach(m=>{if(m.hidden||m.gebraucht||m.vorfuehr)return;const br=lgBrand(m.marke+' '+m.modell);if(!br)return;
  const seen=new Set();m.v.forEach(x=>{if(x._hid||!x.bild)return;const fn=x.bild.split('/').pop();const gk=srNorm(m.modell)+'|'+srNorm(x.farbe);
   const img=SHOWOK.has(fn)?PV('img/show/'+fn,600):(srAgent(x)?PV(x.bild,600):'');if(!img||SRDUP.has(fn)||seen.has(fn)||G.has(gk))return;seen.add(fn);G.add(gk);
   P[br.k].push({k:br.k,m:(m.marke+' '+m.modell).replace(/\s+/g,' ').trim(),f:x.farbe||'',img,st:x.status==='bestellt'?'bestellt':'lager'})})});
 SR.all={};Object.keys(P).forEach(k=>SR.all[k]=P[k].filter(x=>!x.cur));/* alle echten Bestandsfotos je Marke (Start-Showroom) */
 Object.keys(P).forEach(k=>{if(P[k].length>1)P[k]=P[k].filter(x=>!x.cur)});/* je Marke nur echte Bestandsfotos, Katalogbild nur, wenn die Marke keins hat */
 const uq=L=>{const m=new Map();L.forEach(x=>{if(!m.has(x.img))m.set(x.img,x)});return [...m.values()]};SR.flat=uq(Object.values(P).flat());SR.hflat=uq(Object.values(SR.all).flat());/* jedes Bild genau einmal im Topf = gleiche Chance */
 const first=!SR.pool;SR.pool=P;SR.th={};Object.keys(P).forEach(k=>{const L=P[k];SR.th[k]=L[srRnd(L.length)].img});if(first)SR.subs.forEach(f=>f())}
/* Marken-Runde (Tiry 14.11.2026) – nur noch für die Kachel „Auf Lager“, nicht für die Showrooms */
function bagNext(B,keys){if(!B.q||!B.q.length){const q=keys.slice();for(let i=q.length-1;i>0;i--){const j=srRnd(i+1);[q[i],q[j]]=[q[j],q[i]]}if(q.length>1&&q[0]===B.l){const j=1+srRnd(q.length-1);[q[0],q[j]]=[q[j],q[0]]}B.q=q}B.l=B.q.shift();return B.l}
const srNorm=t=>String(t||'').toLowerCase().replace(/\(.*?\)/g,'').replace(/matt|glanz|glossy|glänzend/g,'').replace(/[^a-zäöü]/g,'');
/* k = Marke oder '*' (alle), not = Bild des gerade gezeigten Rads (nie zweimal direkt dasselbe) – gleiche Chance für jedes Rad */
function srPick(k,not){const L=k==='*'?(SR.pool?SR.flat:BR.map(srBase)):((SR.pool&&SR.pool[k])||[srBase(BR.find(b=>b.k===k))]);
 let c=L.filter(x=>x.img!==not);if(!c.length)c=L;return c[srRnd(c.length)]}
function showroom(root,prefix){
 const s=root.closest('.show')||root;
 let i=0,cur=null,bk=$('#'+prefix+'bk'),rf=$('#'+prefix+'brefl'),wm=$('#'+prefix+'swm'),info=$('#'+prefix+'sinfo'),th=$('#'+prefix+'thumbs'),busy=0,cnt=0,pend=0,hold=0;
 th.innerHTML=BR.map((b,j)=>'<button role="tab" data-j="'+j+'"'+(j?'':' class="on"')+'><img'+WH(b.img)+' decoding="async" src="'+b.img+'" alt="" loading="lazy">'+esc(b.n)+'</button>').join('');
 const thSet=(j,src)=>{const im=$$('button',th)[j]?.querySelector('img');if(im&&im.getAttribute('src')!==src)im.src=src};
 /* Rad UND Hersteller-Logo erst zeigen, wenn beide geladen + dekodiert sind (Tiry 15.11.2026: Logo kam am Handy ~1 s später) */
 const dec=src=>{const im=new Image();im.src=src;return im.decode?im.decode().catch(()=>{}):new Promise(r=>{im.onload=im.onerror=r})};
 BR.forEach(b=>dec(b.logo));
 /* wartet, bis die echten Bild-Elemente gezeichnet werden können (höchstens 1,5 s), damit Rad und Logo im selben Bild starten */
 const rdy=els=>Promise.race([Promise.all(els.map(e=>e.decode?e.decode().catch(()=>{}):0)),new Promise(r=>setTimeout(r,1500))]);
 function paint(){const b=BR[i],x=cur||srBase(b);s.style.setProperty('--ac',b.c);wm.style.setProperty('--wo',b.o);
  const tag=x.cur?'Beispielmodell':(x.st==='bestellt'?'Bald bei uns':'Bei uns im Laden');
  liveSoon($('.hlive',s),x.st==='bestellt');
  info.innerHTML='<span class="blogo"><img'+WH(b.logo)+' loading="lazy" decoding="async" src="'+b.logo+'" alt="'+esc(b.n)+'"></span><div><p class="mdl">'+tag+' · '+esc(x.m)+(x.f?' · <span class="srf">'+esc(x.f)+'</span>':'')+'</p><h3>'+esc(b.n)+'</h3><p>'+esc(b.t)+'</p></div><div class="row">'+b.a.map(([t,h])=>'<a class="ghost" href="'+h+'"'+(h.startsWith('http')?' target="_blank" rel="noopener"':'')+'>'+esc(t)+'<svg><use href="#i-arrow"/></svg></a>').join('')+'<a class="ghost" href="#lager" data-brand="'+esc(b.n)+'">Auf Lager</a><a class="cta" href="#termin" data-pre="Probefahrt '+esc(b.n)+'"><svg><use href="#i-bike"/></svg>Probefahrt</a></div>';
  $$('button',th).forEach((y,j)=>y.classList.toggle('on',j===i));}
 /* Tiry 27.11.2026: Rad steht nach jeder Verwandlung gleichmäßig STAND ms (vorher je nach Takt 0,4–1,3 s, Mittel 1,2 s; jetzt +1,5 s).
    In der Standzeit wird der nächste Wechsel komplett vorbereitet (nx), beim Wechsel wird nur noch gezeichnet. */
 const STAND=2750;let due=Infinity,nx=null;
 const vmOn=()=>window.VM&&VM.on&&VM.ok;
 const pick=()=>{const x=srPick('*',cur&&cur.img);return{x,n:BR.findIndex(b=>b.k===x.k)}};
 function prepNext(){if(nx||busy||!SR.pool||!vis)return;const p=pick();if(p.n<0)return;nx=p;const b=BR[p.n];
  p.hp=Promise.race([Promise.all([dec(p.x.img),dec(b.logo)]),new Promise(r=>setTimeout(r,2500))]).then(()=>{if(nx!==p||busy||!vmOn())return null;
   return VM.prep({root:area,bike:{oldEl:bk,newEl:bk,from:bk.currentSrc||bk.src,to:p.x.img,alt:p.x.m+(p.x.f?' in '+p.x.f:'')},logo:{el:wm,from:wm.currentSrc||wm.src,to:b.logo,op0:getComputedStyle(wm).opacity}})}).catch(()=>null)}
 const drop=()=>{const p=nx;nx=null;if(p&&p.hp)p.hp.then(h=>h&&h.cancel())};
 const done=()=>{busy=0;due=performance.now()+STAND;arm();nxt();setTimeout(prepNext,700)};/* Vorbereitung erst nach dem Ausklingen */
 /* how: 'tab' = Marke gewählt (bleibt bei der Marke), sonst Pfeil/Wischen/automatisch (zufällig aus allen); p = vorbereiteter Wechsel */
 function to(n,how){if(busy){if(how==='tab'||how==='prev'||how==='next'&&hold>Date.now()){pend=[n,how];if(how==='tab')$$('button',th).forEach((y,j)=>y.classList.toggle('on',j===(n+BR.length)%BR.length));if(window.VM&&VM.hurry)VM.hurry(area)}return}
  let p=null;if(how!=='tab'&&nx){p=nx;nx=null}else drop();n=(n+BR.length)%BR.length;
  let x;if(p){x=p.x;n=p.n}else if(how!=='tab'){const q=pick();x=q.x;n=q.n}else x=srPick(BR[n].k,cur&&cur.img);
  if(n<0)return;if(n===i&&cur&&x.img===cur.img)return;i=n;cur=x;const b=BR[i];busy=1;$$('button',th).forEach((y,j)=>y.classList.toggle('on',j===i));
  if(vmOn()){const go=h=>{thSet(i,x.img);const o={root:area,bike:{oldEl:bk,newEl:bk,from:bk.currentSrc||bk.src,to:x.img,alt:x.m+(x.f?' in '+x.f:'')},logo:{el:wm,from:wm.currentSrc||wm.src,to:b.logo,op0:getComputedStyle(wm).opacity}};
    const pr=h&&!h.dead()?h.play():VM.run(o);paint();pr.then(()=>{rf.src=x.img;done()})};
   if(p&&p.hp)p.hp.then(go);else Promise.race([Promise.all([dec(x.img),dec(b.logo)]),new Promise(r=>setTimeout(r,2500))]).then(()=>go(null));return}
  bk.classList.add('out-l');wm.classList.add('swap');rf.style.opacity=0;
  setTimeout(()=>{const go=()=>{bk.classList.add('in-r');bk.classList.remove('out-l');bk.src=x.img;bk.alt=x.m+(x.f?' in '+x.f:'');rf.src=x.img;wm.src=b.logo;thSet(i,x.img);paint();rdy([bk,wm]).then(()=>{void bk.offsetWidth;bk.classList.remove('in-r');wm.classList.remove('swap');rf.style.opacity='';done()})};Promise.race([Promise.all([dec(x.img),dec(b.logo)]),new Promise(r=>setTimeout(r,2500))]).then(go)},420);}
 const nxt=()=>{if(!pend)return;const [n,h]=pend;pend=0;to(n,h)};
 const user=()=>{hold=Date.now()+20000};
 th.addEventListener('click',e=>{const b=e.target.closest('button');if(b){user();to(+b.dataset.j,'tab')}});
 $('#'+prefix+'sp').addEventListener('click',()=>{user();to(i-1,'prev')});
 $('#'+prefix+'sn').addEventListener('click',()=>{user();to(i+1,'next')});
 let sx=0;const area=$('#'+prefix+'bikearea');area.addEventListener('pointerdown',e=>sx=e.clientX);area.addEventListener('pointerup',e=>{const d=e.clientX-sx;if(Math.abs(d)>50){user();to(i+(d<0?1:-1),d<0?'next':'prev')}});
 /* automatisch weiter, nur wenn sichtbar, Tab aktiv und niemand gerade klickt/zeigt */
 let vis=false,over=false;new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&window.VM&&VM.warm)VM.warm(area,bk,wm);if(vis&&s.classList.contains('srok'))prepNext()},{threshold:.35}).observe(area);
  th.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')over=true});th.addEventListener('pointerleave',()=>over=false);
 /* Zeitgeber genau auf das Ende der Standzeit (kein Raster), bei Pause alle 100 ms nachsehen */
 function arm(){clearTimeout(arm.t);arm.t=setTimeout(function k(){if(busy)return;if(vis&&!over&&!document.hidden&&Date.now()>hold&&SR.pool&&performance.now()>=due-4)to(i+1,'next');else arm.t=setTimeout(k,Math.max(4,Math.min(100,due-performance.now())))},Math.max(0,due-performance.now()))}
 /* Start: zufälliges Bestandsrad der ersten Marke, sobald der Bestand geladen ist */
 SR.subs.push(()=>{BR.forEach((b,j)=>{const t=SR.th&&SR.th[b.k];if(t)thSet(j,t)});
  const x=srPick('*');const n=BR.findIndex(b=>b.k===x.k);if(n<0)return;i=n;cur=x;thSet(i,x.img);const go=()=>{bk.src=x.img;rf.src=x.img;bk.alt=x.m+(x.f?' in '+x.f:'');wm.src=BR[i].logo;paint();rdy([bk,wm]).then(()=>{s.classList.add('srok');due=performance.now()+STAND;arm();prepNext()})};Promise.all([dec(x.img),dec(BR[i].logo)]).then(go)});
 paint();return{to};
}
/* Showroom nur noch auf der Markenseite (Start-Showroom entfernt, Tiry 14.11.2026) */
BR.forEach(b=>{const i=new Image();i.src=b.logo});
showroom($('#showroom2'),'m-');
setTimeout(()=>{const t=setTimeout(()=>{if(!SR.pool)srBuild()},6000);lgLoad().then(()=>{clearTimeout(t);srBuild()},()=>srBuild())},0);

/* ---------- Öffnungszeiten live ---------- */
const H={1:[[540,720],[870,1080]],2:[[540,720],[870,1080]],3:[],4:[[540,720],[870,1080]],5:[[540,720],[870,1080]],6:[[540,720]],0:[]};
const DN=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
/* Feiertage Rheinland-Pfalz (Laden zu) */
function osterSo(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),dd=((h+l-7*m+114)%31)+1;return Date.UTC(y,mo-1,dd)}
const FT={};function feiertag(y,mo,d){if(!FT[y]){const o=osterSo(y),t=n=>{const x=new Date(o+n*864e5);return (x.getUTCMonth()+1)+'-'+x.getUTCDate()};
 FT[y]={'1-1':'Neujahr','5-1':'Tag der Arbeit','10-3':'Tag der Deutschen Einheit','11-1':'Allerheiligen','12-25':'1. Weihnachtsfeiertag','12-26':'2. Weihnachtsfeiertag'};
 [[-2,'Karfreitag'],[1,'Ostermontag'],[39,'Christi Himmelfahrt'],[50,'Pfingstmontag'],[60,'Fronleichnam']].forEach(([n,v])=>FT[y][t(n)]=v)}return FT[y][mo+'-'+d]||''}
let SITE={};const H0=JSON.parse(JSON.stringify(H));const p2=n=>String(n).padStart(2,'0');
/* Mail-Text für mailto: Zeilenumbruch nach Norm (RFC 6068) als CRLF; zwei Leerzeichen am Zeilenende, damit Outlook die Zeilen nicht zusammenzieht (Tiry 30.11.2026) */
const mB=t=>encodeURIComponent(String(t).replace(/\r?\n/g,'  \r\n'));
function zParse(s){return String(s||'').split(',').map(p=>p.trim().match(/^(\d{1,2}):(\d{2})\s*[-–]\s*(\d{1,2}):(\d{2})$/)).filter(Boolean).map(m=>[m[1]*60+ +m[2],m[3]*60+ +m[4]]).filter(([a,b])=>b>a&&b<=1440)}
const zFmt=a=>a.map(([x,y])=>hm(x)+'-'+hm(y)).join(',');const dkey=(y,mo,d)=>y+'-'+p2(mo)+'-'+p2(d);
function ausAt(y,mo,d){const k=dkey(y,mo,d);return (SITE.ausnahmen||[]).find(a=>a&&a.von&&k>=a.von&&k<=(a.bis||a.von))||null}
function slotsAt(y,mo,d,wd){const a=ausAt(y,mo,d);if(a)return zParse(a.zeiten);return feiertag(y,mo,d)?[]:H[wd]}
function zApply(){const z=SITE.zeiten;for(let d=0;d<7;d++)H[d]=z&&typeof z[d]==='string'?zParse(z[d]):H0[d].slice()}
const heuteK=()=>{const b=berlin();return dkey(b.y,b.mo,b.dd)};
const dPlus=(k,n)=>new Date(Date.parse(k+'T12:00:00Z')+n*864e5).toISOString().slice(0,10);

/* ---------- Aktionen & Saison (Tiry 02.12.2026): Zeiträume aus dem Admin, eigene Aktionen, Vorschau per ?aktdatum=JJJJ-MM-TT ---------- */
const AK_ZR0={w:['2026-11-01','2027-02-28'],g:['11-10','12-24'],f:['03-01','04-30']};
const AK_FARB={rot:['#FF5A6E','#C8102E'],blau:['#38BDF8','#2563EB'],gruen:['#34D399','#0D9488'],gold:['#FDE047','#EA580C'],lila:['#C4B5FD','#7C3AED']};
const AK_ZIEL={termin:'#termin',lager:'#lager',dienstrad:'#dienstrad',besuch:'#besuch',kontakt:'#kontakt',service:'#service'};
let akObsFn=null;
function akZr(A){const z=((A||SITE.aktion)||{}).zr||{},ok=(a,r)=>Array.isArray(a)&&a.length===2&&a.every(x=>r.test(x||''));
 return{w:ok(z.w,/^\d{4}-\d{2}-\d{2}$/)&&z.w[0]<=z.w[1]?z.w:AK_ZR0.w,g:ok(z.g,/^\d{2}-\d{2}$/)?z.g:AK_ZR0.g,f:ok(z.f,/^\d{2}-\d{2}$/)?z.f:AK_ZR0.f}}
function akNow(){const m=/[?&]aktdatum=(\d{4}-\d{2}-\d{2})/.exec(location.search);return m?new Date(m[1]+'T12:00:00+01:00'):new Date()}
function akKey(d){return d.toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'})}
function akWin(A){const z=akZr(A);return[new Date(z.w[0]+'T00:00:00+01:00'),new Date(z.w[1]+'T23:59:59+01:00')]}
function akIn(md,a,b){return a<=b?md>=a&&md<=b:md>=a||md<=b}
function akDM(k){return k.slice(8,10)+'.'+k.slice(5,7)+'.'}
function akEigAktiv(e,k){return !!(e&&e.on&&e.ti&&(!e.von||k>=e.von)&&(!e.bis||k<=e.bis))}
const dKurz=k=>{const x=new Date(k+'T12:00:00Z');return ['So','Mo','Di','Mi','Do','Fr','Sa'][x.getUTCDay()]+'., '+p2(x.getUTCDate())+'.'+p2(x.getUTCMonth()+1)+'.'};
const dSpan=a=>a.bis&&a.bis!==a.von?dKurz(a.von)+' – '+dKurz(a.bis):dKurz(a.von);
/* anstehende Ausnahmen (Betriebsferien, Sonderzeiten) innerhalb ihres Ankündigungs-Zeitraums */
function ausKommend(alle){const h=heuteK();return (SITE.ausnahmen||[]).filter(a=>a&&a.von&&(a.bis||a.von)>=h&&(alle||a.von<=dPlus(h,a.ank==null?14:+a.ank))).sort((a,b)=>a.von<b.von?-1:1)}
function ausZeit(a){const T=zParse(a.zeiten);return T.length?T.map(([x,y])=>hm(x)+'–'+hm(y)).join(' · ')+' Uhr':'geschlossen'}
function ausHtml(tag){const L=ausKommend();if(!L.length)return '';return L.map(a=>'<'+tag+' class="'+(tag==='div'?'day ':'')+'ax"><span>'+esc(dSpan(a))+(a.txt?'<i>'+esc(a.txt)+'</i>':'')+'</span><span>'+ausZeit(a)+'</span></'+tag+'>').join('')}
/* aktueller Öffnungs-Status (für Statusleiste und Startseite) */
function oeffStatus(){const b=berlin(),{d,m}=b,au=ausAt(b.y,b.mo,b.dd),ft=au?'':feiertag(b.y,b.mo,b.dd),S=slotsAt(b.y,b.mo,b.dd,d),ax=au&&!S.length?(au.txt||'Heute geschlossen'):'',cur=S.find(([a,e])=>m>=a&&m<e);
 if(cur)return{open:true,bis:cur[1],rest:cur[1]-m,p:(m-cur[0])/(cur[1]-cur[0])};
 const base=Date.UTC(b.y,b.mo-1,b.dd);for(let k=0;k<14;k++){const x=new Date(base+k*864e5),wd=x.getUTCDay(),T=slotsAt(x.getUTCFullYear(),x.getUTCMonth()+1,x.getUTCDate(),wd),s=T.find(([a])=>k>0||a>m);
  if(s)return{open:false,k,wd,ab:s[0],in:k===0?s[0]-m:(k===1?(1440-m)+s[0]:null),pause:k===0&&S.some(([,e])=>e<=m),ft,aus:ax}}
 return{open:false,k:99,ft,aus:ax}}
const dauer=n=>n<60?n+' Min.':Math.floor(n/60)+' Std.'+(n%60?' '+(n%60)+' Min.':'');
function sbar(){const A=$('#ostat'),C=$('#ocard');if(!A)return;const o=oeffStatus();let cls,lab,det,mob,sh,head,sub,p=0,lm;
 if(o.open){const so=o.rest<=30;cls=so?'soon':'open';p=o.p;lab=so?'Schließt gleich':'Jetzt geöffnet';det=so?'noch '+dauer(o.rest):'bis '+hm(o.bis)+' Uhr';mob=so?'noch '+o.rest+' Min.':'bis '+hk(o.bis);lm=so?'Gleich zu':'Geöffnet';sh='<b>'+(so?'Gleich zu':'Offen')+'</b> · '+(so?o.rest+' Min.':'bis '+hk(o.bis));
  head='<b>'+lab+'</b>';sub='Noch '+dauer(o.rest)+' · bis '+hm(o.bis)+' Uhr'}
 else{cls='closed';const wann=o.k===0?'':o.k===1?'morgen ':(DN[o.wd].slice(0,2)+'. ');lab=o.pause?'Mittagspause':o.aus?o.aus:o.ft?'Heute Feiertag':'Geschlossen';
  det=o.k<99?'öffnet '+wann+hm(o.ab)+' Uhr':'';lm=o.pause?'Pause':o.ft?'Feiertag':'Zu';mob=o.k<99?'öffnet '+(o.k?DN[o.wd].slice(0,2)+' ':'')+hk(o.ab):'';sh='<b>'+(o.pause?'Pause':'Zu')+'</b> · '+(o.k<99?'öffnet '+(o.k?DN[o.wd].slice(0,2)+' ':'')+hk(o.ab):'');
  head='<b>'+lab+'</b>';sub=o.k<99?'Wir öffnen '+(o.k===0?'heute':o.k===1?'morgen':DN[o.wd])+' um '+hm(o.ab)+' Uhr'+(o.in!=null?' · in '+dauer(o.in):''):''}
 const f=['f1','f2','f3'].filter(c=>A.classList.contains(c)).join(' ');A.className='ostat '+cls+(f?' '+f:'');
 A.innerHTML='<span class="orng"><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="tr" cx="18" cy="18" r="15"/><circle class="pg" cx="18" cy="18" r="15" style="stroke-dashoffset:'+(94.25*(1-p)).toFixed(2)+'"/></svg><i></i></span><span class="otx"><small class="ld">'+lab+'</small><small class="lm">'+lm+'</small><strong class="t">'+det+'</strong><strong class="tm">'+mob+'</strong></span><span class="osh">'+sh+'</span>';
 A.setAttribute('aria-label',lab+(sub?', '+sub:'')+'. Öffnungszeiten ansehen');
 if(C){const b=berlin(),rows=[1,2,3,4,5,6,0];
  C.innerHTML='<div class="'+A.className.replace('ostat','')+'" style="--p:'+(p*100).toFixed(1)+'%"><h5>'+head+'</h5><p class="ocs">'+sub+'</p>'+(o.open?'<div class="ocb"><s></s></div>':'')+'<ul>'+rows.map(k=>'<li class="'+(k===b.d?'hd':'')+(H[k].length?'':' zu')+'"><span>'+DN[k]+(k===b.d?'<i>heute</i>':'')+'</span><span>'+(H[k].length?H[k].map(([x,y])=>hk(x)+'–'+hk(y)).join(' · '):'geschlossen')+'</span></li>').join('')+'</ul>'+(o.ft?'<p class="ocs" style="margin:10px 0 0">Heute ist '+feiertag(b.y,b.mo,b.dd)+' – der Laden bleibt zu.</p>':'')+(ausKommend().length?'<p class="ocx">Abweichende Zeiten</p><ul class="ocxl">'+ausHtml('li')+'</ul>':'')+'<a class="oct" href="tel:+49727178033">07271 78033 anrufen</a></div>'}
 hdrFit()}
const hk=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
/* Kopf: Pille schrumpft, bis das Menü ganz hineinpasst */
let hfT=0;function hdrFit(){const n=$('#nav'),o=$('#ostat'),h=$('.hdr');if(!n||!o||!h)return;o.classList.remove('f1','f2','f3');n.classList.remove('tight','tight2','tight3');h.classList.remove('nosoc');
 const mob=innerWidth<=980,sicht=e=>{const c=getComputedStyle(e);return e.offsetWidth>0&&c.display!=='none'&&+c.opacity>.05};
 const links=()=>Math.max(0,...[...document.querySelectorAll('.hdr .hsoc a,.hdr .logo')].filter(sicht).map(e=>e.getBoundingClientRect().right));
 const ov=()=>(!mob&&n.scrollWidth>n.clientWidth+1)||(sicht(o)&&links()+6>o.getBoundingClientRect().left);
 const add=(e,c)=>()=>e.classList.add(c);
 const sc=document.body.classList.contains('sc');const S=mob?[add(h,'nosoc'),add(o,'f2'),add(o,'f3')]:[add(o,'f1'),add(n,'tight'),...(sc?[add(h,'nosoc')]:[]),add(o,'f2'),add(n,'tight2'),add(h,'nosoc'),add(n,'tight3')];
 for(const st of S){if(!ov())break;st()}}
/* echte Kopfhöhe für klebende Leisten (Auf Lager), Tiry 17.11.2026 */
(function(){const h=$('.hdr');if(!h||!window.ResizeObserver)return;/* Tempo 19.11.2026: Wert nur an .lgbar (eigene Regel) statt an der Wurzel – sonst rechnete jedes Bild beim Ein-/Ausklappen des Kopfs die ganze Seite neu */
 const st=document.createElement('style');document.head.appendChild(st);st.sheet.insertRule('.lgbar{}',0);const r=st.sheet.cssRules[0];let v=0;
 new ResizeObserver(()=>{const x=h.offsetHeight;if(x!==v){v=x;r.style.setProperty('--hdrH',x+'px')}}).observe(h)})();
const hdrFitL=()=>{cancelAnimationFrame(hfT);hfT=requestAnimationFrame(hdrFit)};addEventListener('resize',hdrFitL);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(hdrFitL);
{let k0=null;const B=document.body.classList;new MutationObserver(()=>{const k=B.contains('sc')+'|'+B.contains('herotop')+'|'+B.contains('fz1')+B.contains('fz2');if(k!==k0){k0=k;setTimeout(hdrFitL,480)}}).observe(document.body,{attributes:true,attributeFilter:['class']});addEventListener('load',()=>setTimeout(hdrFitL,300))}
{const z=$('#fzB');if(z)z.addEventListener('click',()=>setTimeout(hdrFitL,60))}
function berlin(){const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());const g=t=>p.find(x=>x.type===t).value;const q=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).split('-').map(Number);return{d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),m:+g('hour')*60+ +g('minute'),y:q[0],mo:q[1],dd:q[2]}}
function live(){
 const {d}=berlin(),L=$('#live'),T=$('#liveT'),o=oeffStatus();sbar();
 if(L&&T){if(o.open){L.className='live open';T.innerHTML='<b>Jetzt geöffnet</b> · bis '+hm(o.bis)+' Uhr'}
 else{L.className='live closed';T.innerHTML='<b>'+(o.pause?'Mittagspause':o.aus?esc(o.aus):o.ft?'Heute Feiertag':'Gerade geschlossen')+'</b>'+(o.k<99?' · wir öffnen '+(o.k===0?'heute':o.k===1?'morgen':DN[o.wd])+' um '+hm(o.ab)+' Uhr':'')}}
 const rows=[1,2,3,4,5,6,0];
 ['#hours','#hours2'].forEach(id=>{const el=$(id);if(!el)return;el.innerHTML=rows.map(k=>'<div class="day'+(k===d?' today':'')+(H[k].length?'':' zu')+'"><span>'+DN[k]+(k===d?' · heute':'')+'</span><span>'+(H[k].length?H[k].map(([a,b])=>hm(a)+'–'+hm(b)).join(' · '):'geschlossen')+'</span></div>').join('')+(ausKommend().length?'<div class="axh">Abweichende Zeiten</div>'+ausHtml('div'):'')});ftHours();
}
live();setInterval(live,30000);
const [start,end]=akWin(),now=new Date(),dd=Math.ceil((end-akNow())/864e5);
if(akNow()<start||dd<0)$('#deal').hidden=true;else $('#dealDays').textContent=dd;
$('#yr').textContent=now.getFullYear();

/* ---------- Kopf beim Scrollen ---------- */
/* 16.11.2026: Hero-Höhe gemerkt (ResizeObserver) statt bei jedem Scroll-Ereignis neu messen */
let heroH=0;(function(){const h=$('#hero');if(!h)return;heroH=h.offsetHeight;if('ResizeObserver' in window)new ResizeObserver(e=>{heroH=h.offsetHeight}).observe(h)})();
function onScroll(){const y=scrollY;document.body.classList.toggle('sc',y>30);
 const h=$('#hero');document.body.classList.toggle('herotop',cur==='start'&&h&&y<(('ResizeObserver' in window)?heroH:h.offsetHeight)*.55)}
{let sf=0;addEventListener('scroll',()=>{if(!sf){sf=1;requestAnimationFrame(()=>{sf=0;onScroll()})}},{passive:true})}/* 16.11.2026: einmal pro Bild statt pro Scroll-Ereignis */

/* ---------- Einblenden beim Scrollen ---------- */
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08}):null;
function arm(sec){$$('.pre',sec).forEach(el=>{el.classList.remove('in');if(!io){el.classList.add('in');return}
 const r=el.getBoundingClientRect();if(r.top<innerHeight*.92)el.classList.add('in');else io.observe(el)})}

/* ---------- Router + Wischer ---------- */
let cur=null,busy=false,pend=false;
/* Sprungziel nachführen, falls Bilder/Animationen darüber die Höhe noch ändern */
function anchFix(t,d=0){let n=0;const k=()=>{if(++n>6)return;const y=t.getBoundingClientRect().top;if(Math.abs(y-96)>24)t.scrollIntoView({behavior:'auto',block:'start'});setTimeout(k,350)};setTimeout(k,d+250);['wheel','touchstart','keydown'].forEach(e=>addEventListener(e,()=>{n=99},{once:true,passive:true}))}
let RADK=null,RADV=null;
/* Newsletter-Links (Tiry 27.11.2026): #termin=<Text> füllt das Terminformular vor, #rad=<slug>~<Bestand-ID> öffnet genau diese Farbe */
function tmPre(t){t=String(t||'').replace(/\s+/g,' ').trim().slice(0,300);if(!t)return;if(/^Probefahrt/i.test(t)){preset(t.replace(/^probefahrt/i,'Probefahrt'));return}
 const art=['Inspektion','Reparatur','Verfügbarkeit'].find(x=>new RegExp(x,'i').test(t));if(art)$$('#tArt button').forEach(b=>b.classList.toggle('on',b.dataset.v===art));const m=$('#tMsg');if(m)m.value=t}
function target(){const h=decodeURIComponent(location.hash.slice(1));if(h.startsWith('rad=')){const k=h.slice(4).split('~');RADK=k[0];RADV=k[1]||null;return['lager',null]}if(h.startsWith('termin=')){tmPre(h.slice(7));return ALIAS.termin}if(ALIAS[h])return ALIAS[h];return[ROUTES.includes(h)?h:'start',null]}
function show(v,anchor,first){
 /* Reiterwechsel (auch Zurück-Taste am Handy) schließt offene Fenster, sonst bleibt die Seite gesperrt */
 if(!first){if(!$('#lgm').hidden&&!RADK)lgClose();if(!$('#rf').hidden)rfClose();if(!$('#cmp').hidden)cmpClose()}
 $$('.view').forEach(s=>{const h=s.dataset.v!==v;if(h&&!s.hidden)s.classList.add('vk');s.hidden=h;s.classList.remove('enter')});
 const sec=$('.view[data-v="'+v+'"]');
 /* Tiry 28.11.2026: beim Seitenaufruf steht alles sofort fertig da (kein Einflug, der Text war vorher kurz sichtbar, verschwand und flog neu ein); Einflug nur beim Reiterwechsel */
 if(!first){void sec.offsetWidth;sec.classList.add('enter')}
 $$('[data-r]').forEach(a=>a.classList.toggle('on',a.dataset.r===v));{const t=$('#mnt'),a=t&&t.querySelector('a.on');if(a&&t.offsetParent)t.scrollTo({left:a.offsetLeft-(t.clientWidth-a.offsetWidth)/2,behavior:'smooth'})}
 /* Tiry 02.12.2026: Kontakt nutzt dasselbe Formular wie Service */
 {const f=$('#tf'),h=$(v==='kontakt'?'#kfHome':'#tfHome');if(f&&h&&f.nextElementSibling!==h)h.before(f)}
 seoSet(v);
 cur=v;merkUI();
 if(anchor){const t=document.getElementById(anchor);if(t){t.scrollIntoView({behavior:'auto',block:'start'});anchFix(t)}}else window.scrollTo(0,0);
 arm(sec);onScroll();
 if(v==='treffen')countUp();
 if(v==='lager')lgOpen();
}
function go(first){
 const [v,anchor]=target();document.body.classList.remove('menu');$('#burger').setAttribute('aria-expanded','false');$('#burger').setAttribute('aria-label','Menü öffnen');
 if(first){show(v,anchor,first);return}
 if(v===cur&&RADK&&v==='lager'){lgOpen();return}
 if(v===cur){if(anchor){const t=document.getElementById(anchor);if(t){t.scrollIntoView({behavior:'smooth',block:'start'});anchFix(t,900)}}else scrollTo({top:0,behavior:'smooth'});return}
 /* Tipps während der Wisch-Animation nicht verschlucken (Tiry 15.11.2026: Seite „hing“ im falschen Reiter) */
 if(busy){pend=true;return}busy=true;if(window.VTX&&VTX(()=>show(v,anchor),()=>{busy=false;if(pend){pend=false;const [v2,a2]=target();if(v2!==cur||a2)go(false)}},v))return;const w=$('#wipe');w.classList.remove('go');void w.offsetWidth;w.classList.add('go');
 setTimeout(()=>show(v,anchor),480);setTimeout(()=>{w.classList.remove('go');busy=false;if(pend){pend=false;const [v2,a2]=target();if(v2!==cur||a2)go(false)}},1050);
}
addEventListener('hashchange',()=>go(false));
$('#burger').addEventListener('click',()=>{const o=document.body.classList.toggle('menu');$('#burger').setAttribute('aria-expanded',String(o));$('#burger').setAttribute('aria-label',o?'Menü schließen':'Menü öffnen')});
addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('menu')});
/* Echte Seiten-Links (Google, Tiry 01.12.2026): Menü zeigt auf /service/ usw., Klick bleibt in der Seite wie bisher */
document.addEventListener('click',e=>{const a=e.target.closest('a[data-h]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;e.preventDefault();if(location.hash===a.dataset.h)go(false);else location.hash=a.dataset.h},true);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;if(a.dataset.pre)preset(a.dataset.pre);if(a.getAttribute('href')===location.hash){e.preventDefault();go(false)}});

/* ---------- Tempo-Linien hinter dem Logo ---------- */
(function(){const cv=$('#speed');if(!cv)return;const cx=cv.getContext('2d');let W,H2,L=[],DT=1;const cols=['226,35,45','219,39,119','124,58,237','37,99,235'];
 function size(){const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);W=r.width;H2=r.height;cv.width=W*dpr;cv.height=H2*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
  L=Array.from({length:Math.round(W/22)},()=>({x:Math.random()*W,y:H2*(.15+Math.random()*.7),l:60+Math.random()*260,v:1+Math.random()*3.5,w:Math.random()<.2?2:1,c:cols[Math.random()*cols.length|0],a:.08+Math.random()*.35}))}
 function draw(){cx.clearRect(0,0,W,H2);const dpr=Math.min(2,devicePixelRatio||1);L.forEach(s=>{/* Tempo 19.11.2026: Verlauf je Linie einmal anlegen und verschieben statt 65× pro Bild neu */if(!s.g){s.g=cx.createLinearGradient(0,0,s.l,0);s.g.addColorStop(0,'rgba('+s.c+',0)');s.g.addColorStop(1,'rgba('+s.c+','+s.a+')')}cx.setTransform(dpr,0,0,dpr,dpr*s.x,0);cx.strokeStyle=s.g;cx.lineWidth=s.w;cx.beginPath();cx.moveTo(0,s.y);cx.lineTo(s.l,s.y);cx.stroke();{s.x-=s.v*DT;if(s.x+s.l<0){s.x=W+Math.random()*200;s.y=H2*(.15+Math.random()*.7)}}});cx.setTransform(dpr,0,0,dpr,0,0)}
 size();addEventListener('resize',size);
 let t0=0,tS=performance.now();setTimeout(()=>cv.classList.add('off'),4200);setTimeout(()=>{cv.style.visibility='hidden'},5800);/* 16.11.2026: nach dem Ausblenden keine unsichtbare Vollbild-Ebene mehr */(function loop(t){DT=t0?Math.min(3,(t-t0)/16.67)*.6:1;t0=t;if(cur==='start'&&scrollY<H2)draw();if(t-tS<6000)requestAnimationFrame(loop)})(0);draw();
})();
/* Sprung-Link zum Inhalt (Barrierefreiheit, 15.11.2026) */
$('.skip')?.addEventListener('click',e=>{e.preventDefault();const m=$('#main');m.setAttribute('tabindex','-1');m.focus({preventScroll:false})});
/* WhatsApp-Knopf am Handy erst nach dem ersten Bildschirm (Tiry 15.11.2026) */
(function(){let f=0;const up=()=>{f=0;document.body.classList.toggle('fabhide',innerWidth<=720&&scrollY<innerHeight*.75)};addEventListener('scroll',()=>{if(!f){f=1;requestAnimationFrame(up)}},{passive:true});addEventListener('resize',up);addEventListener('hashchange',()=>setTimeout(up,60));up()})();
/* ---------- Schnee im Winter-Band ---------- */
(function(){const cv=$('#snow');if(!cv)return;const cx=cv.getContext('2d');let W,H2,D=1,F=[];
 /* Kristall-Schneeflocken (Tiry 22.11.2026: „schöne glitzernde moderne Struktur“): Vektor je Bild gezeichnet (scharf bei jeder Auflösung),
    6 Arme mit Ästen + Sechseck-Kern, Eis-Schimmer, ganz leichtes Funkeln (Tiry: „nicht glitzern“) */
 const AST=[[[.38,.26],[.62,.22],[.82,.13]],[[.45,.36],[.75,.16]],[[.3,.18],[.52,.3],[.74,.18],[.9,.08]]];
 const P=AST.map(br=>{const q=new Path2D();for(let i=0;i<6;i++){const t=i*Math.PI/3,ux=Math.sin(t),uy=-Math.cos(t),px=-uy,py=ux;
   q.moveTo(ux*.17,uy*.17);q.lineTo(ux,uy);br.forEach(([d,l])=>{const bx=ux*d,by=uy*d;q.moveTo(bx,by);q.lineTo(bx+(ux+px)*l*.72,by+(uy+py)*l*.72);q.moveTo(bx,by);q.lineTo(bx+(ux-px)*l*.72,by+(uy-py)*l*.72)})}
  for(let i=0;i<=6;i++){const t=i*Math.PI/3+Math.PI/6,x=Math.sin(t)*.17,y=-Math.cos(t)*.17;i?q.lineTo(x,y):q.moveTo(x,y)}return q});
 function size(){const r=cv.getBoundingClientRect();D=Math.min(2,devicePixelRatio||1);W=r.width;H2=r.height;cv.width=Math.round(W*D);cv.height=Math.round(H2*D);
  F=Array.from({length:Math.round(W/16)},()=>{const r=4.2+Math.random()*3.4;return {x:Math.random()*W,y:Math.random()*H2,r:r,v:.22+Math.random()*.5+r*.06,s:Math.random()*6,a:Math.random()*6.3,w:(Math.random()-.5)*.025,k:Math.random()*3|0,o:.72+Math.random()*.28,g:Math.random()*40,gf:.6+Math.random()*.9}})}
 let TX=[];function txr(){const c=cv.getBoundingClientRect();TX=[...cv.parentElement.querySelectorAll('.eyebrow,.minus,h2,.wbk,.sux,.winc,.lead,.cdn,.cta')].map(e=>{const r=e.getBoundingClientRect();return [r.left-c.left-10,r.top-c.top-10,r.right-c.left+10,r.bottom-c.top+10]})}
 size();txr();addEventListener('resize',()=>{size();txr()});setTimeout(txr,1200);setTimeout(txr,4000);
 function star(x,y,l,al){cx.setTransform(D,0,0,D,x*D,y*D);cx.globalAlpha=al;const gr=cx.createRadialGradient(0,0,0,0,0,l);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(210,232,255,.55)');gr.addColorStop(1,'rgba(210,232,255,0)');cx.fillStyle=gr;
  cx.beginPath();cx.moveTo(0,-l);cx.lineTo(l*.09,-l*.09);cx.lineTo(l,0);cx.lineTo(l*.09,l*.09);cx.lineTo(0,l);cx.lineTo(-l*.09,l*.09);cx.lineTo(-l,0);cx.lineTo(-l*.09,-l*.09);cx.closePath();cx.fill()}
 let t0=0,vis=false,on=false;new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!on){on=true;t0=0;requestAnimationFrame(loop)}}).observe(cv);function loop(t){if(!vis||document.hidden){on=false;return}const dt=t0?Math.min(3,(t-t0)/16.67)*.7:1;t0=t;if(cur==='start'){if(!W)size();cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.lineCap='round';cx.lineJoin='round';const ts=t/1000;
  F.forEach(f=>{f.y+=f.v*dt;f.x+=Math.sin(ts*.8+f.s)*.28;f.a+=f.w*dt;if(f.y>H2+10){f.y=-10;f.x=Math.random()*W}
   let m=1;for(const r of TX)if(f.x>r[0]&&f.x<r[2]&&f.y>r[1]&&f.y<r[3]){m=.12;break}
   const sh=.5+.5*Math.sin(ts*f.gf*2.2+f.s*3),gl=Math.pow(Math.max(0,Math.sin(ts*.45*f.gf+f.g)),60)*.45*m;
   cx.setTransform(D*f.r,0,0,D*f.r,f.x*D,f.y*D);cx.rotate(f.a);
   cx.globalAlpha=f.o*(.24+.06*sh)*m;cx.strokeStyle='#BFE0FF';cx.lineWidth=2.6/f.r;cx.stroke(P[f.k]);
   cx.globalAlpha=f.o*(.88+.08*sh+gl*.3)*m;cx.strokeStyle='#FFFFFF';cx.lineWidth=.95/f.r;cx.stroke(P[f.k]);
   if(gl>.03){cx.globalCompositeOperation='lighter';star(f.x,f.y,f.r*1.5,gl*.7);cx.globalCompositeOperation='source-over'}});cx.globalAlpha=1}requestAnimationFrame(loop)}
})();


/* ---------- Schnellzugriff: Hintergrundfotos erst in Sichtnähe laden ---------- */
(function(){const q=[...document.querySelectorAll('.qa')];if(!('IntersectionObserver' in window)){q.forEach(x=>x.classList.add('ld'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ld');io.unobserve(e.target)}}),{rootMargin:'400px'});q.forEach(x=>io.observe(x))})();

/* ---------- Bewertungen wechseln ---------- */
let qi=0,qs=[],qd=[],qt=0;
function q(n){qi=n;qs.forEach((x,j)=>x.classList.toggle('on',j===n));qd.forEach((x,j)=>x.classList.toggle('on',j===n))}
function qBind(){qs=$$('#qs .q');qd=$$('#qd button');qi=0;clearInterval(qt);qd.forEach((b,j)=>b.addEventListener('click',()=>{q(j);clearInterval(qt)}));if(qs.length>1)qt=setInterval(()=>q((qi+1)%qs.length),6500)}
qBind();

/* ---------- Zähler ---------- */
function countUp(){const el=$('#rekord');const t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/1500),e=1-Math.pow(1-p,3);el.textContent=Math.round(100+183*e);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---------- Auswahl, Termin, Kontakt ---------- */
$$('.choice').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',g).forEach(x=>x.classList.toggle('on',x===b))}));
const val=id=>$('#'+id+' button.on')?.dataset.v||'';
function preset(t){const m=$('#tMsg');if(/Inspektion/.test(t))$$('#tArt button').forEach(b=>b.classList.toggle('on',b.dataset.v==='Inspektion'));if(/^Probefahrt/.test(t)){$$('#tArt button').forEach(b=>b.classList.toggle('on',b.dataset.v==='Probefahrt'));const n=t.replace(/^Probefahrt\s*/,'');if(m&&!m.value&&n)m.value='Interesse: '+n;return}if(m&&!m.value)m.value=t+': '}
const tTag=$('#tTag');const tm=new Date();tm.setDate(tm.getDate()+1);tTag.min=tm.toISOString().slice(0,10);
const fmt=s=>{const[y,m,d]=s.split('-');return d+'.'+m+'.'+y};
/* Marken-Auswahl im Termin-Formular (Tiry 30.11.2026): Kunde wählt, welches Rad er bringt */
{const W=$('#tMkW'),B=$('#tMkB'),U=$('#tMkU'),A=$('#tMkA'),L=$$('li',U);let ai=-1;
 const act=i=>{ai=(i+L.length)%L.length;L.forEach((x,j)=>x.classList.toggle('act',j===ai));U.setAttribute('aria-activedescendant',L[ai].id);L[ai].scrollIntoView({block:'nearest'})};
 const zu=f=>{U.hidden=true;B.setAttribute('aria-expanded','false');if(f)B.focus()};
 const auf=()=>{U.hidden=false;B.setAttribute('aria-expanded','true');const s=L.findIndex(x=>x.getAttribute('aria-selected')==='true');U.focus({preventScroll:true});act(s<0?0:s)};
 const pick=li=>{L.forEach(x=>x.setAttribute('aria-selected',String(x===li)));const v=li.dataset.v,img=$('img',li);
  $('.mkv',B).innerHTML=(img?'<img'+WH(img.getAttribute('src'))+' loading="lazy" decoding="async" src="'+img.getAttribute('src')+'" alt="">':'')+'<span>'+esc(li.textContent)+'</span>';B.classList.add('set');
  A.hidden=v!=='andere';zu(v!=='andere');if(v==='andere')A.focus()};
 B.addEventListener('click',()=>U.hidden?auf():zu());
 B.addEventListener('keydown',e=>{if(/^(ArrowDown|ArrowUp)$/.test(e.key)){e.preventDefault();auf()}});
 U.addEventListener('click',e=>{const li=e.target.closest('li');if(li)pick(li)});
 U.addEventListener('mousemove',e=>{const li=e.target.closest('li');if(li&&L.indexOf(li)!==ai)act(L.indexOf(li))});
 U.addEventListener('keydown',e=>{const k=e.key,c=getComputedStyle(U).gridTemplateColumns.split(' ').length;
  if(k==='Escape'||k==='Tab'){zu(k==='Escape');return}e.preventDefault();
  if(k==='ArrowDown')act(ai+c);else if(k==='ArrowUp')act(ai-c);else if(k==='ArrowRight')act(ai+1);else if(k==='ArrowLeft')act(ai-1);else if(k==='Home')act(0);else if(k==='End')act(L.length-1);else if(k==='Enter'||k===' ')pick(L[ai])});
 document.addEventListener('pointerdown',e=>{if(!U.hidden&&!e.target.closest('#tMk'))zu()});
 /* Anzahl Räder (Tiry 01.12.2026): nur bei Inspektion/Reparatur, Standard 1 Rad – ein Tipp genügt */
 const upd=()=>{const z=val('tRad')==='Zubehör',ws=!/Probefahrt|Verfügbarkeit/.test(val('tArt'))&&!z,n=+val('tAnz')>1||val('tAnz')==='3 oder mehr',AW=$('#tAnzW'),R=$('#tMkR');W.hidden=z;if(z)zu();AW.hidden=!ws;R.hidden=z&&!ws;R.classList.toggle('solo',W.hidden!==AW.hidden);
  $('#tMkL').textContent=/Probefahrt|Verfügbarkeit/.test(val('tArt'))?'Welche Marke interessiert dich?':ws&&n?'Marke deiner Räder?':'Welche Marke hat dein Rad?'};
 $('#tRad').addEventListener('click',upd);$('#tArt').addEventListener('click',upd);$('#tAnz').addEventListener('click',upd);upd()}
/* Testflotten-Modus (Tiry 04.12.2026): „Testrad anfragen“ → Probefahrt + E-Bike, Auswahl der 6 i:SY-Testräder statt Marke */
let TF=false;
{const W=$('#tTfW'),B=$('#tTfB'),U=$('#tTfU'),L=$$('li',U);let ai=-1;
 const act=i=>{ai=(i+L.length)%L.length;L.forEach((x,j)=>x.classList.toggle('act',j===ai));U.setAttribute('aria-activedescendant',L[ai].id);L[ai].scrollIntoView({block:'nearest'})};
 const zu=f=>{U.hidden=true;B.setAttribute('aria-expanded','false');if(f)B.focus()};
 const auf=()=>{U.hidden=false;B.setAttribute('aria-expanded','true');const s=L.findIndex(x=>x.getAttribute('aria-selected')==='true');U.focus({preventScroll:true});act(s<0?0:s)};
 const pick=li=>{L.forEach(x=>x.setAttribute('aria-selected',String(x===li)));const img=$('img',li);$('.mkv',B).innerHTML=(img?'<img'+WH(img.getAttribute('src'))+' loading="lazy" decoding="async" src="'+img.getAttribute('src')+'" alt="">':'')+'<span>'+esc(li.textContent)+'</span>';B.classList.add('set');zu(true)};
 B.addEventListener('click',()=>U.hidden?auf():zu());
 B.addEventListener('keydown',e=>{if(/^(ArrowDown|ArrowUp)$/.test(e.key)){e.preventDefault();auf()}});
 U.addEventListener('click',e=>{const li=e.target.closest('li');if(li)pick(li)});
 U.addEventListener('mousemove',e=>{const li=e.target.closest('li');if(li&&L.indexOf(li)!==ai)act(L.indexOf(li))});
 U.addEventListener('keydown',e=>{const k=e.key;if(k==='Escape'||k==='Tab'){zu(k==='Escape');return}e.preventDefault();
  if(k==='ArrowDown'||k==='ArrowRight')act(ai+1);else if(k==='ArrowUp'||k==='ArrowLeft')act(ai-1);else if(k==='Home')act(0);else if(k==='End')act(L.length-1);else if(k==='Enter'||k===' ')pick(L[ai])});
 document.addEventListener('pointerdown',e=>{if(!U.hidden&&!e.target.closest('#tTf'))zu()});
 const upd=()=>{const on=TF&&val('tArt')==='Probefahrt'&&val('tRad')==='E-Bike';W.hidden=!on;if(!on)zu();if(on)$('#tMkW').hidden=true;const R=$('#tMkR'),v=[$('#tMkW'),W,$('#tAnzW')].filter(x=>!x.hidden).length;R.hidden=!v;R.classList.toggle('solo',v===1)};
 $('#tArt').addEventListener('click',()=>setTimeout(upd,0));$('#tRad').addEventListener('click',()=>setTimeout(upd,0));
 const p0=preset;preset=function(t){const tf=/^Testrad/.test(t);TF=tf;if(tf){$$('#tArt button').forEach(b=>b.classList.toggle('on',b.dataset.v==='Probefahrt'));$$('#tRad button').forEach(b=>b.classList.toggle('on',b.dataset.v==='E-Bike'));$('#tRad').dispatchEvent(new Event('click'))}else p0(t);setTimeout(upd,0)};
 window.tTestrad=()=>{if(W.hidden)return '';const s=$('li[aria-selected=true]',U);return s?(s.dataset.v||'noch offen – bitte beraten'):''}}
const tAnz=()=>$('#tAnzW').hidden?'':val('tAnz');
/* Vorbelegung (Knöpfe, Newsletter-Links) ändert das Anliegen → Marke/Anzahl neu anpassen */
{const ev=()=>$('#tArt').dispatchEvent(new Event('click'));const p0=preset;preset=function(t){p0(t);ev()};const q0=tmPre;tmPre=function(t){q0(t);ev()}}
/* Tiry 02.12.2026: Vorbelegter Text (z. B. „Winter-Inspektion:“) verschwindet, wenn oben ein anderes Anliegen gewählt wird */
{const m=$('#tMsg');let pt='',pa='';const rec=f=>function(t){const v0=m?m.value:'';f(t);if(m&&m.value!==v0){pt=m.value.trim();pa=val('tArt')}};preset=rec(preset);tmPre=rec(tmPre);
 $('#tArt').addEventListener('click',e=>{const b=e.isTrusted&&e.target.closest('button');if(!b||!pt||!m||b.dataset.v===pa)return;const v=m.value;if(v.trim()===pt)m.value='';else if(v.startsWith(pt))m.value=v.slice(pt.length).replace(/^\s+/,'');pt='';pa=''})}
/* Tiry 02.12.2026: „Es soll Sinn ergeben, was man andrückt“ – Auswahl und Hinweistext passen sich dem Anliegen an */
{const m=$('#tMsg'),PH={Inspektion:'z. B. Modell, ungefährer km-Stand, letzte Inspektion … Zeitwunsch? Einfach hier dazuschreiben.',Reparatur:'z. B. Bremse quietscht, Akku lädt nicht, Schaltung springt … Zeitwunsch? Einfach hier dazuschreiben.',Probefahrt:'z. B. welches Modell, Rahmengröße oder Körpergröße … Zeitwunsch? Einfach hier dazuschreiben.','Verfügbarkeit':'z. B. Modell, Farbe, Größe oder welches Zubehör …'};
 const fit=()=>{const a=val('tArt'),zOk=/Reparatur|Verfügbarkeit/.test(a),z=$('#tRad button[data-v="Zubehör"]');if(z){z.hidden=!zOk;if(!zOk&&z.classList.contains('on')){z.classList.remove('on');$('#tRad button[data-v="E-Bike"]').classList.add('on');$('#tRad').dispatchEvent(new Event('click'))}}if(m)m.placeholder=PH[a]||PH.Reparatur};
 $('#tArt').addEventListener('click',()=>setTimeout(fit,0));fit()}
const tMarke=()=>{if($('#tMkW').hidden)return '';const s=$('#tMkU li[aria-selected=true]');if(!s)return '';return s.dataset.v==='andere'?$('#tMkA').value.trim():s.dataset.v};
let tVia='wa';$$('#tf button[type=submit]').forEach(b=>b.addEventListener('click',()=>tVia=b.dataset.via));
$('#tf').addEventListener('submit',e=>{e.preventDefault();const err=$('#tErr');err.textContent='';const viaWa=tVia!=='mail';tVia='wa';
 const name=$('#tName').value.trim(),tel=$('#tTel').value.trim(),tag=tTag.value,msg=$('#tMsg').value.trim();
 if(!name){err.textContent='Bitte gib deinen Namen ein.';$('#tName').focus();return}
 if(!tel&&!viaWa){err.textContent='Bitte gib eine Telefonnummer für die Rückmeldung ein.';$('#tTel').focus();return}
 if(tag){const wd=new Date(tag+'T12:00:00').getDay();if(wd===3||wd===0){err.textContent='Mittwoch und Sonntag haben wir geschlossen. Bitte wähle einen anderen Tag.';tTag.focus();return}if(tag<tTag.min){err.textContent='Bitte wähle einen Tag ab morgen.';tTag.focus();return}}
 const pf=val('tArt')==='Probefahrt';const txt='Hallo Velocenter,\n'+(pf?'ich möchte eine Probefahrt vereinbaren.':/Inspektion|Reparatur/.test(val('tArt'))?'ich möchte einen Werkstatt-Termin anfragen.':val('tArt')?'ich habe eine Anfrage.':'ich möchte einen Termin anfragen.')+'\n'+(val('tArt')?'\nAnliegen: '+val('tArt'):'')+'\nBetrifft: '+val('tRad')+(tAnz()?'\nAnzahl: '+(tAnz()==='1'?'1 Rad':tAnz()+' Räder'):'')+(tMarke()?'\nMarke: '+tMarke():'')+(tTestrad()?'\nTestrad: '+tTestrad():'')+'\nWunschtag: '+(tag?DN[new Date(tag+'T12:00:00').getDay()]+', '+fmt(tag):'egal')+(msg?'\nInfo: '+msg:'')+'\n\nName: '+name+(tel?'\nTelefon: '+tel:'');
 $('#tTxt').textContent=txt;$('#tWa').href='https://wa.me/'+WA+'?text='+encodeURIComponent(txt);
 $('#tMail').href='mailto:info@velo-center.de?subject='+encodeURIComponent('Terminanfrage: '+(val('tArt')?val('tArt')+' ':'')+'('+name+')')+'&body='+mB(txt);
 if(viaWa)waOpen(txt);else location.href=$('#tMail').href;
 const o=$('#tOut');o.hidden=false;o.scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest'})});
$('#tCopy').addEventListener('click',()=>copy($('#tTxt').textContent,$('#tCopy')));
let via='wa';$$('#kf button[type=submit]').forEach(b=>b.addEventListener('click',()=>via=b.dataset.via));
$('#kf')?.addEventListener('submit',e=>{e.preventDefault();const err=$('#kErr');err.textContent='';err.style.color='';const n=$('#kName').value.trim(),c=$('#kTel').value.trim(),m=$('#kMsg').value.trim();
 if(!n||!m){err.textContent='Bitte Name und Nachricht ausfüllen.';return}
 const txt='Hallo Velocenter,\n'+m+'\n\n'+n+(c?'\n'+c:'');
 const a=document.createElement('a');a.href=via==='wa'?'https://wa.me/'+WA+'?text='+encodeURIComponent(txt):'mailto:info@velo-center.de?subject='+encodeURIComponent('Anfrage von '+n)+'&body='+mB(txt);a.dataset.noan='1';if(via==='wa'){a.target='_blank';a.rel='noopener'}document.body.append(a);a.click();a.remove();
 err.style.color='#059669';err.textContent=via==='wa'?'WhatsApp wird geöffnet. Bitte dort auf Senden tippen.':'Dein E-Mail-Programm wird geöffnet. Bitte dort auf Senden klicken.'});
function copy(t,b){const ok=()=>{const o=b.textContent;b.textContent='Kopiert ✓';setTimeout(()=>b.textContent=o,1600)};try{navigator.clipboard.writeText(t).then(ok,()=>{b.textContent=t})}catch(_){b.textContent=t}}
$$('[data-copy]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();copy(b.dataset.copy,b)}));

/* ---------- E-Bike-Finder ---------- */
/* Tiry 03.12.2026: Finder zeigt echte Räder aus dem Bestand – Einsatz, Einstieg, Körpergröße, Budget, Wunsch.
   Harte Regeln je Ausführung (Rahmenform, Größe, Budget, Wunsch); passt nichts, wird schrittweise gelockert und das offen gesagt – nie ein leeres Ergebnis. */
const FP=p=>'<svg viewBox="0 0 48 48" aria-hidden="true">'+p+'</svg>';
const Q=[
 {id:'e',q:'Wofür soll dein neues E-Bike sein?',o:[['alltag','Alltag & Einkauf','Kurze Wege, Brötchen holen, Besuche'],['tour','Touren & Ausflüge','Längere Strecken, am Rhein entlang'],['mit','Platzsparend & mitnehmen','Wohnmobil, Auto, kleine Garage'],['sicher','Maximal sicher & stabil','Drei Räder, kein Kippen beim Anhalten']]},
 {id:'s',q:'Wie möchtest du aufsteigen?',skip:a=>a.e==='sicher'||a.e==='mit',o:[['tief','Ganz tief und bequem','Tiefeinsteiger: kein Bein über den Rahmen heben','#E2232D,#F43F5E,#FB923C',FP('<circle class="g" cx="11" cy="32" r="7"/><circle class="g" cx="37" cy="32" r="7"/><circle class="g f" cx="11" cy="32" r="1.4"/><circle class="g f" cx="37" cy="32" r="1.4"/><path class="g" d="M11 32h11M11 32l7-12.5M31.2 19.5 37 32M32 14.5l-.8 5M28.6 12.5h3.4l1.6 1.6M18 17.5v-1.5M15 16h6"/><path class="r st" d="M18 17.5 22 32"/><path class="r st" d="M22 32C27 32 28.6 26 31.2 19.5"/>')],['trapez','Etwas tiefer, trotzdem stabil','Trapez: schräges Oberrohr, guter Mittelweg','#0891B2,#06B6D4,#34D399',FP('<circle class="g" cx="11" cy="32" r="7"/><circle class="g" cx="37" cy="32" r="7"/><circle class="g f" cx="11" cy="32" r="1.4"/><circle class="g f" cx="37" cy="32" r="1.4"/><path class="g" d="M11 32h11M11 32l7-12.5M31.2 19.5 37 32M32 14.5l-.8 5M28.6 12.5h3.4l1.6 1.6M18 17.5v-1.5M15 16h6"/><path class="r st" d="M18 17.5 22 32 31.2 19.5"/><path class="r st" d="M19.3 22.5 31 17"/>')],['sport','Sportlich, mit Oberrohr','Herrenrahmen: Bein hinten über den Sattel','#2563EB,#6366F1,#A855F7',FP('<circle class="g" cx="11" cy="32" r="7"/><circle class="g" cx="37" cy="32" r="7"/><circle class="g f" cx="11" cy="32" r="1.4"/><circle class="g f" cx="37" cy="32" r="1.4"/><path class="g" d="M11 32h11M11 32l7-12.5M31.2 19.5 37 32M32 14.5l-.8 5M28.6 12.5h3.4l1.6 1.6M18 17.5v-1.5M15 16h6"/><path class="r st" d="M18 17.5 22 32 31.2 19.5"/><path class="r st" d="M18.3 18.2H31.6"/>')],['egal','Ist mir egal','Zeig mir alles, was passt','#6B7282,#94A3B8,#CBD5E1',FP('<circle class="g" cx="24" cy="24" r="16"/><path class="r st" d="M16.5 24.5l5 5 10-10.5"/>')]]},
 {id:'g',q:'Wie groß bist du?',h:'Daraus ergibt sich die passende Rahmenhöhe.',skip:a=>a.e==='sicher'||a.e==='mit',o:[['155','unter 160 cm',''],['165','160 – 169 cm',''],['175','170 – 179 cm',''],['185','180 – 189 cm',''],['195','190 cm und größer',''],['0','Weiß ich nicht genau','Wir messen bei der Probefahrt']].map(([k,t,s],i)=>[k,t,s,['#E2232D,#FB7185,#FDA4AF','#F97316,#FB923C,#FCD34D','#059669,#10B981,#84CC16','#0891B2,#06B6D4,#67E8F9','#2563EB,#60A5FA,#A5B4FC','#6B7282,#94A3B8,#CBD5E1'][i],FP('<rect class="g" x="9" y="5" width="11" height="38" rx="2.5"/><path class="g t" d="M20 11h-4M20 17h-6M20 23h-4M20 29h-6M20 35h-4"/>'+(k==='0'?'<path class="r st" d="M28 17.5a5.5 5.5 0 1 1 7.6 5.1c-1.3.6-2.1 1.7-2.1 3.1v1.6"/><circle class="r f" cx="33.5" cy="34.5" r="2.3"/>':'<path class="g" d="M27 43h14"/><path class="r st" d="M28 '+[26,21,16,11,6][i]+'h12"/><path class="r" d="M34 '+[26,21,16,11,6][i]+'V43M31 '+([26,21,16,11,6][i]+3)+'l3-3 3 3M31 40l3 3 3-3"/>'))])},
 {id:'b',q:'Wie viel möchtest du ausgeben?',h:'Leasing und 0 % Finanzierung sind auch möglich.',skip:a=>a.e==='sicher',o:[['3','bis 3.000 €',''],['4','3.000 – 4.000 €',''],['5','4.000 – 5.000 €',''],['9','über 5.000 €',''],['0','Egal – Hauptsache passend','']].map(([k,t,s],i)=>[k,t,s,['#059669,#10B981,#84CC16','#0891B2,#06B6D4,#67E8F9','#2563EB,#60A5FA,#A5B4FC','#7C3AED,#A855F7,#EC4899','#6B7282,#94A3B8,#CBD5E1'][i],FP((k==='0'?'<circle class="g" cx="15" cy="33" r="9"/><path class="r st" d="M10.5 33.5l3.2 3.2 6.2-6.7"/>':[0,1,2,3].slice(0,i+1).map(j=>'<rect class="g" x="5" y="'+(38-j*6.5)+'" width="20" height="5" rx="2.5"/>').join(''))+'<circle class="r" cx="34" cy="15" r="10"/><path class="r" d="M38 10.8a6 6 0 1 0 0 8.4M27.5 13.6h7M27.5 16.4h7"/>')])},
 {id:'w',q:'Was ist dir noch wichtig?',o:[['sofort','Sofort mitnehmen','Steht schon bei uns in Wörth','#059669,#10B981,#84CC16',FP('<circle class="g" cx="28" cy="25" r="15"/><path class="g t" d="M28 13v2.5M40 25h-2.5M28 37v-2.5"/><path class="r st" d="M28 17v8l5.5 3.5"/><circle class="r f" cx="28" cy="25" r="2.2"/><path class="g" d="M3 19h7M5 25h5M3 31h7"/>')],['deal','Ein Sonderangebot','Reduzierte Räder bevorzugen','#C8102E,#E2232D,#FB923C',FP('<path class="g" d="M7 9.5V22l19 19 15-15L22 7H9.5A2.5 2.5 0 0 0 7 9.5z"/><circle class="g" cx="14.5" cy="14.5" r="2.6"/><path class="r st" d="M21 33l11-11"/><circle class="r" cx="22.5" cy="24" r="2.6"/><circle class="r" cx="31" cy="32.5" r="2.6"/>')],['akku','Großer Akku','Ab 625 Wh für lange Strecken','#2563EB,#06B6D4,#34D399',FP('<rect class="g" x="4" y="14" width="35" height="20" rx="4"/><path class="g st" d="M43.5 20.5v7"/><path class="r f" d="M24.5 16.5 16 25.8h6.3l-2.2 6.7 8.8-9.6h-6.4z"/>')],['egal','Nichts Besonderes','Einfach das passende Rad','#6B7282,#94A3B8,#CBD5E1',FP('<circle class="g" cx="24" cy="24" r="16"/><path class="r st" d="M16.5 24.5l5 5 10-10.5"/>')]]}
];
const RT={isy:'20-Zoll-Kompaktrad: wendig, handlich und platzsparend. Über 100 i:SY bei uns vorrätig, Probefahrt auch übers Wochenende.',qio:'Innovatives Kompaktrad mit modernem Konzept. Am besten direkt im Laden ausprobieren.',ktm:'Große E-Bike-Auswahl einer Traditionsmarke, vom Tiefeinsteiger bis zum Trekking-Rad.',vdv:'Du stellst Rahmen, Farbe und Ausstattung selbst zusammen. Wir beraten dich dabei.',vanraam:'E-Dreirad vom Spezialrad-Hersteller aus Holland: bequem sitzen, drei Räder, Motorunterstützung.',gudereit:'Bei uns das EC-35 Evo von Gudereit.',victoria:'Alltagstaugliche E-Bikes einer Traditionsmarke.'};
let ans={},fStep=0,fBusy=0;
const FIC={alltag:['','<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="g" cx="11" cy="32" r="7"/><circle class="g" cx="37" cy="32" r="7"/><circle class="g f" cx="11" cy="32" r="1.4"/><circle class="g f" cx="37" cy="32" r="1.4"/><path class="g" d="M11 32h11M11 32l7-12.5M31.2 19.5 37 32M32 14.5l-.8 5M28.6 12.5h3.4l1.6 1.6M18 17.5v-1.5M15 16h6"/><path class="r st" d="M18 17.5 22 32"/><path class="r st" d="M22 32C27 32 28.6 26 31.2 19.5"/><path class="r" d="M34.5 7.5h9l-1.6 7.5h-6.2z"/><path class="r t" d="M37.5 7.5v7.5M40.6 7.5v7.5"/></svg>'],tour:['','<svg viewBox="0 0 48 48" aria-hidden="true"><path class="g" d="M4 12l12-4.5 16 4.5 12-4.5v29L32 41l-16-4.5L4 41z"/><path class="g t" d="M16 7.5v29M32 12v29"/><path class="r d" d="M9 33c4-1 6-6 10-7s6 2 10-1 4-7 6-9"/><path class="r" d="M35 24s-5.5-5.4-5.5-9.2a5.5 5.5 0 0 1 11 0C40.5 18.6 35 24 35 24z"/><circle class="r f" cx="35" cy="14.8" r="2"/></svg>'],mit:['','<svg viewBox="0 0 48 48" aria-hidden="true"><path class="g" d="M9.5 36H6.5a1.5 1.5 0 0 1-1.5-1.5V29l4.6-7.5h19.6l6.8 7.5h5.5a2.5 2.5 0 0 1 2.5 2.5v3a1.5 1.5 0 0 1-1.5 1.5h-5M16.5 36h13"/><path class="g t" d="M9 29h26M21 21.5V29"/><circle class="g" cx="13" cy="36" r="3.5"/><circle class="g" cx="33" cy="36" r="3.5"/><path class="r" d="M11 18.5h24M15 18.5v3M31 18.5v3"/><circle class="r" cx="16" cy="11.5" r="3.6"/><circle class="r" cx="30" cy="11.5" r="3.6"/><path class="r" d="M16 11.5h7.5l3-5M21.5 6.5l2 5M20 6.5h3.2M26.5 6.5 30 11.5M25 4.5h3"/></svg>'],sicher:['','<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="g gh" cx="39" cy="31" r="6.3"/><g class="g"><circle cx="10" cy="31" r="6.3"/><circle cx="34.5" cy="31" r="6.3"/><path d="M10 31 13.4 18.5 15.6 12.5h5"/><path d="M12.3 24.5 18 31H34.5"/><path d="M28 24V31"/><path d="M18 31l-2.6 3.4h-2.4"/></g><path class="r st" d="M24.5 24h7.6l2.6-11.4"/><g class="g f"><circle cx="10" cy="31" r="1.3"/><circle cx="34.5" cy="31" r="1.3"/><circle cx="18" cy="31" r="1.9"/></g><path class="r" d="M2.5 40.5h43"/></svg>']};
const fSteps=()=>Q.filter(q=>!(q.skip&&q.skip(ans)));
/* Eine Ausführung (Farbe/Größe/Rahmen) gegen die Antworten prüfen. lo = gelockerte Regeln */
function fChk(v,A,lo){const rf=String(v.rahmen||''),ty=String(v.typ||''),isD=/Dreirad/i.test(rf+ty),isM=/MTB/i.test(rf+ty),komp=/Kompakt/i.test(rf),tief=/Tiefeinsteiger/i.test(rf),trap=/Trapez/i.test(rf),herr=/Herren|Diamant/i.test(rf),frei=v.status!=='bestellt'&&!v.res;
 const why=[],warn=[];let s=0;
 if(A.e==='sicher'){if(!isD)return null;why.push('Drei Räder, kippt nicht');s+=50}else if(isD)return null;
 if(A.e==='mit'){if(!komp)return null;why.push('Kompakt: passt ins Auto');s+=40}
 if(A.e==='alltag'){if(isM)return null;if(tief||komp||trap){s+=30;why.push('Ideal für den Alltag')}else s+=14}
 if(A.e==='tour'){if(isM)return null;if(tief||trap||herr){s+=30;why.push('Gut für Touren')}else s+=12;if(rfWh(v.akku)>=625)s+=6}
 if(A.s&&A.s!=='egal'&&!lo.s){const ok=A.s==='tief'?(tief||komp):A.s==='trapez'?trap:(herr||isM);if(!ok)return null;why.push(A.s==='tief'?(komp?'Kompaktrad, tiefer Einstieg':'Tiefer Einstieg'):A.s==='trapez'?'Trapezrahmen':'Herrenrahmen')}
 else if(A.s==='tief'&&lo.s&&(tief||komp))s+=10;
 if(A.g&&A.g!=='0'&&!isD&&!komp){const H=+A.g,g=rfGr(v.gr);if(g==null)warn.push('Größe bei der Probefahrt prüfen');else{const d=Math.abs(g-H*(isM?.27:.31));if(d<=2.5){s+=25;why.push('Rahmenhöhe passt')}else if(d<=4.5||lo.g){s+=d<=4.5?12:0;warn.push(d<=4.5?'Größe knapp – Probefahrt':'Größe weicht ab – Probefahrt')}else return null}}
 else if(komp&&A.e!=='mit')why.push('Passt fast jeder Körpergröße');
 const pr=vP(v);if(A.b&&A.b!=='0'){const L={3:[0,3000],4:[3000,4000],5:[4000,5000],9:[5000,1e9]}[A.b];if(!pr)warn.push('Preis auf Anfrage');else if(pr>L[1]*1.05&&!lo.b)return null;else if(pr>L[1]){warn.push('Über deinem Budget');s-=10}else if(pr>=L[0]){s+=20;why.push('Im Budget')}else{s+=12;why.push('Unter deinem Budget')}}
 if(A.w&&A.w!=='egal'&&!lo.w){const ok=A.w==='sofort'?frei:A.w==='deal'?!!(v.angebot&&v.preis>v.angebot):rfWh(v.akku)>=625;if(!ok)return null;why.push(A.w==='sofort'?'Sofort da':A.w==='deal'?'Sonderangebot':v.akku+' Akku')}
 if(frei)s+=8;if(v.bild)s+=2;
 return {s,why,warn}}
function fPick(A){const M=LG.M||[];const steps=[{},{w:1},{w:1,b:1},{w:1,b:1,g:1},{w:1,b:1,g:1,s:1}];
 for(const lo of steps){const R=[];M.forEach(m=>{let best=null;m.v.forEach((v,vi)=>{const r=fChk(v,A,lo);if(r&&(!best||r.s>best.s))best=Object.assign(r,{vi})});if(best)R.push({m,b:best})});
  if(R.length){R.sort((a,b)=>b.b.s-a.b.s||(b.m.lager-a.m.lager)||(vP(a.m.v[a.b.vi])-vP(b.m.v[b.b.vi])));return {R:R.slice(0,6),lo}}}
 return {R:[],lo:null}}
const FLO={w:'deinen Wunsch',b:'das Budget',g:'die Größe',s:'die Einstiegsart'};
function fBtn(q,o,i){const [k,t,s,g,svg]=o,F=q.id==='e'?FIC[k]:null,gr=F?F[0]:g,ic=F?F[1]:svg;return '<button type="button" class="fopt'+(ans[q.id]===k?' on':'')+'" data-k="'+k+'" style="animation:hello .5s var(--ease) both '+(i*.06)+'s">'+(ic?'<span class="fi fx" style="--g:'+gr+';--s:'+gr.split(',')[1]+'99">'+ic+'</span>':'')+'<span><b>'+esc(t)+'</b>'+(s?'<small>'+esc(s)+'</small>':'')+'</span></button>'}
function fRender(){const f=$('#fnd'),S=fSteps(),n=S.length;let h='<div class="fbar">'+S.map((_,i)=>'<i'+(i<=fStep?' class="on"':'')+'></i>').join('')+'<i'+(fStep>=n?' class="on"':'')+'></i></div>';
 if(fStep<n){const q=S[fStep];
  h+='<div class="fq"><p class="eyebrow">E-Bike-Finder · <b>Frage '+(fStep+1)+' von '+n+'</b></p><h3>'+esc(q.q)+'</h3>'+(q.h?'<p class="fh">'+esc(q.h)+'</p>':'')+'<div class="fopts">'+q.o.map((o,i)=>fBtn(q,o,i)).join('')+'</div>'+(fStep?'<button class="fback" type="button" data-back>← Zurück</button>':'')+'</div>';
  f.innerHTML=h;return}
 f.innerHTML=h+'<div class="fq"><p class="eyebrow">Dein <b>Ergebnis</b></p><h3>Einen Moment …</h3></div>';
 lgLoad().then(()=>{if(fStep<fSteps().length)return;const {R,lo}=fPick(ans);FND.res=R;
  const gel=lo?Object.keys(lo).map(k=>FLO[k]):[];
  let x='';
  if(R.length){x='<div class="fq"><p class="eyebrow">Dein <b>Ergebnis</b> · aus unserem Bestand</p><h3>'+(gel.length?'Fast passend: diese Räder kommen am nächsten':(R.length>1?'Diese Räder passen zu dir':'Dieses Rad passt zu dir'))+'</h3>'+
    (gel.length?'<p class="fh">Mit allen Wünschen zusammen haben wir gerade kein Rad da. Deshalb haben wir '+gel.join(', ').replace(/, ([^,]*)$/,' und $1')+' gelockert. Wir bestellen dir das passende Rad aber auch gern.</p>':'')+
    '<div class="fres">'+R.map((r,i)=>{const m=r.m,v=m.v[r.b.vi]||m.v[0],im=lgImg(m,r.b.vi),pr=vP(v),dl=!!(v.angebot&&v.preis>v.angebot);
     return '<div class="fr" style="--i:'+i+'">'+(im?'<img'+WH(im)+' decoding="async" src="'+im+'" alt="'+esc(m.marke+' '+m.modell)+'" loading="lazy">':'<span class="fnf">Foto folgt</span>')+'<div>'+(i?'':'<em>Beste Wahl</em>')+'<h3>'+esc(lgMkName(m)+' '+m.modell)+'</h3><p class="fsz">'+esc([v.rahmen,v.gr,v.farbe].filter(Boolean).join(' · '))+' · <b>'+(pr?(dl?'<s>'+eur(v.preis)+'</s> '+eur(v.angebot):eur(pr)):'Preis auf Anfrage')+'</b>'+(v.status!=='bestellt'&&!v.res?' · sofort da':'')+'</p><p class="fwhy">'+r.b.why.slice(0,4).map(w=>'<span>✓ '+esc(w)+'</span>').join('')+r.b.warn.map(w=>'<span class="w">! '+esc(w)+'</span>').join('')+'</p></div><div class="fra"><button type="button" class="'+(i?'ghost':'cta')+'" data-fshow="'+i+'">Ansehen</button><a class="ghost" href="#termin" data-pre="Probefahrt '+esc(lgMkName(m)+' '+m.modell)+'">Probefahrt</a></div></div>'}).join('')+'</div>'}
  else{const k=ans.e==='sicher'?'vanraam':ans.e==='mit'?'isy':'ktm',b=BR.find(y=>y.k===k);
   x='<div class="fq"><p class="eyebrow">Dein <b>Ergebnis</b></p><h3>Gerade nicht vorrätig – wir bestellen es dir</h3><div class="fres"><div class="fr" style="--i:0">'+(b?'<img'+WH(b.img)+' decoding="async" src="'+b.img+'" alt="'+esc(b.m)+'" loading="lazy">':'')+'<div><h3>'+esc(b?b.n:'Beratung')+'</h3><p>'+esc(RT[k]||'')+'</p></div><div class="fra"><a class="cta" href="#termin" data-pre="Beratung">Beratung</a></div></div></div>'}
  f.innerHTML=h+x+'<p class="note">Die genaue Größe und das Fahrgefühl prüfen wir bei der Probefahrt im Laden.</p><div class="row" style="gap:10px;flex-wrap:wrap"><button class="fback" type="button" data-back>← Zurück</button><button class="fback" type="button" data-reset>↺ Nochmal starten</button><a class="fback" href="#lager">Ganzes Lager ansehen →</a></div></div>'}).catch(()=>{f.innerHTML=h+'<div class="fq"><h3>Der Bestand lädt gerade nicht.</h3><p class="fh">Ruf uns gern an: 07271 78033.</p><button class="fback" type="button" data-reset>↺ Nochmal starten</button></div>'})}
const FND={res:[]};
$('#fnd').addEventListener('click',e=>{const o=e.target.closest('.fopt');if(o){if(fBusy)return;const q=fSteps()[fStep];if(!q)return;ans[q.id]=o.dataset.k;
  /* spätere Antworten löschen, die durch eine neue Wahl wegfallen */
  const keep=new Set(fSteps().map(x=>x.id));Object.keys(ans).forEach(k=>{if(!keep.has(k))delete ans[k]});
  o.classList.add('on');fBusy=1;setTimeout(()=>{fBusy=0;fStep++;fRender()},180);return}
 if(e.target.closest('[data-back]')){fStep=Math.max(0,Math.min(fStep,fSteps().length)-1);fRender();return}
 if(e.target.closest('[data-reset]')){ans={};fStep=0;fRender();return}
 const s=e.target.closest('[data-fshow]');if(s){const L=FND.res.map(r=>r.m),i=+s.dataset.fshow;lgOpenList(L,i);LG.vi=FND.res[i].b.vi;lgStage();lgInfo()}});
fRender();


/* ---------- Kopf: Rad-Wechsel + heutige Öffnungszeit ---------- */
(function(){const hv=$('#hvis');if(!hv)return;const bs=$$('.hb',hv),lg=$('#hlg'),fl=$('.hfloor',hv);let on=bs[0],D=[],busy=0;
 /* Tiry 27.11.2026: Startbild aus dem HTML, danach komplett zufällig aus allen echten Bestandsrädern mit eigenem Foto (gleiche Chance, nie zweimal direkt dasselbe).
    Rad steht nach jeder Verwandlung gleichmäßig STAND ms (vorher 0,2–3,4 s, Mittel 2,0 s; jetzt +1,5 s); in der Standzeit wird der nächste Wechsel komplett vorbereitet. */
 /* Tiry 15.11.2026: Logo und Rad kommen exakt gleichzeitig – Logo vorab geladen + dekodiert, beide starten im selben Frame mit gleicher Dauer */
 const dec=src=>{if(!src)return Promise.resolve();const im=new Image();im.src=src;return (im.decode?im.decode():new Promise((r,j)=>{im.onload=r;im.onerror=j})).catch(()=>{})};
 bs.forEach(b=>dec(b.dataset.l));if(typeof BR!=='undefined')BR.forEach(b=>dec(b.logo));
 const STAND=3500;let due=performance.now()+STAND,nx=null,last='';
 const vmOn=()=>window.VM&&VM.on&&VM.ok,ok=()=>cur==='start'&&scrollY<=innerHeight&&!document.hidden;
 const mkD=()=>{if(!D.length)for(let j=0;j<2;j++){const im=document.createElement('img');im.className='hb off';im.decoding='async';hv.insertBefore(im,fl);D.push(im)}};
 function prepNext(){if(nx||busy||!SR.hflat||!SR.hflat.length)return;let c=SR.hflat.filter(y=>y.img!==last&&BR.some(b=>b.k===y.k));if(!c.length)return;
  const x=c[srRnd(c.length)],br=BR.find(y=>y.k===x.k);mkD();const el=D[0]===on?D[1]:D[0],p={x,br,el};nx=p;el.src=x.img;el.alt=x.m+(x.f?' in '+x.f:'');
  p.hp=Promise.race([Promise.all([el.decode?el.decode().catch(()=>{}):0,dec(br.logo)]),new Promise(r=>setTimeout(r,2500))]).then(()=>{if(nx!==p||busy||!vmOn())return null;
   return VM.prep({root:hv,bike:{oldEl:on,newEl:el,to:el.currentSrc||el.src},logo:{el:lg,to:br.logo}})}).catch(()=>null)}
 const done=()=>{busy=0;due=performance.now()+STAND;arm();setTimeout(prepNext,700)};
 function fire(){const p=nx;if(!p){prepNext();return}nx=null;busy=1;last=p.x.img;
  p.hp.then(h=>{const el=p.el,logo=p.br.logo;liveSoon($('#hLive'),p.x.st==='bestellt');
   if(vmOn()){const o=on;on=el;(h&&!h.dead()?h.play():VM.run({root:hv,bike:{oldEl:o,newEl:el,to:el.currentSrc||el.src},logo:{el:lg,to:logo}})).then(done);return}
   on.classList.add('off');lg.classList.add('swap');on=el;setTimeout(()=>{lg.src=logo;requestAnimationFrame(()=>{el.classList.remove('off');lg.classList.remove('swap');done()})},300)})}
 SR.subs.push(prepNext);window.VMhero=()=>{if(!busy)fire()};
 function arm(){clearTimeout(arm.t);arm.t=setTimeout(function k(){if(busy)return;if(ok()&&!nx)prepNext();if(ok()&&nx&&performance.now()>=due-4)fire();else arm.t=setTimeout(k,Math.max(4,Math.min(100,due-performance.now())))},Math.max(0,due-performance.now()))}arm();
 setTimeout(()=>{if(window.VM&&VM.warm&&cur==='start')VM.warm(hv,bs[0],lg)},1500);
 const bq=berlin(),{d,m}=bq,q=$('#qkHours'),TD=slotsAt(bq.y,bq.mo,bq.dd,d);if(q){const op=TD.some(([a,b])=>m>=a&&m<b);q.innerHTML='<i class="qd'+(op?' on':'')+'"></i>'+(op?'Jetzt geöffnet':'Heute: '+(TD.length?TD.map(([a,b])=>hm(a)+'–'+hm(b)).join(' · '):'geschlossen'))}})();

/* ================= AUF LAGER (Modelle mit Varianten, ohne Stückzahlen) ================= */
const LG={M:[],list:[],ok:false,load:null,f:{q:'',mk:'',rf:'',gr:'',nur:false,deal:false,sort:'neu'},i:-1,vi:0};
const BRK=[[/i:?\s?sy/i,'isy'],[/ktm/i,'ktm'],[/qio/i,'qio'],[/velo\s*de\s*ville|vdv/i,'vdv'],[/van\s*raam/i,'vanraam'],[/gudereit/i,'gudereit'],[/victoria/i,'victoria'],[/stevens/i,'stevens']];
const lgBrand=m=>{const x=BRK.find(([re])=>re.test(m||''));return x?BR.find(b=>b.k===x[1]):null};
const lgMkName=r=>(lgBrand(r.marke)||{n:r.marke}).n;
/* Bild nur, wenn Marke UND Rahmenform zum vorhandenen Foto passen – sonst Platzhalter mit Logo */
/* Nur das exakte Herstellerfoto (Modell + Modelljahr + Farbe, Feld bild) – sonst Platzhalter, nie ein ähnliches Rad */
const LG_LOGO={Stevens:'img/marke-stevens.svg'};
/* Tiry 03.12.2026: Bild passt zur gewählten Rahmenform/Größe – bei Filter „Trapez“ nie ein Tiefeinsteiger-Foto */
/* Leuchtkraft einer Farbe 0…1 (Tiry 03.12.2026: vorne immer ein farbiges Rad – nie Grau/Schwarz/Weiß/Braun, wenn eine bunte Farbe auf Lager ist) */
const LGBUNT=new Map();function lgBunt(t){const k=String(t||'').toLowerCase();if(LGBUNT.has(k))return LGBUNT.get(k);const h=lgFarbe(t),R=parseInt(h.slice(1,3),16)/255,G=parseInt(h.slice(3,5),16)/255,B=parseInt(h.slice(5,7),16)/255,mx=Math.max(R,G,B),mn=Math.min(R,G,B),C=mx-mn;
 let hu=0;if(C){hu=mx===R?((G-B)/C+6)%6:mx===G?(B-R)/C+2:(R-G)/C+4;hu*=60}let v=C<.15?0:C;if(v&&hu>=12&&hu<=55&&C<.45)v*=.3;/* Braun/Beige/Bronze = farblos */LGBUNT.set(k,v);return v}
function lgVSc(x,f){f=f||{};const l=x.status!=='bestellt';return (f.rf&&x.rahmen===f.rf?64:0)+(f.gr&&lgGrK(x.gr)===f.gr&&l?32:0)+(f.deal&&x.angebot?16:0)+(l?8:0)+(x.bild?4:0)+(l&&!x.res?3.9*lgBunt(x.farbe):0)}
function lgVBest(m,f){const v=m.v||[];let b=0,s=-1;v.forEach((x,i)=>{const c=lgVSc(x,f);if(c>s){s=c;b=i}});return b}
function lgImg(m,vi,f){const v=m.v||[];if(vi!=null){const x=v[vi];if(x&&x.bild)return x.bild;if(!x)return '';const y=v.find(z=>z.bild&&z.rahmen===x.rahmen);return y?y.bild:''}
 if(f&&f.rf){const y=v.filter(z=>z.bild&&z.rahmen===f.rf).sort((a,b)=>lgVSc(b,f)-lgVSc(a,f))[0];return y?y.bild:''}
 const y=v.filter(z=>z.bild).sort((a,b)=>lgVSc(b,f)-lgVSc(a,f))[0];return y?y.bild:''}
const FARB=[[/schwarz|black|anthrazit|graphit/i,'#23252B'],[/wei(ß|ss)|white|creme|cream/i,'#F4F1EA'],[/silber|silver|alu/i,'#B9BDC4'],[/grau|grey|gray/i,'#8C9097'],[/t(ü|ue)rkis|turquoise|aqua|mint/i,'#2CC5C0'],[/petrol/i,'#1F6F78'],[/blau|blue/i,'#3A6FD8'],[/oliv|olive/i,'#7A7F3A'],[/gr(ü|ue)n|green/i,'#2F7D4F'],[/ros(é|e)|rosa|pink/i,'#E6A3C8'],[/rot|red/i,'#C8102E'],[/orange/i,'#F07A1A'],[/gelb|yellow|gold/i,'#E8B923'],[/beige|sand|champagner/i,'#D9C3A0'],[/lila|violett|purple|lavendel/i,'#8E6CC9'],[/braun|brown/i,'#7A5236']];
/* Farberkennung aus der KI-Zentrale (Veloport-/Herstellernamen, Klammer = Akzent, zuerst genannte Farbe gewinnt) */
let FARB_C=new Map();
const FARB_NAMEN=[['pepper black','#1b1b1d'],['diamond black','#16171a'],['night black','#141518'],['deep black','#101012'],['lazer black','#121214'],['stealth black','#151517'],['velvet black','#141416'],['phantom black','#121214'],['universe black','#121216'],['black gold','#1a1a1a'],['tiefschwarz','#0f0f10'],
 ['emerald grey','#55655f'],['machine grey','#6f747a'],['maschine grey','#6f747a'],['stone basalt','#55595d'],['basalt','#55595d'],['lead metal','#575a5f'],['cloud grey','#a9afb5'],['arctic grey','#b8c0c6'],['marble grey','#9b9c9e'],['slate grey','#5d6770'],['meteor grey','#6e7378'],['granite grey','#676767'],['midnight grey','#3f4148'],['foggy grey','#b6bbbf'],['moss grey','#6b7466'],['moosgrau','#6b7466'],['eco grey','#7d8278'],['steel grey','#6c7378'],['urano grey','#7a7f86'],['iron glimmer','#4f5357'],['wet asphalt','#3e4247'],['wet-asphalt','#3e4247'],['lavagrau','#5a5c5e'],['bluegrey','#6b7f95'],['moon rock','#9b9b97'],['stardust','#9ea3b0'],['dark sea','#2e4a55'],['oyster grey','#9a9c9a'],
 ['cosmos blue','#2b4a8b'],['night blue','#1e2a4a'],['nightblue','#1e2a4a'],['nachtblau','#1e2a4a'],['riviera blue','#2f7bb8'],['ice blue','#a9d6f5'],['ocean blue','#1f5f8b'],['ozeanblau','#1f5f8b'],['dusty blue','#7a9bb5'],['galactic blue','#2a3f8f'],['retro blue','#4a7fb5'],['urban blue','#3d5a80'],['vital blue','#2d6db5'],['vitalblue','#2d6db5'],['petrol blue','#1f5f6b'],['deep sea blue','#123c63'],['glacier blue','#9fc6e0'],['horizon blue','#5a9bd5'],['sky blue','#87ceeb'],['beryllblau','#3d7ba8'],['beryl blue','#3d7ba8'],['azurblau','#2f86d6'],['wasserblau','#64a8d8'],['dunkelblau','#1e2f5a'],['hellblau','#7fb6e8'],['lightblue','#7fb6e8'],['metallic blue','#2c5aa0'],['silver blue','#8fa7c4'],
 ['opal green','#7fb8a4'],['chrome green','#3e6b48'],['british green','#1f4d36'],['britsh green','#1f4d36'],['brith green','#1f4d36'],['britischgrün','#1f4d36'],['froggy green','#6dbe45'],['sage green','#9caf88'],['racing green','#0f5132'],['forest green','#228b22'],['emerald green','#1f7a4d'],['emmerald green','#1f7a4d'],['oxygen green','#5fb37d'],['darkmore green','#2f4f3a'],['dark olive','#4b5320'],['light olive','#8a9a5b'],['olive pearl','#6b7350'],['olive green','#708238'],['jungle green','#29ab87'],['venom green','#6cbf3a'],['lime green','#a4d93b'],['mint green','#98e2c6'],['ice green','#a8dcc4'],['eucalyptus green','#5f8575'],['deep green','#1e4d2b'],['soft mint','#a8e6cf'],['faded mint','#b4dccb'],['fadet mint','#b4dccb'],['fedded mint','#b4dccb'],['feded mint','#b4dccb'],['diamantgrün','#1f7a4d'],['dormantgrün','#4e6b45'],['kiwi','#8ee53f'],['hellgrün','#8fd46b'],['lightgreen','#8fd46b'],['neon green','#4dff4d'],['neon-grün','#4dff4d'],['lemon grün','#c8e64a'],['bright teal','#00a3a3'],['dark cyan','#008b8b'],['shiny petrol','#1f7a85'],
 ['berry red','#8e1b3a'],['poppy red','#e03c31'],['imola red','#c8102e'],['imola rot','#c8102e'],['scarlet red','#d7263d'],['scarlett red','#d7263d'],['shining red','#e3242b'],['racing red','#d3212c'],['ruby red','#9b111e'],['wine red','#722f37'],['weinrot','#722f37'],['bordeaux','#6d1a2a'],['wild cherry','#8b1e3f'],['deep red','#8b0000'],['hot pepper red','#c1121f'],['mercury red','#b3122e'],['ferrarirot','#d40000'],['ferrarierot','#d40000'],['ferrari red','#d40000'],['planetrot','#b8202f'],['night red','#6e1423'],
 ['happy orange','#ff8a1e'],['juicy orange','#ff8c1a'],['burnt orange','#cc5500'],['fire orange','#ff5a1f'],['fresh orange','#ff9a2e'],['reinorange','#ff7a00'],['gelborange','#ffa500'],
 ['sunny yellow','#f7c82b'],['melon yellow','#f5d547'],['melonengelb','#f5d547'],['sonnengelb','#f7c82b'],['bitter lemon','#e5e34a'],['lemon','#f2e14c'],['neon yellow','#e8ff3a'],['neon-gelb','#e8ff3a'],
 ['pop art white','#f2f2ee'],['pure white','#f7f7f5'],['seashell white','#f4ede4'],['seashellwhite','#f4ede4'],['crystal white','#f7f7f7'],['chrystalwhite','#f7f7f7'],['lunar white','#ecece8'],['metallic white','#eceef0'],['carrara white','#f3f3f0'],['cararra white','#f3f3f0'],['misty white','#eef0f2'],['pearlwhite','#f2efe8'],['aluweiß','#e6e6e2'],['aluweis','#e6e6e2'],['weißalu','#e6e6e2'],['aluminiumweiß','#e6e6e2'],['aluminiumweiss','#e6e6e2'],['weissaluminium','#e6e6e2'],['hellelfenbein','#f3ebd3'],['elfenbein','#f0e6c8'],['creamy beige','#e8dcc2'],
 ['sweet lavender','#b9a7e0'],['french lavender','#a98bd6'],['velvet purple','#5b2a86'],['speed violet','#6a3fb5'],['deep violet','#4b2a7a'],['dark violett','#4b2a7a'],['pink punch','#ff4f9a'],['flash pink','#ff3e9a'],['chrome pink','#e05aa0'],['fandango','#b53389'],['fuchsia','#c21e8c'],['rose','#e8a0b4'],
 ['platin bronze','#8c7356'],['mocca brown','#6b4a3a'],['sahara brown','#a97b50'],['copper brown','#8a5a3b'],['oak','#8b6a43'],['muddy','#6b5a45'],['cape town','#b39b7a'],['dusty road','#b49a78'],['python','#8a7f5a'],['champagne','#e8d9b5'],['champagner','#e8d9b5'],['sunset','#e0a96d'],
 ['royal teal','#0e7c86'],['teal','#008080'],['turquoise','#2ec4b6'],['darkslategrey','#2f4f4f'],['dessert','#c9b18a'],['desert','#c9b18a'],['elderberry','#4a2c3a'],['enzianblau','#1f4fa0'],['ferarrirot','#d40000'],['verkehrsrot','#bb1e10'],['kirschrot','#9b1b30'],['kristallrot','#c41e3a'],['goldgelb','#e8b10f'],['hellbraun','#a9744f'],['dunkelgrau','#4a4d52'],['hellgrau','#b8bcc0'],['lightgrey','#b8bcc0'],['crystalgrey','#a9adb2'],['seidengrau','#b5b8b1'],['taubenblau','#6f8fa8'],['lotusgrün','#6aa36f'],['frozen moss','#7a8f6a'],['curry','#d6a12a'],['lavender','#b9a7e0'],['reinweiß','#f7f7f5'],['reinweiss','#f7f7f5'],['antrazit','#3b3f44'],['antrazhit','#3b3f44'],['ud carbon','#2b2b2b'],['carbon','#2b2b2b'],['graphit','#474a4f'],['anthrazite','#3b3f44'],['anthracite','#3b3f44'],['anthrazit','#3b3f44'],['electric silver','#c7ccd1'],['vogue silver','#bfc3c8'],['cast silver','#b9bec4'],['silbergrau','#a3a8ae'],['silvergrey','#a3a8ae'],['silver grey','#a3a8ae'],['titan','#8d8f92'],
 ['schwarz','#16171a'],['black','#16171a'],['weiß','#f5f5f3'],['weiss','#f5f5f3'],['weis','#f5f5f3'],['white','#f5f5f3'],['creme','#f0e6cc'],['grau','#8a8f95'],['grey','#8a8f95'],['gray','#8a8f95'],['silber','#c0c4c8'],['silver','#c0c4c8'],['alu','#cfd2d5'],['petrol','#1f6f78'],['türkis','#2ec4b6'],['tuerkis','#2ec4b6'],['pastelltürkis','#8fd8cf'],['mint','#98e2c6'],['navy','#1e2f5a'],['blau','#2e6fd8'],['blue','#2e6fd8'],['oliv','#708238'],['olive','#708238'],['lime','#a4d93b'],['grün','#3fa34d'],['gruen','#3fa34d'],['green','#3fa34d'],['gelb','#f2c318'],['yellow','#f2c318'],['orange','#ff7a1a'],['rot','#d7263d'],['red','#d7263d'],['lila','#8a4fd1'],['violett','#8a4fd1'],['violet','#8a4fd1'],['purple','#8a4fd1'],['pink','#f05aa0'],['rosa','#f29bbf'],['magenta','#d4268a'],['braun','#7b4b2a'],['brown','#7b4b2a'],['kupfer','#b87333'],['copper','#b87333'],['beige','#e5d3b3'],['sand','#d9c49a'],['gold','#d4af37'],['bronze','#a97142']];
function farbeInfo(t){const k=String(t||'').trim().toLowerCase();if(FARB_C.has(k))return FARB_C.get(k);
 const s=k.replace(/\([^)]*\)?/g,' ').replace(/^m>\s*/,'');let best=null;
 for(const [n,c] of FARB_NAMEN){const i=s.search(new RegExp('(^|[^a-zäöüß])'+n.replace(/[-]/g,'\\-')+'(?![a-zäöüß])'));if(i<0)continue;if(!best||i<best.i||(i===best.i&&n.length>best.n.length))best={i,n,c}}
 /* zusammengeschriebene Namen (Emeraldgreen, Neongrün, Hellgrau, Kirschrot, stonebasalt …): ohne Wortgrenzen, Leer-/Bindestriche ignoriert */
 if(!best){const s2=s.replace(/[\s\-_]/g,'');for(const [n,c] of FARB_NAMEN){const n2=n.replace(/[\s\-]/g,'');if(n2.length<3)continue;const i=s2.indexOf(n2);if(i<0)continue;if(!best||i<best.i||(i===best.i&&n2.length>best.n.length))best={i,n:n2,c}}}
 let r=null;if(best){const h=best.c,R=parseInt(h.slice(1,3),16),G=parseInt(h.slice(3,5),16),B=parseInt(h.slice(5,7),16),L=(0.2126*R+0.7152*G+0.0722*B)/255;
  const mix=(x,a)=>Math.round(x+(255-x)*a);const a=L<0.22?0.62:L<0.35?0.4:0;r={c:h,t:a?'#'+[R,G,B].map(x=>mix(x,a).toString(16).padStart(2,'0')).join(''):h,dunkel:L<0.22,hell:L>0.85}}
 if(FARB_C.size>3000)FARB_C.clear();FARB_C.set(k,r);return r}
const lgFarbe=f=>{const r=farbeInfo(f);if(r)return r.c;const x=FARB.find(([re])=>re.test(String(f||'').replace(/\([^)]*\)?/g,' ')));return x?x[1]:'#9AA0A8'};
const eur=n=>n==null?'':n.toLocaleString('de-DE')+' €';
const vP=v=>v.angebot||v.preis||0;
function lgNorm1(d){let R=d.raeder;
 if(!R&&d.modelle){R=[];d.modelle.forEach(m=>(m.varianten||[]).forEach(v=>R.push(Object.assign({},m,v,{varianten:undefined}))))}
 const hr=x=>{if(x&&x.rahmen)x.rahmen=String(x.rahmen).replace(/\bDiamant\b/gi,'Herren')};/* Tiry 01.12.2026: Diamant heißt beim Kunden „Herren“ */
 R=(R||[]).map(r=>{r=Object.assign({},r);hr(r);if(r.farben)r.farben=r.farben.map(f=>{f=Object.assign({},f);hr(f);return f});return r});
 return R.map((r,i)=>{const base=Object.assign({},r,{farben:undefined});const v=r.farben?r.farben.map(f=>Object.assign({},base,f)):[r];
  const lager=v.some(x=>x.status!=='bestellt');const ps=v.map(vP).filter(Boolean);const js=[...new Set(v.map(x=>x.jahr).filter(Boolean))].sort();
  const abs=v.filter(x=>x.status==='bestellt'&&x.ab).map(x=>x.ab).sort();
  return Object.assign({},base,v[0],{_i:i,v,lager,deal:v.some(x=>x.angebot),minP:ps.length?Math.min(...ps):null,multiP:new Set(ps).size>1,ab:lager?'':(abs[0]||''),
   jahr:js.length>1?js[0]+'–'+js[js.length-1]:(js[0]||''),grs:r.gr?[r.gr]:[],fs:[...new Map(v.filter(x=>x.farbe).map(x=>[x.farbe.toLowerCase(),x.farbe])).values()]})})}
/* Ein Modell = eine Karte: alle Größen, Rahmenformen und Farben als Auswahl im Detail (gebraucht/Vorführrad bleiben eigene Karten) */
const lgGrN=g=>{const n=parseFloat(String(g||'').replace(',','.').replace(/^[^\d]*/,''));return isFinite(n)?n:999};
/* Größe vereinheitlicht für den Filter: "XL / 53 cm", "H 53", "53 cm" -> "53 cm"; Zoll bleibt Zoll */
const lgGrK=g=>{g=String(g||'').trim();if(!g)return '';if(/"|''|zoll/i.test(g)){const n=g.match(/\d+(?:[.,]\d+)?/);return n?n[0]+'"':g}const n=g.match(/\d+(?:[.,]\d+)?/g);return n?n[n.length-1]+' cm':g.toUpperCase()};
const lgSz=x=>[x.gr,x.rahmen].filter(Boolean).join(' · ');
function lgNorm(d){const C=lgNorm1(d),G=new Map(),n=t=>String(t||'').toLowerCase().replace(/[^a-z0-9+]/g,'');
 C.forEach(c=>{const k=[n(c.marke),n(c.modell),c.gebraucht?'g':'',c.vorfuehr?'v':''].join('|');const g=G.get(k);if(g)g.push(c);else G.set(k,[c])});
 return [...G.values()].map((cs,i)=>{const v0=cs.flatMap(c=>c.v),spec=[...new Set(v0.map(x=>x.rahmen).filter(r=>r&&r!=='Unisex'))];
  if(spec.length===1)v0.forEach(x=>{if(!x.rahmen||x.rahmen==='Unisex')x.rahmen=spec[0]});/* fehlende/allgemeine Rahmenform = die einzige konkrete */
  /* gleiche Farbe + Größe + Rahmen aus verschiedenen Jahrgängen = für den Kunden dasselbe Rad -> nur einmal (frei + im Laden + günstigster gewinnt) */
  const best={},rk=x=>(x.status!=='bestellt'?4:0)+(x.res?0:2)+(x.angebot?1:0);
  v0.forEach(x=>{const k=n(x.farbe)+'|'+(x.gr||'')+'|'+(x.rahmen||''),o=best[k];if(!o||rk(x)>rk(o)||(rk(x)===rk(o)&&vP(x)&&vP(x)<vP(o)))best[k]=x});
  v0.length=0;v0.push(...Object.values(best));
  const v=v0.sort((a,b)=>lgGrN(a.gr)-lgGrN(b.gr)||String(a.rahmen||'').localeCompare(String(b.rahmen||''))||(a.status==='bestellt')-(b.status==='bestellt'));
  const lager=v.some(x=>x.status!=='bestellt'),ps=v.map(vP).filter(Boolean),js=[...new Set(v.map(x=>x.jahr).filter(Boolean))].sort(),abs=v.filter(x=>x.status==='bestellt'&&x.ab).map(x=>x.ab).sort();
  const grs=[...new Set(v.map(x=>x.gr).filter(Boolean))],rfs=[...new Set(v.map(x=>x.rahmen).filter(Boolean))];
  return Object.assign({},cs[0],{_i:Math.min(...cs.map(c=>c._i)),v,lager,deal:v.some(x=>x.angebot),minP:ps.length?Math.min(...ps):null,multiP:new Set(ps).size>1,ab:lager?'':(abs[0]||''),
   jahr:js.length>1?js[0]+'–'+js[js.length-1]:(js[0]||''),grs,rfs,rahmen:rfs.join(' / '),sz:[...new Set(v.map(lgSz))],fs:[...new Map(v.filter(x=>x.farbe).map(x=>[x.farbe.toLowerCase(),x.farbe])).values()]})}).sort((a,b)=>a._i-b._i).map((m,i)=>Object.assign(m,{_i:i}))}
const lgInline=()=>{const e=document.getElementById('bestandData');if(!e)throw 0;return JSON.parse(e.textContent)};
/* Foto-Zuordnung (Bilder-Agent): Marke|Modell|Jahr|Farbe -> Bild. Gilt für Datei- UND Firebase-Bestand; "" = Bild entfernt. Admin-Fotos (fs:) haben Vorrang. */
const BMAP=(()=>{try{return JSON.parse(document.getElementById('bilderData').textContent)||{}}catch(_){return {}}})();
function bmKey(m,mo,j,f){const n=t=>String(t==null?'':t).toLowerCase().replace(/[^a-z0-9]+/g,'');return [m,mo,j,f].map(n).join('|')}
function bmApply(d){(d&&d.raeder||[]).forEach(r=>(r.farben||[]).forEach(v=>{let k=bmKey(r.marke,r.modell,v.jahr,v.farbe);const rf=String(v.rahmen||r.rahmen||'').toLowerCase().replace(/diamant/g,'herren').replace(/[^a-z0-9]+/g,'');if((k+'|'+rf) in BMAP)k+='|'+rf;if(!(k in BMAP))return;if(v.bild&&!/^img\/bestand\//.test(v.bild))return;if(BMAP[k])v.bild=BMAP[k];else delete v.bild}));return d}
function lgLoad(){if(LG.load)return LG.load;LG.load=Promise.resolve().then(()=>{const d=lgInline();if(!d||!Array.isArray(d.raeder))throw 0;LG.D=bmApply(d);lgApply()}).catch(()=>{$('#lgGrid').innerHTML='<p class="lgempty">Der Bestand konnte gerade nicht geladen werden. Ruf uns gern an: 07271 78033.</p>'});return LG.load}
/* Kachel „Auf Lager“: echte Räder aus dem Bestand (mit Bild, im Laden) in zufälliger Reihenfolge; Schild folgt der Kachel */
const QL={p:[],i:0,t:0};
function qlFill(){const box=$('#qBk');if(!box||!LG.M)return;const G={},S=new Set();
 LG.M.forEach(m=>{const k=(lgBrand(m.marke+' '+m.modell)||{k:String(m.marke||'').toLowerCase()}).k;(m.v||[]).forEach(x=>{if(x.bild&&x.status!=='bestellt'&&!S.has(x.bild)){S.add(x.bild);(G[k]=G[k]||[]).push(x.bild)}})});
 QL.g=G;QL.b={};QL.lb={};QL.p=Object.keys(G);if(!QL.p.length)return;qlNext();clearInterval(QL.t);QL.t=setInterval(()=>{if(cur==='start'&&!document.hidden)qlNext()},2800)}
function qlNext(){const box=$('#qBk');if(!box||!QL.p.length)return;
 const k=bagNext(QL.b,QL.p),L=QL.g[k];let c=L.filter(y=>y!==QL.lb[k]);if(!c.length)c=L;const src=c[srRnd(c.length)];QL.lb[k]=src;
 /* Tiry 14.11.2026: zwei feste Bilder im Wechsel statt neue Elemente – sonst flackern am Handy die Nachbarkacheln */
 if(!QL.im){QL.im=[0,1].map(()=>{const e=document.createElement('img');e.alt='';e.decoding='async';e.loading='lazy';e.width=400;e.height=260;box.appendChild(e);return e});QL.n=0}
 const pre=new Image();pre.decoding='async';
 pre.onload=()=>{const go=()=>{const o=QL.im[QL.n],im=QL.im[QL.n^1];QL.n^=1;im.classList.remove('qout','qin');im.src=PV(src,Math.min(190,innerWidth*.34));o.classList.remove('qin');o.classList.add('qout');requestAnimationFrame(()=>requestAnimationFrame(()=>im.classList.add('qin')))};pre.decode?pre.decode().then(go,go):go()};
 pre.onerror=()=>{const i=L.indexOf(src);if(i>=0)L.splice(i,1);if(!L.length){delete QL.g[k];QL.p=QL.p.filter(j=>j!==k);QL.b.q=null}};pre.src=PV(src,Math.min(190,innerWidth*.34))}
function lgApply(){const d=admMerge(admBase());LG.M=lgNorm(d);LG.ok=true;
 $('#lgStand').textContent=/^\d/.test(d.stand||'')?'Stand '+d.stand:(d.stand||'aktuell');const hw=d.hinweis||(d.quelle==='Beispieldaten'?'Sobald der Veloport-Export eingespielt ist, steht hier euer echter Bestand.':'');$('#lgDemo').hidden=!hw;$('#lgDemoT').innerHTML='<b>'+(d.quelle==='Beispieldaten'?'Beispieldaten.':'Hinweis:')+'</b> '+esc(hw);
 const nL=LG.M.filter(m=>m.lager).length,nB=LG.M.length-nL,nD=LG.M.filter(m=>m.deal).length,nMk=new Set(LG.M.map(lgMkName)).size;
 const A=(admBase()||{}).anzahl;$('#lgNum').innerHTML=(A?'<span><b>'+A.lager+'</b> Räder im Laden</span>'+(A.bestellt?'<span><b>'+A.bestellt+'</b> Räder bestellt</span>':''):'<span><b>'+nL+'</b> Modelle sofort verfügbar</span>'+(nB?'<span><b>'+nB+'</b> Lieferung ausstehend</span>':''))+'<span><b>'+nMk+'</b> Marken</span>';
 $('#lgDealsN').textContent=nD?'Reduzierte Räder':'Aktuell keine';$('#lgDeals').hidden=!nD;
 const mx=Math.max(0,...LG.M.flatMap(m=>m.v||[]).filter(x=>x.angebot&&x.preis>x.angebot).map(x=>x.preis-x.angebot));const se=$('#lgDealsS');se.hidden=!mx;if(mx)se.textContent='bis zu '+eur(mx)+' sparen';
 const q=$('#qkLager');if(q)q.textContent='Jetzt auf Lager ansehen';
 if(!QL.p.length)qlFill();
 lgChips()}
function lgChips(){const F=LG.f,pr=F.rf||F.gr,mk=[...new Set(LG.M.filter(m=>!pr||lgMkName(m)===F.mk||lgOk(m,Object.assign({},F,{mk:'',q:''}))).map(lgMkName))].sort((a,b)=>a.localeCompare(b,'de'));
 $('#lgMk').innerHTML=(LG.f.deal?'<button type="button" class="dealx" data-dealx title="Sonderangebote-Filter ausschalten">% Nur Angebote <span aria-hidden="true">✕</span></button>':'')+'<button type="button" data-mk="" class="'+(LG.f.mk?'':'on')+'">Alle Marken</button>'+mk.map(n=>{const b=BR.find(x=>x.n===n);return '<button type="button" data-mk="'+esc(n)+'" title="'+esc(n)+'" class="'+(LG.f.mk===n?'on':'')+((b||LG_LOGO[n])?' lgo':'')+'">'+((b||LG_LOGO[n])?'<img'+WH((b?b.logo:LG_LOGO[n]))+' loading="lazy" decoding="async" src="'+(b?b.logo:LG_LOGO[n])+'" alt="'+esc(n)+'">':'<span>'+esc(n)+'</span>')+'</button>'}).join('');
 const rf=[...new Set(LG.M.flatMap(m=>m.rfs||[]))];
 $('#lgRf').innerHTML=rf.length>1?'<button type="button" data-rf="" class="'+(LG.f.rf?'':'on')+'">Alle Rahmen</button>'+rf.map(x=>'<button type="button" data-rf="'+esc(x)+'" class="'+(LG.f.rf===x?'on':'')+'">'+esc(x)+'</button>').join(''):'';
 const gr=[...new Set(LG.M.flatMap(m=>m.v.filter(x=>x.status!=='bestellt'&&(!F.rf||x.rahmen===F.rf)).map(x=>lgGrK(x.gr)).filter(x=>x&&x!=='M'&&x!=='16"')))].sort((a,b)=>(/"/.test(a)-/"/.test(b))||lgGrN(a)-lgGrN(b)||a.localeCompare(b));
 if(LG.f.gr&&!gr.includes(LG.f.gr))LG.f.gr='';
 $('#lgGr').innerHTML=gr.length>1?'<button type="button" data-gr="" class="'+(LG.f.gr?'':'on')+'">Alle Größen</button>'+gr.map(x=>'<button type="button" data-gr="'+esc(x)+'" class="'+(LG.f.gr===x?'on':'')+'">'+esc(x)+'</button>').join(''):'';
 const d=$('#lgDeals');d.classList.toggle('on',LG.f.deal);d.setAttribute('aria-pressed',String(LG.f.deal));$('#lgDealsT').textContent=LG.f.deal?'Alle Räder zeigen':'Sonderangebote';$('#lgDealsK').textContent=LG.f.deal?'Sonderangebote aktiv':'Nur solange vorrätig';}
/* Ein Modell passt zu den Filtern f? (Tiry 01.12.2026: Rahmenform und Größe gehen vor Marke) */
function lgOk(m,f){const q=String(f.q||'').toLowerCase().trim().split(/\s+/).filter(Boolean);
 return (!f.mk||lgMkName(m)===f.mk)&&(!f.rf||(m.rfs||[]).includes(f.rf))&&(!f.gr||m.v.some(x=>x.status!=='bestellt'&&lgGrK(x.gr)===f.gr&&(!f.rf||x.rahmen===f.rf)))&&(!f.nur||m.lager)&&(!f.deal||m.deal)&&q.every(w=>[m.marke,m.modell,m.rahmen,m.jahr,...m.grs,...m.fs].join(' ').toLowerCase().includes(w))}
const lgAny=f=>LG.M.some(m=>lgOk(m,f));
/* Kunde wählt Rahmenform/Größe: passt die andere Angabe nicht dazu, fällt sie weg; passt die Marke nicht, fällt die Marke weg */
function lgPrim(k){const f=LG.f,o=k==='rf'?'gr':'rf';if(f[o]&&!lgAny(Object.assign({},f,{mk:'',q:''})))f[o]='';if(f.mk&&!lgAny(f))f.mk='';if(!lgAny(f)){f.q='';f.deal=false;f.nur=false;$('#lgQ').value='';$('#lgNur').checked=false}}
function lgFilter(){const f=LG.f;
 let L=LG.M.filter(m=>lgOk(m,f));
 if(f.sort==='pa')L.sort((a,b)=>(a.minP||9e9)-(b.minP||9e9));else if(f.sort==='pd')L.sort((a,b)=>(b.minP||0)-(a.minP||0));else if(f.sort==='mk')L.sort((a,b)=>(a.marke+a.modell).localeCompare(b.marke+b.modell,'de'));
 else L.sort((a,b)=>(!b.lager-!a.lager)*-1||(b.deal-a.deal)||a._i-b._i);
 return L}
function lgStat(lager,ab){return lager?'<span class="bd ok">Sofort verfügbar</span>':'<span class="bd z">Lieferung ausstehend'+(ab?' · voraussichtl. '+esc(ab):'')+'</span>'}
/* Karten-Schilder schlank (Tiry 15.11.2026): sofort verfügbar = grüner Punkt, Sonderangebot = Ersparnis in € */
function lgSave(m){const S=m.v.filter(x=>x.angebot&&x.preis>x.angebot).map(x=>x.preis-x.angebot);if(!S.length)return '';const mx=Math.max(...S);return (S.some(v=>v!==mx)?'bis ':'')+'–'+eur(mx)}
function lgBadgesM(m){const vl=m.v.filter(x=>x.status!=='bestellt');return (m.lager?'<span class="bd ok dt" role="img" title="Sofort verfügbar" aria-label="Sofort verfügbar"><i></i></span>':lgStat(m.lager,m.ab))+(vl.length&&vl.every(x=>x.res)?'<span class="bd rs">Reserviert</span>':'')+(m.deal?'<span class="bd an">'+(lgSave(m)||'Sonderangebot')+'</span>':'')+(m.v.some(x=>x.vorfuehr)?'<span class="bd vf">Vorführrad</span>':'')+(m.v.some(x=>x.gebraucht)?'<span class="bd gb">Gebraucht</span>':'')}
function lgPriceM(m){const d=m.v.filter(x=>x.angebot).sort((a,b)=>a.angebot-b.angebot)[0];
 if(d)return '<span class="lgpr"><span class="uvw"><small class="uvp">UVP</small> <s>'+eur(d.preis)+'</s></span><b class="an">'+(m.multiP?'<em>ab</em> ':'')+eur(d.angebot)+'<sup class="ast" title="Nicht bei Leasing & Finanzierung">*</sup></b></span>';
 return m.minP?'<span class="lgpr"><b>'+(m.multiP?'<em>ab</em> ':'')+eur(m.minP)+'</b></span>':'<span class="lgpr"><b>Preis auf Anfrage</b></span>'}
function lgRender(){if(!LG.ok)return;const L=LG.list=lgFilter();const g=$('#lgGrid');
 if(!L.length){g.innerHTML='<p class="lgempty">'+(LG.f.deal?'Aktuell gibt es dazu keine Sonderangebote.':'Kein Rad passt zu diesen Filtern.')+' <button type="button" class="ghost" id="lgReset">Filter zurücksetzen</button></p>';return}
 g.innerHTML=L.map((m,k)=>{const b=lgBrand(m.marke),im=lgImg(m,null,LG.f);return '<article class="lgc'+(m.deal?' deal':'')+'" data-k="'+k+'" style="--ac:'+(b?b.c:'#8C9097')+';--d:'+Math.min(k,12)*0.04+'s" aria-label="'+esc(m.marke+' '+m.modell)+' ansehen">'+
  '<div class="lgst">'+'<button type="button" class="hrt'+(merkHas(mKey(m))?' on':'')+'" data-merk="'+esc(mKey(m))+'" aria-pressed="'+merkHas(mKey(m))+'" aria-label="'+esc(m.marke+' '+m.modell)+' merken">'+HEART+'</button>'+(b?'<img'+WH(b.logo)+' loading="lazy" decoding="async" class="wl" src="'+b.logo+'" alt="">':'')+(im?'<img'+WH(PV(im,300))+' decoding="async" class="bk" src="'+PV(im,300)+'" alt="" loading="lazy">':'<span class="phl">'+(b?'<img'+WH(b.logo)+' loading="lazy" decoding="async" src="'+b.logo+'" alt="">':'<b>'+esc(m.marke)+'</b>')+'<small>Foto folgt</small></span>')+'<div class="bds">'+lgBadgesM(m)+'</div></div>'+
  '<div class="lgin"><span class="mk">'+esc(m.marke)+'</span><h3>'+esc(m.modell)+'</h3><div class="sp">'+(m.grs.length?'<span>'+esc(m.grs.length>1?m.grs.length+' Größen: '+m.grs.join(' · '):m.grs[0])+'</span>':'')+(m.fs.length?'<span class="fs">'+m.fs.slice(0,8).map(f=>'<i title="'+esc(f)+'" style="background:'+lgFarbe(f)+'"></i>').join('')+(m.fs.length===1?esc(m.fs[0]):m.fs.length+' Farben')+'</span>':'')+(m.rahmen?'<span>'+esc(m.rahmen)+'</span>':'')+'</div>'+
  '<div class="ft">'+lgPriceM(m)+'<button type="button" class="go" aria-label="'+esc(m.marke+' '+m.modell)+' ansehen">Ansehen</button></div></div></article>'}).join('')}
function lgOpen(){lgLoad().then(()=>{lgChips();lgRender();if(RADK&&Array.isArray(LG.M)){const i=LG.M.findIndex(m=>rk(m)===RADK),vid=RADV;RADK=RADV=null;if(i>=0){lgOpenList(LG.M,i);const j=vid?LG.list[LG.i].v.findIndex(x=>String(x.id)===vid):-1;if(j>=0){LG.vi=j;lgStage();lgInfo()}}}})}
const rk=m=>admSlug(mKey(m).replace(/\|/g,' '));
/* Detailansicht im Showroom-Stil */
function lgInfo(){const m=LG.list[LG.i],v=m.v[LG.vi]||m.v[0];const row=(l,x,h)=>x?'<div><dt>'+l+'</dt><dd>'+(h||esc(x))+'</dd></div>':'';
 const sz=lgSz(v),inSz=m.v.map((x,j)=>[x,j]).filter(([x])=>lgSz(x)===sz);
 const groessen=m.sz.length>1?'<div class="lgvar"><span class="flab">Größe wählen</span><div class="vs">'+m.sz.map(z=>{const xs=m.v.map((x,j)=>[x,j]).filter(([x])=>lgSz(x)===z),ok=xs.some(([x])=>x.status!=='bestellt'&&!x.res),j0=(xs.find(([x])=>x.farbe===v.farbe)||xs.find(([x])=>x.status!=='bestellt')||xs[0])[1];
   return '<button type="button" data-vi="'+j0+'" class="'+(z===sz?'on':'')+'"><span>'+esc(z||'Standard')+'</span><small class="'+(ok?'ok':'z')+'">'+(ok?'verfügbar':'Lieferung ausstehend')+'</small></button>'}).join('')+'</div></div>':'';
 const farben=inSz.length>1?'<div class="lgvar"><span class="flab">Farbe wählen'+(m.sz.length>1?' · '+esc(sz):'')+'</span><div class="vs">'+inSz.map(([x,j])=>'<button type="button" data-vi="'+j+'" class="'+(j===LG.vi?'on':'')+'">'+(x.farbe?'<i style="background:'+lgFarbe(x.farbe)+'"></i>':'')+'<span>'+esc(x.farbe||'Ausführung')+'</span><small class="'+(x.res||x.status==='bestellt'?'z':'ok')+'">'+(x.res?'reserviert':x.status==='bestellt'?'Lieferung ausstehend':'verfügbar')+'</small></button>').join('')+'</div></div>':'';
 const auch='';
 $('#lgmInfo').innerHTML='<p class="eyebrow">'+esc(m.marke)+'</p><h2 id="lgmT">'+esc(m.modell)+'</h2><div class="bds">'+lgStat(v.status!=='bestellt',v.ab)+(v.res?'<span class="bd rs">Reserviert</span>':'')+(v.angebot?'<span class="bd an">Sonderangebot</span>':'')+(v.vorfuehr?'<span class="bd vf">Vorführrad</span>':'')+(v.gebraucht?'<span class="bd gb">Gebraucht</span>':'')+'</div>'+
  '<div class="lgm-price">'+(v.preis?'<span class="lgpr">'+(v.angebot?'<span class="uvw"><small class="uvp">UVP</small> <s>'+eur(v.preis)+'</s></span><b class="an">'+eur(v.angebot)+'</b>':'<b>'+eur(v.preis)+'</b>')+'</span>':'<span class="lgpr"><b>Preis auf Anfrage</b></span>')+(v.angebot?'<span class="sv">Du sparst '+eur(v.preis-v.angebot)+'</span><p class="anbox"><span aria-hidden="true">ⓘ</span><span><b>Aktionspreis gilt nicht bei Leasing &amp; Finanzierung.</b> Dafür gilt die UVP von '+eur(v.preis)+'.</span></p>':'')+'</div>'+groessen+farben+auch+
  '<dl class="lgm-spec">'+row('Rahmenhöhe',v.gr)+row('Farbe',v.farbe,'<i style="background:'+lgFarbe(v.farbe)+'"></i>'+esc(v.farbe||''))+row('Rahmenform',v.rahmen)+row('Art',v.typ)+row('Motor',v.motor)+row('Akku',v.akku)+row('Display',v.display)+row('Schaltung',v.schaltung)+row('Reifen',v.reifen)+row('Gewicht',v.gewicht)+row('Zul. Gesamtgewicht',v.zgg)+row('Kilometerstand',v.km)+row('Verfügbarkeit',1,v.res?'Reserviert – frag gern nach einem gleichen Rad':v.status==='bestellt'?'Lieferung ausstehend'+(v.ab?', voraussichtlich '+esc(v.ab):''):'Sofort, steht bei uns in Wörth')+'</dl>'+
  lgActHtml(m,v)+
  '<form class="lgm-form" id="lgmF" hidden novalidate><div class="fl"><span class="flab">Dein Wunsch</span><div class="choice" id="lgW"><button type="button" class="on" data-v="Kaufen">Kaufen</button><button type="button" data-v="Reservieren">Reservieren</button><button type="button" data-v="Probefahrt">Probefahrt</button><button type="button" data-v="Andere Größe/Farbe bestellen">Andere Größe/Farbe</button></div></div>'+
  '<div class="r2"><div class="fl"><label for="lgN">Name</label><input class="inp" id="lgN" autocomplete="name"></div><div class="fl"><label for="lgT">Telefon</label><input class="inp" id="lgT" type="tel" autocomplete="tel"></div></div>'+
  '<div class="fl"><label for="lgMsg">Nachricht (optional)</label><textarea class="inp" id="lgMsg" placeholder="z. B. Körpergröße, Wunschtermin …"></textarea></div><div class="err" id="lgE" role="alert"></div>'+
  '<div class="row"><button type="submit" class="cta wa" data-via="wa"><svg><use href="#i-chat"/></svg>Per WhatsApp senden</button><button type="submit" class="ghost" data-via="mail">Per E-Mail</button></div><p class="note">Oder anrufen: 07271 78033</p></form>'}
function lgShow(k,dir){const L=LG.list;if(!L.length)return;LG.i=(k+L.length)%L.length;const m=L[LG.i];LG.vi=lgVBest(m,LG.f);
 const b=lgBrand(m.marke),M=$('#lgm'),st=$('#lgmStage');M.style.setProperty('--ac',b?b.c:'#8C9097');
 lgStage();
 st.classList.remove('go-l','go-r');void st.offsetWidth;st.classList.add(dir<0?'go-r':'go-l');
 lgInfo();
 clearTimeout(LG.ht);if(M.hidden||!M.classList.contains('on')){M.hidden=false;document.body.style.overflow='hidden';requestAnimationFrame(()=>M.classList.add('on'));$('.lgm-x',M).focus()}}
function lgStage(){const m=LG.list[LG.i],b=lgBrand(m.marke),im=lgImg(m,LG.vi),st=$('#lgmStage');
 const bk=$('#lgmBk'),rf=$('#lgmRf'),wl=$('#lgmWl');bk.src=im||'';rf.src=im||'';bk.alt=m.marke+' '+m.modell;wl.src=b?b.logo:'';wl.hidden=!b;bk.hidden=rf.hidden=!im;
 let ph=$('.phm',st);if(!im){if(!ph){ph=document.createElement('div');ph.className='phm';st.append(ph)}ph.innerHTML=(b?'<img'+WH(b.logo)+' loading="lazy" decoding="async" src="'+b.logo+'" alt="">':'<b>'+esc(m.marke)+'</b>')+'<small>Foto folgt</small>';ph.hidden=false;wl.hidden=true}else if(ph)ph.hidden=true}
function lgClose(){if(location.hash.startsWith('#rad='))history.replaceState(null,'',location.pathname+location.search+'#lager');const m=$('#lgm');m.classList.remove('on');document.body.style.overflow='';clearTimeout(LG.ht);LG.ht=setTimeout(()=>{m.hidden=true},320)}
$('#lgGrid').addEventListener('click',e=>{if(e.target.closest('#lgReset')){LG.f={q:'',mk:'',rf:'',gr:'',nur:false,deal:false,sort:LG.f.sort};$('#lgQ').value='';$('#lgNur').checked=false;lgChips();lgRender();return}const c=e.target.closest('.lgc');if(c)lgShow(+c.dataset.k,1)});
$('#lgGrid').addEventListener('keydown',e=>{const c=e.target.closest('.lgc');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();lgShow(+c.dataset.k,1)}});
$('#lgMk').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-dealx')){LG.f.deal=false;lgChips();lgRender();return}LG.f.mk=b.dataset.mk;lgChips();lgRender()});
$('#lgRf').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;LG.f.rf=b.dataset.rf;lgPrim('rf');lgChips();lgRender()});
$('#lgGr').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;LG.f.gr=b.dataset.gr;lgPrim('gr');lgChips();lgRender();const o=$('#lgGr .on');o&&o.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})});
$('#lgDeals').addEventListener('click',()=>{LG.f.deal=!LG.f.deal;lgChips();lgRender();$('#lgBar').scrollIntoView({behavior:'smooth',block:'start'})});
$('#lgQ').addEventListener('input',e=>{LG.f.q=e.target.value;lgRender()});
$('#lgNur').addEventListener('change',e=>{LG.f.nur=e.target.checked;lgRender()});
$('#lgSort').addEventListener('change',e=>{LG.f.sort=e.target.value;lgRender()});
$('#lgm').addEventListener('click',e=>{if(e.target.closest('[data-close]')){lgClose();return}
 const g=e.target.closest('[data-goto]');if(g){lgShow(+g.dataset.goto,1);return}
 const vb=e.target.closest('[data-vi]');if(vb){LG.vi=+vb.dataset.vi;lgStage();lgInfo();return}
 const a=e.target.closest('[data-ask]');if(a){const f=$('#lgmF');f.hidden=false;$$('#lgW button').forEach(x=>x.classList.toggle('on',x.dataset.v===a.dataset.ask));$('.lgm-act').hidden=true;f.scrollIntoView({behavior:'smooth',block:'nearest'});$('#lgN').focus();return}
 const w=e.target.closest('#lgW button');if(w){$$('#lgW button').forEach(x=>x.classList.toggle('on',x===w))}});
$('#lgmP').addEventListener('click',()=>lgShow(LG.i-1,-1));$('#lgmN').addEventListener('click',()=>lgShow(LG.i+1,1));
addEventListener('keydown',e=>{if($('#lgm').hidden)return;if(e.key==='Escape')lgClose();if(e.target.closest&&e.target.closest('input,textarea'))return;if(e.key==='ArrowRight')lgShow(LG.i+1,1);if(e.key==='ArrowLeft')lgShow(LG.i-1,-1)});
let lgVia='wa';$('#lgm').addEventListener('click',e=>{const b=e.target.closest('#lgmF button[type=submit]');if(b)lgVia=b.dataset.via});
$('#lgm').addEventListener('submit',e=>{e.preventDefault();const m=LG.list[LG.i],v=m.v[LG.vi]||m.v[0],E=$('#lgE');E.textContent='';const n=$('#lgN').value.trim(),t=$('#lgT').value.trim(),msg=$('#lgMsg').value.trim(),w=$('#lgW .on').dataset.v;
 if(!n||!t){E.textContent='Bitte Name und Telefon angeben, damit wir dich erreichen.';return}
 const txt='Hallo Velocenter,\nich interessiere mich für dieses Rad aus eurem Bestand:\n\n'+m.marke+' '+m.modell+(v.jahr?' ('+v.jahr+')':'')+'\n'+[v.gr&&'Größe: '+v.gr,v.farbe&&'Farbe: '+v.farbe].filter(Boolean).join(' · ')+(v.id?'\nBestands-Nr.: '+v.id:'')+'\n\nMein Wunsch: '+w+(msg?'\n'+msg:'')+'\n\nName: '+n+'\nTelefon: '+t;
 const a=document.createElement('a');a.href=lgVia==='wa'?'https://wa.me/'+WA+'?text='+encodeURIComponent(txt):'mailto:info@velo-center.de?subject='+encodeURIComponent(w+': '+m.marke+' '+m.modell)+'&body='+mB(txt);if(lgVia==='wa'){a.target='_blank';a.rel='noopener'}document.body.append(a);a.click();a.remove();
 E.style.color='#059669';E.textContent=lgVia==='wa'?'WhatsApp wird geöffnet. Bitte dort auf Senden tippen.':'Dein E-Mail-Programm wird geöffnet. Bitte dort auf Senden klicken.'});
(()=>{let sx=0;const st=$('#lgmStage');st.addEventListener('pointerdown',e=>sx=e.clientX);st.addEventListener('pointerup',e=>{const d=e.clientX-sx;if(Math.abs(d)>50)lgShow(LG.i+(d<0?1:-1),d<0?1:-1)})})();
document.addEventListener('click',e=>{const a=e.target.closest('[data-brand]');if(a){LG.f.mk=a.dataset.brand;LG.f.rf='';LG.f.gr='';LG.f.q='';LG.f.deal=false}},true);
lgLoad();
/* ===== Velocenter Admin (versteckt) =====
   Öffnen: #admin an die Adresse hängen oder 5× schnell auf „© … Velocenter Hessert“ tippen.
   Zugang: nur Besitzer/Bearbeiter des Artefakts (Plattform-Anmeldung, user.canEdit()) – kein Passwort im Code.
   Daten: db „lager/*“ (eigene Räder + Änderungen an Veloport-Rädern), „site/einstellungen“, „bestand/aktuell“ (Import im Browser); Fotos über assets. */
const ADM={db:null,user:null,assets:null,ok:false,rows:{},set:{},tab:'dash',q:'',mk:'',st:'',sort:'mk',edit:null,imp:null,aq:'',anur:true,fmk:''};
const admSlug=t=>String(t||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,120)||'x';
const admKey=r=>admSlug([r.marke,r.modell,r.gr,r.rahmen,r.gebraucht?'g':'',r.vorfuehr?'v':''].join(' '));
const ADM_RF=['Tiefeinsteiger','Trapez','Diamant','Kompaktrad','Dreirad','MTB','Unisex'];
const ADM_MK=['i:SY','KTM','QiO','Velo de Ville','Victoria','Gudereit','Van Raam','Stevens'];
const admBase=()=>LG.DB||LG.D;
/* Brücke für die Menü-Vorschau Lager (eigenes Skript): gleicher Bestand wie die Seite; k = Schlüssel zum Erkennen von Änderungen */
window.vcLager=()=>{const b=admBase();return b?{k:[b,ADM.rows,ADM.set],d:()=>admMerge(b)}:null};
/* Bestand + Admin-Änderungen zusammenführen (läuft auch ohne Datenbank = reiner Export) */
function admMerge(d){d=d||{};const R=[],rows=ADM.rows,st=ADM.set;
 (d.raeder||[]).forEach(r=>{const o=rows['ov-'+admKey(r)];if(o&&o.hidden)return;
  const k=Object.assign({},r,{farben:(r.farben||[]).map(f=>{const x=o&&o.v&&o.v[f.id];if(!x)return f;if(x.hidden)return null;const y=Object.assign({},f);
   ['preis','angebot','status','ab','bild','res'].forEach(n=>{if(x[n]!==undefined){if(x[n]===null||x[n]===''||x[n]===false)delete y[n];else y[n]=x[n]}});return y}).filter(Boolean)});
  if(k.farben.length)R.push(k)});
 Object.keys(rows).filter(i=>i.startsWith('neu-')).sort().forEach(i=>{const n=rows[i];if(n&&n.rad&&!n.hidden&&(n.rad.farben||[]).length)R.push(Object.assign({},n.rad,{eigen:true}))});
 R.forEach(r=>{r.farben=(r.farben||[]).map(f=>typeof f.bild==='string'&&f.bild.startsWith('fs:')?Object.assign({},f,{bild:fotoSrc(f.bild)}):f)});
 return Object.assign({},d,{raeder:R},st.hinweis!=null&&st.hinweis!==''?{hinweis:st.hinweis}:{},st.hinweisAus?{hinweis:''}:{},st.stand?{stand:st.stand}:{})}
function admRefresh(){if(!admBase())return;lgApply();if(SR.pool)srBuild();/* ausgeblendete Räder sofort aus beiden Showrooms (Tiry 14.11.2026) */admDeals();if(LG.ok)lgRender();if(!$('#adm').hidden&&ADM.ok&&$('#admDr').hidden&&!ADM.imp)admRender()}
/* Datenbank still im Hintergrund verbinden: Änderungen erscheinen bei allen angemeldeten Besuchern live */
/* Live-Seite: Google Firebase (Anmeldung + Datenbank, Rechte prüft der Server). Prototyp: claude.ai. FBC setzt tools/live_bauen.py. */
const FBC={"apiKey":"AIzaSyCgQIqsjjeNxyOcZhNdNlkmKxAZEAWQa7U","authDomain":"velo-center-web.firebaseapp.com","projectId":"velo-center-web","appId":"1:274117222089:web:dce0a4dcb190060283f718"};
const FB={p:null,auth:null,db:null,pubT:0,pub:''};
const ADM_DOM='admin.velo-center.de';
const admMail=u=>{u=String(u||'').trim().toLowerCase();return u.includes('@')?u:u.replace(/[^a-z0-9._-]/g,'')+'@'+ADM_DOM};
function fsVal(v){if(!v)return null;if('stringValue'in v)return v.stringValue;if('integerValue'in v)return Number(v.integerValue);if('doubleValue'in v)return v.doubleValue;if('booleanValue'in v)return v.booleanValue;
 if('timestampValue'in v)return v.timestampValue;if('mapValue'in v)return fsObj(v.mapValue.fields);if('arrayValue'in v)return(v.arrayValue.values||[]).map(fsVal);return null}
function fsObj(f){const o={};for(const k in f||{})o[k]=fsVal(f[k]);return o}
async function fsGet(p){/* Tempo (30.11.2026): Antwort nehmen, die der Kopf der Live-Seite schon parallel angefordert hat */
 const v=window.__fsP&&window.__fsP[p];if(v){delete window.__fsP[p];const r=await v;if(r&&(r.ok||r.status===404)){if(r.status===404)return null;try{return fsObj((await r.json()).fields)}catch(_){}}}
 const r=await fetch('https://firestore.googleapis.com/v1/projects/'+encodeURIComponent(FBC.projectId)+'/databases/(default)/documents/'+p+'?key='+encodeURIComponent(FBC.apiKey),{cache:'no-store'});
 if(r.status===404)return null;if(!r.ok)throw new Error('fs '+r.status);return fsObj((await r.json()).fields)}
function fbSdk(){if(FB.p)return FB.p;const v='10.14.1',L=n=>new Promise((ok,no)=>{const e=document.createElement('script');e.src='https://www.gstatic.com/firebasejs/'+v+'/firebase-'+n+'-compat.js';e.onload=ok;e.onerror=no;document.head.appendChild(e)});
 FB.p=(window.firebase&&window.firebase.firestore?Promise.resolve():L('app').then(()=>Promise.all([L('auth'),L('firestore')]))).then(()=>{if(!firebase.apps.length)firebase.initializeApp(FBC);
  FB.auth=firebase.auth();FB.db=firebase.firestore();try{FB.db.settings({ignoreUndefinedProperties:true,merge:true})}catch(e){}return FB});
 FB.p.catch(()=>{FB.p=null});return FB.p}
/* Besucher: nur 4 Lesezugriffe pro Besuch, ohne Firebase-Programm */
async function fbPublic(){if(!FBC||!FBC.projectId)return;const g=p=>fsGet(p).catch(()=>null);const[l,st,b,w,tx]=await Promise.all(['pub/lager','site/einstellungen','bestand/aktuell','site/bewertungen','site/texte'].map(g));
 if(tx&&!TX.on)txLoad(tx);if(ADM.ok)return;ADM.rows=(l&&l.rows)||{};ADM.set=st||{};SITE=ADM.set;siteApply();LG.DB=b&&Array.isArray(b.raeder)&&b.raeder.length?bmApply(b):null;if(LG.DB&&!LG.D)LG.ok=true;
 if(w&&Array.isArray(w.items)){ADM.bew=w;bewRender(w)}if(LG.DB||LG.D)admRefresh();admDeals()}
/* Eigene Fotos (Firebase): in „fotos/<id>“, im Rad steht „fs:<id>“ */
const FOTO={};
function fotoLoad(id){if(id in FOTO)return;FOTO[id]=null;const q=FBC?fsGet('fotos/'+id):ADM.db?ADM.db.doc('fotos/'+id).get().then(x=>x.exists?x.data():null):Promise.resolve(null);
 q.then(d=>{if(d&&d.d){FOTO[id]=d.d;admRefresh();fotoFix()}}).catch(()=>{})}
const fotoSrc=v=>typeof v==='string'&&v.startsWith('fs:')?(fotoLoad(v.slice(3)),FOTO[v.slice(3)]||''):v;
function fotoFix(){document.querySelectorAll('img[src^="fs:"]').forEach(i=>{const u=fotoSrc(i.getAttribute('src'));if(u)i.src=u})}
function admWire(db){ADM.db=db;
 db.collection('lager').onSnapshot(q=>{const r={};q.docs.forEach(x=>{r[x.id]=x.data()});ADM.rows=r;admRefresh();if(FBC&&ADM.ok&&!(q.metadata&&q.metadata.fromCache))fbPubLater()},()=>{});
 db.doc('site/einstellungen').onSnapshot(x=>{ADM.set=x.exists?x.data():{};SITE=ADM.set;siteApply();admRefresh();admDeals();if(ADM.ok&&!$('#adm').hidden&&['zeiten','meldung','dash'].includes(ADM.tab)&&!ADM.dirty)admRender()},()=>{});
 db.doc('site/texte').onSnapshot(x=>{if(!TX.on)txLoad(x.exists?x.data():null)},()=>{});
 db.doc('bestand/aktuell').onSnapshot(x=>{const d=x.exists?x.data():null;LG.DB=d&&Array.isArray(d.raeder)&&d.raeder.length?bmApply(d):null;if(LG.DB&&!LG.D)LG.ok=true;if(LG.DB||LG.D)admRefresh()},()=>{})}
/* Besucher lesen bei Firebase nur „pub/lager“: nach jeder Änderung schreibt der Admin eine Kopie */
function fbPubLater(){clearTimeout(FB.pubT);FB.pubT=setTimeout(()=>{const j=JSON.stringify(ADM.rows);if(j===FB.pub)return;
 if(j.length>900000){admToast('Achtung: zu viele Daten für die Homepage.');return}
 ADM.db.doc('pub/lager').set({rows:ADM.rows,ts:Date.now()}).then(()=>{FB.pub=j;tvAnstoss()}).catch(()=>admToast('Homepage-Kopie nicht gespeichert – bitte nochmal speichern.'))},1200)}
if(FBC)fbPublic();else(async()=>{try{const db=await claude.use('db');if(db)admWire(db)}catch(e){}})();
new MutationObserver(fotoFix).observe($('#adm'),{childList:true,subtree:true});
function admDeals(){const b=$('#lgDeals');if(b&&ADM.set.dealsAus)b.hidden=true}
/* ---------- Einstieg ---------- */
const ADM_ICO={dash:'<path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-4H4zM14 4v4h6V4z"/>',raeder:'<circle cx="6" cy="16" r="4"/><circle cx="18" cy="16" r="4"/><path d="M6 16l4-8h5l3 8M10 8l2 8h-2M14 6h3"/>',
 fotos:'<rect x="3" y="5" width="18" height="15" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M21 17l-5-5-9 8"/>',angebote:'<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
 neu:'<path d="M12 5v14M5 12h14"/>',import:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',seite:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>'};
const ADM_TAB={dash:['Übersicht','Alles auf einen Blick'],raeder:['Bestand','Alle Räder suchen, bearbeiten, ausblenden'],fotos:['Fotos','Fehlende Fotos direkt hochladen'],angebote:['Sonderangebote','Preise und Angebote schnell ändern'],
 neu:['Rad hinzufügen','Eigenes Rad anlegen, das nicht in Veloport steht'],import:['Veloport-Import','Neuen Fahrzeugbestand einspielen'],seite:['Einstellungen','Texte und Anzeige auf der Homepage']};
const admSvg=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ADM_ICO[k]+'</svg>';
async function admOpen(){const M=$('#adm');M.hidden=false;document.body.style.overflow='hidden';requestAnimationFrame(()=>M.classList.add('on'));
 if(ADM.ok){admRender();return}
 $('#admBody').innerHTML='<div class="admlogin"><div class="lk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></div><h3>Admin-Login</h3><p id="admLs">Zugang wird geprüft …</p></div>';
 $('#admTitle').textContent='Velocenter Admin';$('#admSub').textContent='';
 if(FBC){let f;try{f=await fbSdk()}catch(e){const l=$('#admLs');if(l)l.textContent='Keine Verbindung zum Anmelde-Server. Bitte Internet prüfen und neu laden.';return}
  const u=await new Promise(r=>{const un=f.auth.onAuthStateChanged(x=>{un();r(x)})});
  if(u&&await admFbOk()){admIn();return}
  const l=$('#admLs');if(!l)return;
  l.innerHTML='Nur für das Velocenter-Team.<form id="admPwF" autocomplete="on"><input type="text" id="admU" class="admpw" aria-label="Benutzer" placeholder="Benutzer" autocomplete="username" autocapitalize="none" spellcheck="false"><input type="password" id="admPw" class="admpw" aria-label="Passwort" placeholder="Passwort" autocomplete="current-password"><button type="submit" class="cta" id="admGo">Anmelden</button><span id="admPwE" class="admpwe" role="alert"></span></form>';
  $('#admU').focus();return}
 let u=null;try{u=await claude.use('user')}catch(e){}ADM.user=u;
 let ok=false;try{ok=!!(u&&await u.canEdit())}catch(e){}
 try{ADM.assets=await claude.use('assets')}catch(e){}
 const ls=$('#admLs');if(!ls)return;
 if(!ok||!ADM.db){ls.innerHTML=!ADM.db?'Bitte bei claude.ai anmelden, dann die Seite neu öffnen.':'Kein Zugang. Dieser Bereich ist nur für das Velocenter-Team.';return}
 ls.innerHTML='Angemeldet und freigeschaltet.<br><button type="button" class="cta" id="admGoC">Admin öffnen</button>';$('#admGoC').focus()}
/* Admin-Rechte prüft Firebase selbst (Regeln): nur freigeschaltete Konten dürfen „site/livegang“ lesen */
async function admFbOk(){try{await FB.db.doc('site/livegang').get();return true}catch(e){return false}}
function admIn(){ADM.ok=true;$('#admTabs').hidden=false;const lo=$('#admOut');if(lo)lo.hidden=!FBC;if(FBC&&ADM.db!==FB.db){admWire(FB.db);admHook(0)}admRender()}
function admClose(){admDrClose();const M=$('#adm');M.classList.remove('on');document.body.style.overflow='';setTimeout(()=>{M.hidden=true},300);if(location.hash==='#admin')location.hash='lager'}
/* ---------- Daten-Helfer ---------- */
function admAll(){const out=[];((admBase()||{}).raeder||[]).forEach(r=>{const k='ov-'+admKey(r),o=ADM.rows[k]||{};out.push({id:k,r,o,imp:true})});
 Object.keys(ADM.rows).filter(i=>i.startsWith('neu-')).sort().reverse().forEach(i=>out.push({id:i,r:ADM.rows[i].rad||{farben:[]},o:ADM.rows[i],imp:false}));return out}
/* wirksame Farb-Ausführungen eines Eintrags (mit Änderungen, inkl. ausgeblendeter Farben) */
function admEff(x){return (x.r.farben||[]).map(f=>{const o=x.imp&&x.o.v&&x.o.v[f.id];if(!o)return Object.assign({},f);const y=Object.assign({},f,{_hid:!!o.hidden});
 ['preis','angebot','status','ab','bild','res'].forEach(n=>{if(o[n]!==undefined){if(o[n]===null||o[n]===''||o[n]===false)delete y[n];else y[n]=o[n]}});return y})}
const admPrice=n=>n?n.toLocaleString('de-DE')+' €':'–';
/* eine Farb-Ausführung direkt ändern (Fotos, Angebote) */
async function admPatch(x,fid,patch){if(x.imp){const cur=ADM.rows[x.id]||{},v=JSON.parse(JSON.stringify(cur.v||{})),f=(x.r.farben||[]).find(y=>y.id===fid)||{};
  const o=Object.assign({},v[fid]);Object.keys(patch).forEach(n=>{const val=patch[n],base=f[n]===undefined?null:f[n];if((val??null)===(base??null)||(val===''&&base==null))delete o[n];else o[n]=(val===''?null:val)});
  if(Object.keys(o).length)v[fid]=o;else delete v[fid];await ADM.db.doc('lager/'+x.id).set({hidden:!!cur.hidden,key:x.id,v,ts:Date.now()})}
 else{const cur=ADM.rows[x.id]||{},rad=JSON.parse(JSON.stringify(cur.rad||x.r)),f=(rad.farben||[]).find(y=>y.id===fid);if(!f)return;
  Object.keys(patch).forEach(n=>{if(patch[n]===null||patch[n]==='')delete f[n];else f[n]=patch[n]});await ADM.db.doc('lager/'+x.id).set({rad,hidden:!!cur.hidden,ts:Date.now()})}}
async function admUpload(file){if(!ADM.assets&&!FBC)throw new Error('kein Upload');const bmp=await createImageBitmap(file);
 if(FBC){let w=Math.min(1400,bmp.width),q=.85,u='';for(let k=0;k<10;k++){const c=document.createElement('canvas');c.width=w;c.height=Math.round(bmp.height*w/bmp.width);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
   u=c.toDataURL('image/webp',q);if(u.length<700000)break;if(q>.62)q-=.1;else w=Math.round(w*.8)}
  if(u.length>=700000)throw new Error('zu gross');const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);await ADM.db.doc('fotos/'+id).set({d:u,ts:Date.now()});FOTO[id]=u;return 'fs:'+id}const sc=Math.min(1,1600/bmp.width);const c=document.createElement('canvas');c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
 const blob=await new Promise(r=>c.toBlob(r,'image/webp',.88));const a=await ADM.assets.upload(blob||file);return a.url}
const admLogo=m=>{const b=lgBrand(m);return b?b.logo:(LG_LOGO[m]||'')};
const admMkTag=m=>{const l=admLogo(m);return l?'<img'+WH(l)+' loading="lazy" decoding="async" class="amk" src="'+l+'" alt="'+esc(m)+'" title="'+esc(m)+'">':'<b class="amkt">'+esc(m)+'</b>'};
/* ---------- Ansichten ---------- */
function admNav(){const A=admAll(),E=A.map(x=>({x,F:admEff(x)}));
 const nF=E.reduce((s,e)=>s+(e.x.o.hidden?0:e.F.filter(f=>!f._hid&&!f.bild).length),0),nA=E.reduce((s,e)=>s+(e.x.o.hidden?0:e.F.filter(f=>!f._hid&&f.angebot).length),0);
 const c={raeder:A.length,fotos:nF,angebote:nA};
 c.protokoll=null;const btn=k=>'<button type="button" data-t="'+k+'" class="'+(ADM.tab===k?'on':'')+'" title="'+ADM_TAB[k][0]+'"><b class="ai">'+admSvg(k)+'</b><span>'+ADM_TAB[k][0]+'</span>'+(c[k]!=null?'<i'+(k==='fotos'&&c[k]?' class="w"':'')+'>'+c[k]+'</i>':'')+'</button>';
 const G=typeof ADM_GRP!=='undefined'?ADM_GRP:[['',Object.keys(ADM_TAB)]],used=new Set(G.flatMap(g=>g[1]));
 $('#admTabs').innerHTML=G.map(([t,ks])=>'<div class="agp">'+(t?'<p class="agl">'+t+'</p>':'')+ks.filter(k=>ADM_TAB[k]).map(btn).join('')+'</div>').join('')+Object.keys(ADM_TAB).filter(k=>!used.has(k)).map(btn).join('');
 if(typeof admMe==='function')admMe()}
function admRender(){if(!ADM.ok)return;admNav();const t=ADM_TAB[ADM.tab]||ADM_TAB.dash;$('#admTitle').textContent=t[0];$('#admSub').textContent=t[1];
 const b=$('#admBody');({dash:admDash,raeder:admList,fotos:admFotos,angebote:admDealsV,neu:()=>{b.innerHTML='<div class="admempty"><p>Das Formular ist rechts geöffnet.</p><button type="button" class="cta" data-anew>Neues Rad anlegen</button></div>';admForm(null)},import:admImport,seite:admSeite,bewertungen:admBew,livegang:admLive}[ADM.tab]||admDash)(b);if(!ADM_TAB[ADM.tab]||ADM.tab==='dash')tvCard(b)}
function admDash(b){const D=admBase()||{},A=admAll(),M=LG.M||[],n=D.anzahl||{};
 const vs=M.flatMap(m=>m.v),nRes=vs.filter(v=>v.res).length,deals=A.filter(x=>!x.o.hidden).flatMap(x=>admEff(x).filter(f=>!f._hid&&f.angebot&&f.preis>f.angebot)),mx=Math.max(0,...deals.map(v=>v.preis-v.angebot));
 const nNoPic=vs.filter(v=>!v.bild).length,nHid=A.filter(x=>x.o.hidden).length+A.reduce((s,x)=>s+Object.values((x.imp&&x.o.v)||{}).filter(o=>o.hidden).length,0),nOwn=A.filter(x=>!x.imp).length,nChg=A.filter(x=>x.imp&&x.o.v&&Object.keys(x.o.v).length).length;
 const kpi=(l,v,s,cl,go)=>'<button type="button" class="akpi'+(cl?' '+cl:'')+'"'+(go?' data-go="'+go+'"':'')+'><small>'+l+'</small><b>'+v+'</b>'+(s?'<em>'+s+'</em>':'')+'</button>';
 const bm={};M.forEach(m=>{const k=lgMkName(m);bm[k]=(bm[k]||0)+m.v.length});const bmx=Math.max(1,...Object.values(bm));
 const recent=Object.entries(ADM.rows).filter(([,o])=>o&&o.ts).sort((a,b)=>b[1].ts-a[1].ts).slice(0,7).map(([id,o])=>{const x=A.find(y=>y.id===id);const nm=x?(x.r.marke+' '+x.r.modell+(x.r.gr?' · '+x.r.gr:'')):(o.rad?o.rad.marke+' '+o.rad.modell:id);
  const what=id.startsWith('neu-')?'Eigenes Rad':o.hidden?'Ausgeblendet':'Geändert';return '<li data-edit="'+esc(id)+'"><span class="dt">'+new Date(o.ts).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+'</span><b>'+esc(nm)+'</b><i>'+what+'</i></li>'}).join('');
 b.innerHTML='<div class="adash"><div class="akpis">'+kpi('Räder im Laden',n.lager??vs.filter(v=>v.status!=='bestellt').length,nRes?nRes+' davon reserviert':'','g','raeder')+kpi('Räder bestellt',n.bestellt??vs.filter(v=>v.status==='bestellt').length,'Lieferung ausstehend','','raeder')+
  kpi('Modelle online',M.length,vs.length+' Farb-Ausführungen','','raeder')+kpi('Sonderangebote',deals.length,mx?'bis '+admPrice(mx)+' Ersparnis':'','r','angebote')+kpi('Fotos fehlen',nNoPic,nNoPic?'jetzt ergänzen':'alles vollständig',nNoPic?'w':'g','fotos')+kpi('Eigene Räder',nOwn,(nChg?nChg+' Veloport-Räder angepasst':'')+(nHid?(nChg?' · ':'')+nHid+' ausgeblendet':''),'','raeder')+'</div>'+
  '<div class="agrid2"><section class="acard"><h4>Bestand</h4><p class="asrc"><b>'+esc(D.quelle==='Admin-Import'?'Veloport-Import im Admin':D.quelle||'Veloport-Export')+'</b> · Stand '+esc(D.stand||'–')+'</p><div class="aqa"><button type="button" class="cta" data-go="import">'+admSvg('import')+'Neuen Bestand einspielen</button><button type="button" class="ghost" data-anew>'+admSvg('neu')+'Rad hinzufügen</button><button type="button" class="ghost" data-go="fotos">'+admSvg('fotos')+'Fotos ergänzen</button></div>'+
  '<h4>Modelle je Marke</h4><div class="abars">'+Object.entries(bm).sort((a,b)=>b[1]-a[1]).map(([k,v])=>'<div class="abar"><span>'+admMkTag(k)+'</span><i style="--w:'+(v/bmx*100).toFixed(1)+'%"></i><b>'+v+'</b></div>').join('')+'</div></section>'+
  '<section class="acard"><h4>Letzte Änderungen</h4>'+(recent?'<ul class="arec">'+recent+'</ul>':'<p class="admnote">Noch keine Änderungen im Admin.</p>')+'<h4>So läuft es</h4><ol class="ahow"><li>Veloport → Fahrzeugbestand exportieren (CSV)</li><li>Hier unter <b>Veloport-Import</b> die Datei wählen und übernehmen</li><li>Fehlende Fotos unter <b>Fotos</b> hochladen</li></ol></section></div></div>'}
function admList(b){const q=ADM.q.toLowerCase().split(/\s+/).filter(Boolean),A=admAll().map(x=>({x,F:admEff(x)}));
 const mks=[...new Set(A.map(e=>e.x.r.marke))].sort((a,c)=>a.localeCompare(c,'de'));
 const fst={'':'Alle',lager:'Im Laden',bestellt:'Bestellt',res:'Reserviert',deal:'Mit Angebot',nofoto:'Foto fehlt',chg:'Angepasst',hid:'Ausgeblendet',own:'Eigene Räder'};
 let L=A.filter(({x,F})=>(!ADM.mk||x.r.marke===ADM.mk)&&(!q.length||q.every(w=>(x.r.marke+' '+x.r.modell+' '+(x.r.gr||'')+' '+(x.r.rahmen||'')+' '+F.map(f=>f.farbe+' '+f.jahr).join(' ')).toLowerCase().includes(w)))&&
  ({'':1,lager:F.some(f=>f.status!=='bestellt'),bestellt:F.some(f=>f.status==='bestellt'),res:F.some(f=>f.res),deal:F.some(f=>f.angebot),nofoto:F.some(f=>!f.bild&&!f._hid),chg:x.imp&&x.o.v&&Object.keys(x.o.v).length,hid:x.o.hidden||F.some(f=>f._hid),own:!x.imp}[ADM.st]));
 const P=({F})=>Math.min(...F.map(f=>f.angebot||f.preis||9e9));
 L.sort((a,c)=>ADM.sort==='pa'?P(a)-P(c):ADM.sort==='pd'?P(c)-P(a):(a.x.r.marke+a.x.r.modell+(a.x.r.gr||'')).localeCompare(c.x.r.marke+c.x.r.modell+(c.x.r.gr||''),'de'));
 b.innerHTML='<div class="atool"><input class="inp" id="admQ" type="search" placeholder="Suchen: Modell, Farbe, Größe …" value="'+esc(ADM.q)+'"><select class="inp" id="admMk"><option value="">Alle Marken</option>'+mks.map(m=>'<option'+(m===ADM.mk?' selected':'')+'>'+esc(m)+'</option>').join('')+'</select>'+
  '<select class="inp" id="admSt">'+Object.entries(fst).map(([k,v])=>'<option value="'+k+'"'+(k===ADM.st?' selected':'')+'>'+v+'</option>').join('')+'</select><select class="inp" id="admSo"><option value="mk">Marke / Modell</option><option value="pa"'+(ADM.sort==='pa'?' selected':'')+'>Preis aufsteigend</option><option value="pd"'+(ADM.sort==='pd'?' selected':'')+'>Preis absteigend</option></select>'+
  '<button type="button" class="cta" data-anew>'+admSvg('neu')+'Rad hinzufügen</button></div><p class="acount">'+L.length+' von '+A.length+' Einträgen</p>'+
  '<div class="atbl" role="table"><div class="atr ath" role="row"><span>Foto</span><span>Marke</span><span>Modell</span><span>Größe · Rahmen</span><span>Farben</span><span>Verfügbar</span><span>Preis</span><span></span></div>'+
  L.map(({x,F})=>{const vis=F.filter(f=>!f._hid),im=(vis.find(f=>f.bild)||{}).bild,lag=vis.filter(f=>f.status!=='bestellt').length,bes=vis.length-lag,ps=vis.map(f=>f.angebot||f.preis).filter(Boolean),dl=vis.some(f=>f.angebot),np=vis.filter(f=>!f.bild).length;
   return '<div class="atr'+(x.o.hidden?' off':'')+'" role="row" data-edit="'+esc(x.id)+'"><span class="th">'+(im?'<img'+WH(esc(im))+' decoding="async" src="'+esc(im)+'" alt="" loading="lazy">':'<em>kein Foto</em>')+'</span><span>'+admMkTag(x.r.marke)+'</span><span class="mo"><b>'+esc(x.r.modell)+'</b><small>'+(x.imp?'Veloport':'Eigenes Rad')+(x.imp&&x.o.v&&Object.keys(x.o.v).length?' · angepasst':'')+(np?' · <u>'+np+' ohne Foto</u>':'')+'</small></span>'+
    '<span>'+esc([x.r.gr,x.r.rahmen].filter(Boolean).join(' · ')||'–')+'</span><span class="fd">'+vis.slice(0,6).map(f=>'<i title="'+esc(f.farbe||'')+'" style="background:'+lgFarbe(f.farbe)+'"></i>').join('')+(vis.length>1?'<small>'+vis.length+'</small>':'')+'</span>'+
    '<span class="av">'+(x.o.hidden?'<i class="h">ausgeblendet</i>':(lag?'<i class="ok">'+lag+' im Laden</i>':'')+(bes?'<i class="z">'+bes+' bestellt</i>':'')+(vis.some(f=>f.res)?'<i class="rs">reserviert</i>':''))+'</span>'+
    '<span class="pr">'+(ps.length?(new Set(ps).size>1?'<em>ab</em> ':'')+admPrice(Math.min(...ps)):'–')+(dl?'<i class="dl">Angebot</i>':'')+'</span>'+
    '<span class="ac"><button type="button" class="ed" data-edit2="'+esc(x.id)+'">Bearbeiten</button><button type="button" data-ah="'+x.id+'" title="'+(x.o.hidden?'Wieder auf der Seite zeigen':'Auf der Seite ausblenden')+'">'+(x.o.hidden?'Einblenden':'Ausblenden')+'</button>'+(x.imp?'':'<button type="button" class="del" data-ad="'+x.id+'">Löschen</button>')+'</span></div>'}).join('')+'</div>'}
function admFotos(b){const A=admAll().filter(x=>!x.o.hidden),mks=[...new Set(A.map(x=>x.r.marke))].sort();
 const L=A.flatMap(x=>admEff(x).filter(f=>!f._hid&&!f.bild&&(!ADM.fmk||x.r.marke===ADM.fmk)).map(f=>({x,f})));
 setTimeout(()=>{baUi();baRun()},0);b.innerHTML=baCard()+'<div class="atool"><select class="inp" id="admFmk"><option value="">Alle Marken</option>'+mks.map(m=>'<option'+(m===ADM.fmk?' selected':'')+'>'+esc(m)+'</option>').join('')+'</select><p class="admnote">Foto antippen und Bild wählen – es wird verkleinert, hochgeladen und sofort beim richtigen Rad und der richtigen Farbe gezeigt. Am besten: Seitenansicht, ruhiger Hintergrund, keine Personen.</p></div>'+
  (L.length?'<p class="acount">'+L.length+' Farb-Ausführungen ohne Foto</p><div class="afgrid">'+L.map(({x,f})=>'<label class="afc"><span class="ph">'+admMkTag(x.r.marke)+'<em>'+admSvg('fotos')+'Foto wählen</em></span><b>'+esc(x.r.modell)+'</b><small><i style="background:'+lgFarbe(f.farbe)+'"></i>'+esc(f.farbe||'–')+' · '+esc([x.r.gr,f.jahr].filter(Boolean).join(' · '))+'</small><input type="file" accept="image/*" data-fup="'+esc(x.id)+'|'+esc(f.id)+'"></label>').join('')+'</div>':'<div class="admempty"><p><b>Alle Räder haben ein Foto.</b></p></div>')}
function admDealsV(b){const q=ADM.aq.toLowerCase().split(/\s+/).filter(Boolean),A=admAll().filter(x=>!x.o.hidden);
 const L=A.flatMap(x=>admEff(x).filter(f=>!f._hid).map(f=>({x,f}))).filter(({x,f})=>(!ADM.anur||f.angebot)&&(!q.length||q.every(w=>(x.r.marke+' '+x.r.modell+' '+f.farbe+' '+(x.r.gr||'')).toLowerCase().includes(w))));
 b.innerHTML='<div class="atool"><input class="inp" id="admAq" type="search" placeholder="Rad suchen, um ein Angebot zu setzen …" value="'+esc(ADM.aq)+'"><label class="ack"><input type="checkbox" id="admAnur"'+(ADM.anur?' checked':'')+'> nur Räder mit Angebot</label></div>'+
  '<p class="admnote">Angebotspreis eintragen und Enter – gilt sofort. Leer = kein Angebot. Auf der Seite steht bei jedem Angebot automatisch: gilt nicht bei Leasing & Finanzierung.</p><p class="acount">'+L.length+' Ausführungen</p>'+
  '<div class="atbl adl"><div class="atr ath"><span>Marke</span><span>Modell</span><span>Farbe · Größe</span><span>Preis</span><span>Angebot</span><span>Ersparnis</span></div>'+
  L.slice(0,300).map(({x,f})=>'<div class="atr"><span>'+admMkTag(x.r.marke)+'</span><span class="mo"><b>'+esc(x.r.modell)+'</b></span><span><i class="dot" style="background:'+lgFarbe(f.farbe)+'"></i>'+esc(f.farbe||'–')+(x.r.gr?' · '+esc(x.r.gr):'')+'</span>'+
   '<span><input class="inp sm" inputmode="numeric" data-dp="'+esc(x.id)+'|'+esc(f.id)+'|preis" value="'+(f.preis||'')+'"></span><span><input class="inp sm" inputmode="numeric" data-dp="'+esc(x.id)+'|'+esc(f.id)+'|angebot" value="'+(f.angebot||'')+'" placeholder="–"></span><span class="sv">'+(f.angebot&&f.preis>f.angebot?'− '+admPrice(f.preis-f.angebot)+' <small>('+Math.round((1-f.angebot/f.preis)*100)+' %)</small>':'')+'</span></div>').join('')+'</div>'}
function admSeite(b){const s=ADM.set;b.innerHTML='<form class="admf acard" id="admSet">'+
  '<label>Hinweis über dem Bestand<textarea name="hinweis" rows="3" placeholder="leer = Hinweis aus dem Export">'+esc(s.hinweis||'')+'</textarea></label>'+
  '<label class="ck"><input type="checkbox" name="hinweisAus"'+(s.hinweisAus?' checked':'')+'> Hinweis komplett ausblenden</label>'+
  '<label>Stand-Angabe<input name="stand" value="'+esc(s.stand||'')+'" placeholder="leer = Datum des Exports"></label>'+
  '<label class="ck"><input type="checkbox" name="dealsAus"'+(s.dealsAus?' checked':'')+'> Knopf „Sonderangebote“ ausblenden</label>'+
  '<div class="admrow"><button class="cta" type="submit">Speichern</button></div><p class="admnote">Gilt sofort für alle angemeldeten Besucher.</p></form>'}
/* ---------- Veloport-Import im Browser (gleiche Regeln wie tools/bestand_zu_json.py) ---------- */
function bzCsv(txt){const L=txt.split(/\r?\n/).filter(z=>z.trim()).slice(0,6),cnt=(z,d)=>{let n=0,q=false;let st=true;for(const ch of z){if(ch==='"'&&(st||q))q=!q;else if(ch===d&&!q)n++;st=ch===d}return n};
 const sep=[';',',','\t'].map(d=>[d,cnt(L[0],d)>0,new Set(L.slice(1).map(z=>cnt(z,d))).size<=1,cnt(L[0],d)]).sort((a,b)=>(b[1]-a[1])||(b[2]-a[2])||(b[3]-a[3]))[0][0];
 const rows=[];let row=[],cur='',q=false;for(let i=0;i<txt.length;i++){const ch=txt[i];if(q){if(ch==='"'){if(txt[i+1]==='"'){cur+='"';i++}else q=false}else cur+=ch}
  else if(ch==='"'&&cur==='')q=true;else if(ch===sep){row.push(cur);cur=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&txt[i+1]==='\n')i++;row.push(cur);rows.push(row);row=[];cur=''}else cur+=ch}
 if(cur||row.length){row.push(cur);rows.push(row)}const kopf=rows[0]||[];while(kopf.length>1&&!kopf[kopf.length-1].trim())kopf.pop();return {kopf,rows:rows.slice(1).filter(r=>r.some(x=>x.trim()))}}
function bzConvert(txt,bilder){const {kopf,rows}=bzCsv(txt),f=re=>kopf.findIndex(k=>re.test(k.trim()));
 let mo=f(/^modell(bezeichnung)?$/i);if(mo<0)mo=f(/modell/i);if(mo<0)mo=f(/^(bezeichnung|artikel|typ)$/i);let vk=f(/^vk|verkaufspreis|^preis/i);if(vk<0)vk=f(/^kaufpreis$/i);
 const m={marke:f(/hersteller|^marke$|brand/i),modell:mo,gr:f(/^(rahmen)?gr(ö|oe)(ß|ss)e|rahmenh(ö|oe)he|^rh$|^gr\.?$/i),farbe:f(/farbe/i),vk,ap:f(/angebot/i),jahr:f(/modelljahr|^jahr$/i),rf:f(/rahmenform/i),dh:f(/damen|herren|geschlecht/i),
  typ:f(/^(fahrzeug)?(art|typ|kategorie)$|warengruppe/i),id:f(/^(fahrzeug)?-?\s?id$|^lfd|^fz-?nr/i),ang:f(/angeliefert/i),lt:f(/liefertermin/i),res:f(/^reserviert$/i),test:f(/^testfahrzeug$/i),zu:f(/^name$/i),
  vd:f(/verkaufsdatum/i),bes:f(/besitzer|eigent/i),lo:f(/^lagerort$/i),rech:f(/^rechnung$/i),display:f(/^display/i),reifen:f(/reifengr/i),gewicht:f(/^gewicht/i),zgg:f(/gesamtgewicht/i),km:f(/km-?\s?stand/i),aus:f(/ausstatt/i),akku:f(/akku-?\s?leistung/i),motor:f(/^motor|antrieb/i),schalt:f(/schaltung|gangschaltung/i),veloid:f(/^(velo-?\s?id|konfigurations-?\s?id)$/i)};
 if(m.marke<0||m.modell<0)throw new Error('Spalten Marke und Modell nicht gefunden – ist das der Fahrzeugbestand aus Veloport?');
 const w=(r,i)=>i>=0&&i<r.length?String(r[i]).trim():'',ja=v=>/^(j|ja|1|x|true|y|yes)$/i.test(String(v).trim());
 const preis=v=>{v=v.replace(/€|\s/g,'');if(!v)return null;if(v.includes(','))v=v.replace(/\./g,'').replace(',','.');const p=parseFloat(v);return isFinite(p)&&p>=300?Math.round(p):null};
 const RFV={'us':'Tiefeinsteiger','us hardtail':'Tiefeinsteiger','kompakt':'Kompaktrad','herren':'Herren','diamant':'Herren','trapez':'Trapez','mtb hardtail':'MTB','dreirad':'Dreirad','unisex':'Unisex'};
 const rform=(rf,dh,mo)=>{if(RFV[rf.trim().toLowerCase()])return RFV[rf.trim().toLowerCase()];const t=(rf+' '+dh+' '+mo).toLowerCase();if(/wave|tief|damen|easy ?entry|low ?step|\bus\b|unisex/.test(t))return 'Tiefeinsteiger';if(/trapez|mixte|\btz\b/.test(t))return 'Trapez';if(/diamant|herren|\bh\b/.test(t))return 'Herren';return ''};
 const grs=g=>{g=g.replace(/''/g,'"');return /^\d{2}$/.test(g)?g+' cm':g.replace(/(\d)\s?cm/g,'$1 cm')};
 const heute=new Date();heute.setHours(0,0,0,0);const kwf=s=>{const x=s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{2,4})$/);if(!x)return /kw/i.test(s)?s:'';const y=+x[3]<100?2000+ +x[3]:+x[3],d=new Date(y,+x[2]-1,+x[1]);if(d<heute)return '';
  const t=new Date(Date.UTC(y,+x[2]-1,+x[1])),dn=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-dn);const iy=t.getUTCFullYear(),wk=Math.ceil(((t-Date.UTC(iy,0,1))/864e5+1)/7);return iy===heute.getFullYear()?'KW '+wk:'KW '+wk+'/'+String(iy).slice(2)};
 const MK=[[/^i\s?:?\s?sy$/i,'i:SY'],[/^qio$/i,'QiO'],[/^ktm$/i,'KTM'],[/^velo\s*de\s*ville$/i,'Velo de Ville'],[/^van\s*raam$/i,'Van Raam'],[/^gudereit$/i,'Gudereit'],[/^victoria$/i,'Victoria'],[/^stevens$/i,'Stevens'],[/^flyer$/i,'Flyer'],[/^hercules$/i,'Hercules']];
 const mkn=v=>{const h=MK.find(([re])=>re.test(v.trim()));return h?h[1]:v.trim()},motor=v=>v.replace(/\s*(\d+\s?V|\d+\s?W|\d+\s?km\/?h)\b/g,'').replace(/^[ ,]+|[ ,]+$/g,''),ein=(v,e)=>{v=v.trim()?v.trim().replace(/\./g,','):'';return v&&/^[\d,]+$/.test(v)?v+' '+e:v};
 const st={service:0,verk:0,res:0,marke:0},R=[];
 rows.forEach((r,nr)=>{const art=w(r,m.zu);if(/service/i.test(art)&&!(/van\s*raam/i.test(w(r,m.marke))&&m.test>=0&&ja(w(r,m.test)))){st.service++;return}if(w(r,m.vd)||w(r,m.bes)){st.verk++;return}const res=m.res>=0&&ja(w(r,m.res));
  const marke=mkn(w(r,m.marke)),modell=w(r,m.modell);if(!marke||!modell)return;if(/^(flyer|hercules)\b/i.test(marke)){st.marke++;return}if(res)st.res++;
  const da=!!w(r,m.ang)||(m.lo>=0&&!!w(r,m.lo))||(m.rech>=0&&!!w(r,m.rech)),zul=m.ang>=0&&!da,vkp=preis(w(r,m.vk)),ap=preis(w(r,m.ap)),geb=/gebraucht/i.test(art);
  const o={id:w(r,m.id)||String(nr+1),marke,modell,jahr:w(r,m.jahr),gr:grs(w(r,m.gr)),farbe:w(r,m.farbe),typ:w(r,m.typ).replace(/bitte w.hlen/i,''),rahmen:rform(w(r,m.rf),w(r,m.dh),modell),preis:vkp,angebot:ap&&vkp&&ap<vkp?ap:null,
   status:zul?'bestellt':'lager',res,ab:zul?kwf(w(r,m.lt)):'',gebraucht:geb,vorfuehr:m.test>=0&&ja(w(r,m.test)),motor:motor(w(r,m.motor)),akku:ein(w(r,m.akku),'Wh'),schaltung:w(r,m.schalt)||w(r,m.aus).split('|')[0].trim(),
   display:w(r,m.display),reifen:w(r,m.reifen).replace(/''/g,'"'),gewicht:ein(w(r,m.gewicht),'kg'),zgg:ein(w(r,m.zgg),'kg'),km:geb&&w(r,m.km)?w(r,m.km)+' km':'',veloid:/velo\s*de\s*ville/i.test(marke)?w(r,m.veloid):''};
  Object.keys(o).forEach(k=>{if(o[k]===''||o[k]==null||o[k]===false)delete o[k]});R.push(o)});
 const FL=['jahr','farbe','typ','motor','akku','schaltung','display','reifen','gewicht','zgg','km','status','res','ab','preis','angebot','id','veloid'],G={},rang=x=>(x.status==='lager'?2:0)+(x.res?0:1);
 R.forEach(r=>{const k=['marke','modell','jahr','gr','rahmen','farbe'].map(n=>String(r[n]||'').trim().toLowerCase()).join('|')+'|'+!!r.gebraucht+'|'+!!r.vorfuehr,a=G[k];if(!a){G[k]=Object.assign({},r);return}
  if(rang(r)>rang(a)){a.status=r.status;a.id=r.id;if(r.status==='lager')delete a.ab;if(r.res)a.res=true;else delete a.res}else if(a.status==='bestellt'&&r.ab&&(!a.ab||r.ab<a.ab))a.ab=r.ab;
  if(r.angebot&&(!a.angebot||r.angebot<a.angebot))a.angebot=r.angebot;['motor','akku','schaltung','display','reifen','gewicht','zgg','typ','veloid'].forEach(n=>{if(r[n]&&!a[n])a[n]=r[n]})});
 const K={},bk=(mk,mo,j,fa)=>[mk,mo,j,fa].map(t=>String(t||'').toLowerCase().replace(/[^a-z0-9]+/g,'')).join('|');
 Object.values(G).forEach(r=>{const k=['marke','modell','gr','rahmen'].map(n=>String(r[n]||'').trim().toLowerCase()).join('|')+'|'+!!r.gebraucht+'|'+!!r.vorfuehr;
  const c=K[k]||(K[k]=Object.assign({farben:[]},...['marke','modell','gr','rahmen','typ','gebraucht','vorfuehr'].filter(n=>r[n]!=null).map(n=>({[n]:r[n]}))));const v={};FL.forEach(n=>{if(r[n]!=null)v[n]=r[n]});
  const b=bilder[bk(r.marke,r.modell,r.jahr,r.farbe)];if(b)v.bild=b;c.farben.push(v)});
 const out=Object.values(K);out.forEach(k=>k.farben.sort((a,b)=>(a.status!=='lager')-(b.status!=='lager')||(+b.jahr||0)-(+a.jahr||0)||String(a.farbe||'').localeCompare(String(b.farbe||''))));
 out.sort((a,b)=>(a.farben.every(v=>v.status!=='lager')-b.farben.every(v=>v.status!=='lager'))||a.marke.localeCompare(b.marke)||a.modell.localeCompare(b.modell)||String(a.gr||'').localeCompare(String(b.gr||'')));
 const d=new Date();return {stand:String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+d.getFullYear(),quelle:'Admin-Import',anzahl:{lager:R.filter(r=>r.status==='lager').length,bestellt:R.filter(r=>r.status==='bestellt').length},raeder:out,_st:st,_n:R.length}}
async function bzRead(file){const buf=await file.arrayBuffer();try{return new TextDecoder('utf-8',{fatal:true}).decode(buf).replace(/^﻿/,'')}catch(e){return new TextDecoder('windows-1252').decode(buf)}}
function admImport(b){const D=admBase()||{},P=ADM.imp;
 b.innerHTML='<div class="agrid2"><section class="acard"><h4>Aktueller Bestand</h4><p class="asrc"><b>'+esc(D.quelle==='Admin-Import'?'Veloport-Import im Admin':D.quelle||'Veloport-Export (Datei)')+'</b> · Stand '+esc(D.stand||'–')+'</p>'+
  '<label class="adrop" id="admDrop"><input type="file" accept=".csv,text/csv" id="admCsv">'+admSvg('import')+'<b>Veloport-Fahrzeugbestand (CSV) hier ablegen</b><span>oder klicken zum Auswählen</span></label>'+
  '<p class="admnote"><b>Datenschutz:</b> Die Datei wird nur hier im Browser gelesen. Auf die Homepage kommen nur Marke, Modell, Jahr, Größe, Farbe, Ausstattung, Preise und Verfügbarkeit – nie Kundendaten, Einkaufspreise, Rahmennummern oder Lagerorte.</p>'+
  (LG.DB?'<button type="button" class="ghost" id="admBzReset">Auf den Datei-Bestand zurückstellen</button>':'')+'</section>'+
  '<section class="acard">'+(P?'<h4>Vorschau</h4><div class="akpis sm">'+[['Räder im Laden',P.anzahl.lager,'g'],['Räder bestellt',P.anzahl.bestellt,''],['davon reserviert',P._st.res,''],['Modell-Karten',P.raeder.length,''],['Mit Foto',P.raeder.reduce((s,k)=>s+k.farben.filter(v=>v.bild).length,0)+' / '+P.raeder.reduce((s,k)=>s+k.farben.length,0),''],['Ausgelassen',P._st.verk+P._st.service+P._st.marke,'']].map(([l,v,c])=>'<div class="akpi '+c+'"><small>'+l+'</small><b>'+v+'</b></div>').join('')+'</div>'+
   '<p class="admnote">Ausgelassen: '+P._st.verk+' verkauft, '+P._st.service+' Serviceräder, '+P._st.marke+' Flyer/Hercules. Deine Änderungen, Fotos und eigenen Räder im Admin bleiben erhalten.</p><div class="admrow"><button type="button" class="cta" id="admBzGo">Bestand übernehmen</button><button type="button" class="ghost" id="admBzX">Verwerfen</button></div>':
   '<h4>So geht’s</h4><ol class="ahow"><li>In Veloport: Fahrzeuge → Fahrzeugbestand → Export (CSV)</li><li>Datei links ablegen</li><li>Vorschau prüfen, dann <b>Bestand übernehmen</b></li></ol><p class="admnote">Der neue Bestand gilt sofort auf der Seite. Fotos werden automatisch nach Modell, Jahr und Farbe zugeordnet.</p>')+'</section></div>'}
async function admCsvLoad(file){try{const txt=await bzRead(file);const bil=Object.fromEntries(Object.entries(BMAP).filter(([,v])=>v));
 ADM.imp=bzConvert(txt,bil);if(!ADM.imp.raeder.length)throw new Error('Keine Räder gefunden.');admRender()}catch(e){ADM.imp=null;admRender();admToast(e.message||'Datei konnte nicht gelesen werden.')}}
/* ---------- Bearbeiten im Seitenfenster ---------- */
function admDrOpen(){const d=$('#admDr');d.hidden=false;requestAnimationFrame(()=>d.classList.add('on'))}
function admDrClose(){const d=$('#admDr');if(!d||d.hidden)return;d.classList.remove('on');ADM.edit=null;setTimeout(()=>{d.hidden=true;$('#admDrB').innerHTML=''},250)}
function admForm(id){const b=$('#admDrB'),x=id?admAll().find(y=>y.id===id):null,imp=!!(x&&x.imp);if(id&&!x)return;
 const r=x?x.r:{marke:'',modell:'',gr:'',rahmen:'',typ:'Pedelec',farben:[{jahr:String(new Date().getFullYear()),farbe:'',status:'lager'}]};
 const ov=(imp&&x.o.v)||{};ADM.edit={id,imp,r:imp?r:JSON.parse(JSON.stringify(r)),ov:JSON.parse(JSON.stringify(ov))};
 const fld=(n,l,v,t)=>'<label>'+l+'<input name="'+n+'" value="'+esc(v||'')+'"'+(t?' '+t:'')+(imp?' disabled':'')+'></label>';
 b.innerHTML='<form class="admf" id="admF"><div class="adrh"><div><small>'+(x?(imp?'Rad aus Veloport':'Eigenes Rad'):'Neues Rad')+'</small><h3>'+(x?esc(r.marke+' '+r.modell):'Rad hinzufügen')+'</h3></div><button type="button" class="adm-x" data-drclose aria-label="Schließen">×</button></div>'+
  (imp?'<p class="admnote">Modell, Größe und Ausstattung kommen aus Veloport und werden beim nächsten Import aktualisiert. Hier änderst du Preis, Angebot, Verfügbarkeit und Foto – das bleibt auch nach einem neuen Import erhalten.</p>':'')+
  '<div class="g3"><label>Marke<input name="marke" list="admMkL" value="'+esc(r.marke||'')+'" required'+(imp?' disabled':'')+'></label>'+fld('modell','Modell',r.modell,'required')+fld('gr','Rahmenhöhe',r.gr,'placeholder="z. B. 47 cm"')+
  '<label>Rahmenform<select name="rahmen"'+(imp?' disabled':'')+'><option value="">–</option>'+ADM_RF.map(f=>'<option'+(r.rahmen===f?' selected':'')+'>'+f+'</option>').join('')+'</select></label>'+fld('typ','Art',r.typ,'placeholder="Pedelec"')+
  '<div class="cks"><label class="ck"><input type="checkbox" name="gebraucht"'+(r.gebraucht?' checked':'')+(imp?' disabled':'')+'> Gebraucht</label><label class="ck"><input type="checkbox" name="vorfuehr"'+(r.vorfuehr?' checked':'')+(imp?' disabled':'')+'> Vorführrad</label></div></div>'+
  '<datalist id="admMkL">'+ADM_MK.map(m=>'<option value="'+esc(m)+'">').join('')+'</datalist>'+
  '<h4>Farben &amp; Ausführungen</h4><div id="admV">'+(ADM.edit.r.farben||[]).map((f,i)=>admVar(f,i,imp)).join('')+'</div>'+
  (imp?'':'<button type="button" class="ghost" id="admAddV">+ Weitere Farbe</button>')+
  '<div class="admrow asave"><button class="cta" type="submit">Speichern</button><button type="button" class="ghost" data-drclose>Abbrechen</button>'+(imp&&Object.keys(ov).length?'<button type="button" class="ghost" id="admReset">Änderungen zurücksetzen</button>':'')+'</div><p class="err" id="admE" role="alert"></p></form>';
 admDrOpen();b.scrollTop=0}
function admVar(f,i,imp){const o=(imp&&ADM.edit&&ADM.edit.ov[f.id])||{},g=n=>o[n]!==undefined?o[n]:f[n];const im=g('bild');
 const ro=()=>imp?' disabled':'';
 return '<div class="admv'+(o.hidden?' off':'')+'" data-i="'+i+'"><div class="aph">'+(im?'<img'+WH(esc(im))+' loading="lazy" decoding="async" src="'+esc(im)+'" alt="">':'<span>Kein Foto</span>')+'<label class="up">'+(im?'Foto ersetzen':'Foto wählen')+'<input type="file" accept="image/*" data-up="'+i+'"></label>'+(im?'<button type="button" data-rmb="'+i+'">Foto entfernen</button>':'')+'</div>'+
  '<div class="vf"><label>Modelljahr<input name="jahr" value="'+esc(f.jahr||'')+'"'+ro()+'></label><label>Farbe<input name="farbe" value="'+esc(f.farbe||'')+'"'+ro()+' required></label>'+
  '<label>Preis (€)<input name="preis" inputmode="numeric" value="'+esc(g('preis')||'')+'"></label><label>Angebotspreis (€)<input name="angebot" inputmode="numeric" value="'+esc(g('angebot')||'')+'" placeholder="leer = kein Angebot"></label>'+
  '<label>Verfügbarkeit<select name="status"><option value="lager"'+(g('status')!=='bestellt'?' selected':'')+'>Angeliefert</option><option value="bestellt"'+(g('status')==='bestellt'?' selected':'')+'>Bestellt</option></select></label><label>Voraussichtlich<input name="ab" value="'+esc(g('ab')||'')+'" placeholder="z. B. KW 48"></label>'+
  (imp?'':'<label>Motor<input name="motor" value="'+esc(f.motor||'')+'"></label><label>Akku<input name="akku" value="'+esc(f.akku||'')+'" placeholder="625 Wh"></label><label>Schaltung<input name="schaltung" value="'+esc(f.schaltung||'')+'"></label>')+
  '</div><div class="vb"><label class="ck"><input type="checkbox" name="vres"'+(g('res')?' checked':'')+'> Reserviert</label>'+(imp?'<label class="ck"><input type="checkbox" name="vhid"'+(o.hidden?' checked':'')+'> Diese Farbe ausblenden</label>':'<button type="button" class="del" data-rmv="'+i+'">Farbe entfernen</button>')+'</div></div>'}
const admNum=v=>{v=String(v||'').replace(/[^\d,]/g,'').replace(',','.');const n=Math.round(parseFloat(v));return isFinite(n)&&n>0?n:null};
function admRead(){const F=$('#admF'),E=ADM.edit,r=E.r;return $$('.admv',F).map(el=>{const q=n=>{const i=$('[name='+n+']',el);return i?i.value.trim():''};const i=+el.dataset.i,f=r.farben[i]||{};
  return {i,f,jahr:q('jahr'),farbe:q('farbe'),preis:admNum(q('preis')),angebot:admNum(q('angebot')),status:q('status'),ab:q('ab'),motor:q('motor'),akku:q('akku'),schaltung:q('schaltung'),hid:!!($('[name=vhid]',el)||{}).checked,res:!!($('[name=vres]',el)||{}).checked}})}
async function admSave(){const E=ADM.edit,F=$('#admF'),err=$('#admE');err.textContent='';const vs=admRead();
 if(vs.some(v=>v.angebot&&v.preis&&v.angebot>=v.preis)){err.textContent='Der Angebotspreis muss unter dem Preis liegen.';return}
 try{if(E.imp){const ov={};vs.forEach(v=>{const f=v.f,o=Object.assign({},E.ov[f.id]||{});
    const set=(n,val)=>{const base=f[n]===undefined?null:f[n];if((val||null)===(base||null))delete o[n];else o[n]=val===null||val===''?null:val};
    set('preis',v.preis);set('angebot',v.angebot);set('status',v.status);set('ab',v.status==='bestellt'?v.ab:'');{const br=!!f.res;if(v.res===br)delete o.res;else o.res=v.res}if(v.hid)o.hidden=true;else delete o.hidden;
    if(o.bild===(f.bild||null)||o.bild===undefined)delete o.bild;
    if(Object.keys(o).length)ov[f.id]=o});
   const cur=ADM.rows[E.id]||{};await ADM.db.doc('lager/'+E.id).set({hidden:!!cur.hidden,key:E.id,v:ov,ts:Date.now()})}
  else{const val=n=>{const i=$('[name='+n+']',F);return i.type==='checkbox'?i.checked:i.value.trim()};
   const rad={marke:val('marke'),modell:val('modell'),gr:val('gr'),rahmen:val('rahmen'),typ:val('typ')||'Pedelec'};if(val('gebraucht'))rad.gebraucht=true;if(val('vorfuehr'))rad.vorfuehr=true;
   if(!rad.marke||!rad.modell){err.textContent='Bitte Marke und Modell eintragen.';return}
   const id=E.id||('neu-'+Date.now());
   rad.farben=vs.map((v,k)=>{const f=E.r.farben[v.i]||{};const o={id:f.id||('e'+Date.now().toString(36)+k),jahr:v.jahr,farbe:v.farbe,status:v.status||'lager'};
    ['preis','angebot','motor','akku','schaltung'].forEach(n=>{if(v[n])o[n]=v[n]});if(v.status==='bestellt'&&v.ab)o.ab=v.ab;if(v.res)o.res=true;if(f.bild)o.bild=f.bild;return o});
   if(!rad.farben.length||rad.farben.some(f=>!f.farbe)){err.textContent='Jede Ausführung braucht eine Farbe.';return}
   const cur=ADM.rows[id]||{};await ADM.db.doc('lager/'+id).set({rad,hidden:!!cur.hidden,ts:Date.now()})}
  admLog((E.imp?'Rad geändert':E.id?'Eigenes Rad geändert':'Eigenes Rad angelegt')+' · '+([$('[name=marke]',F),$('[name=modell]',F)].map(i=>i&&i.value||'').join(' ').trim()||(E.r.marke+' '+E.r.modell)));admToast('Gespeichert – gilt sofort auf der Seite.');admDrClose();if(ADM.tab==='neu')ADM.tab='raeder';setTimeout(admRender,260)}
 catch(e){err.textContent='Speichern fehlgeschlagen'+(e&&e.code==='quota_exceeded'?' (Speicher voll)':'')+'. Bitte nochmal versuchen.'}}
async function admPhoto(i,file){const E=ADM.edit;admToast('Foto wird hochgeladen …');
 try{const url=await admUpload(file);admKeep();const f=E.r.farben[i];if(E.imp){E.ov[f.id]=Object.assign({},E.ov[f.id],{bild:url})}else{f.bild=url}
  admRedrawVars();admToast('Foto übernommen – noch „Speichern“ drücken.')}catch(e){admToast(ADM.assets||FBC?'Foto konnte nicht hochgeladen werden.':'Foto-Upload ist hier nicht freigeschaltet.')}}
function admKeep(){const E=ADM.edit;admRead().forEach(v=>{const f=E.r.farben[v.i];if(!f)return;if(E.imp){const o=E.ov[f.id]=Object.assign({},E.ov[f.id]);['preis','angebot','status','ab'].forEach(n=>{o[n]=v[n]});if(v.res===!!f.res)delete o.res;else o.res=v.res;if(v.hid)o.hidden=true;else delete o.hidden}
 else Object.assign(f,{res:v.res||undefined,jahr:v.jahr,farbe:v.farbe,preis:v.preis,angebot:v.angebot,status:v.status,ab:v.ab,motor:v.motor,akku:v.akku,schaltung:v.schaltung})})}
function admRedrawVars(){const E=ADM.edit;$('#admV').innerHTML=E.r.farben.map((f,i)=>admVar(f,i,E.imp)).join('')}
let admT;function admToast(t){const el=$('#admToast');el.textContent=t;el.classList.add('on');clearTimeout(admT);admT=setTimeout(()=>el.classList.remove('on'),3200)}
/* ---------- Ereignisse ---------- */
$('#adm').addEventListener('click',async e=>{const t=e.target;
 if(t.closest('[data-aclose]')){admClose();return}
 if(t.closest('#admGoC')){admIn();return}
 if(t.closest('[data-alogout]')){try{await FB.auth.signOut()}catch(_){}ADM.ok=false;location.hash='';location.reload();return}
 if(t.closest('[data-drclose]')){admDrClose();if(ADM.tab==='neu'){ADM.tab='raeder';admRender()}return}
 
 const tb=t.closest('#admTabs button');if(tb){admDrClose();ADM.dirty=0;ADM.tab=tb.dataset.t;admRender();$('#admBody').scrollTop=0;return}
 const go=t.closest('[data-go]');if(go){ADM.tab=go.dataset.go;admRender();return}
 if(t.closest('[data-anew]')){admForm(null);return}
 const hd=t.closest('[data-ah]');if(hd){e.stopPropagation();const id=hd.dataset.ah,cur=ADM.rows[id];try{if(cur)await ADM.db.doc('lager/'+id).update({hidden:!cur.hidden,ts:Date.now()});else await ADM.db.doc('lager/'+id).set({key:id,hidden:true,v:{},ts:Date.now()});admToast(cur&&cur.hidden?'Wieder sichtbar.':'Ausgeblendet – auf der Seite nicht mehr sichtbar.');admLog((cur&&cur.hidden?'Rad eingeblendet':'Rad ausgeblendet')+' · '+admNm(id))}catch(_){admToast('Ging nicht – bitte nochmal.')}return}
 const dl=t.closest('[data-ad]');if(dl){if(dl.dataset.sure!=='1'){dl.dataset.sure='1';dl.textContent='Wirklich löschen?';return}const nm=admNm(dl.dataset.ad);try{await ADM.db.doc('lager/'+dl.dataset.ad).delete();admToast('Gelöscht.');admLog('Eigenes Rad gelöscht · '+nm)}catch(_){admToast('Ging nicht – bitte nochmal.')}return}
 const e2=t.closest('[data-edit2]');if(e2){admForm(e2.dataset.edit2);return}
 const ed=t.closest('[data-edit]');if(ed&&!t.closest('button,input,label')){admForm(ed.dataset.edit);return}
 if(t.closest('#admAddV')){admKeep();const E=ADM.edit,l=E.r.farben[E.r.farben.length-1]||{};E.r.farben.push({jahr:l.jahr||'',farbe:'',status:'lager',preis:l.preis,motor:l.motor,akku:l.akku,schaltung:l.schaltung});admRedrawVars();return}
 const rv=t.closest('[data-rmv]');if(rv){admKeep();const E=ADM.edit;if(E.r.farben.length<2){admToast('Mindestens eine Farbe muss bleiben.');return}E.r.farben.splice(+rv.dataset.rmv,1);admRedrawVars();return}
 const rb=t.closest('[data-rmb]');if(rb){admKeep();const E=ADM.edit,f=E.r.farben[+rb.dataset.rmb];if(E.imp)E.ov[f.id]=Object.assign({},E.ov[f.id],{bild:null});else delete f.bild;admRedrawVars();return}
 if(t.closest('#admReset')){const b=t.closest('#admReset');if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Wirklich zurücksetzen?';return}const E=ADM.edit;try{await ADM.db.doc('lager/'+E.id).set({key:E.id,hidden:!!(ADM.rows[E.id]||{}).hidden,v:{},ts:Date.now()});admToast('Zurückgesetzt.');admLog('Änderungen zurückgesetzt · '+admNm(E.id));admDrClose();setTimeout(admRender,260)}catch(_){}return}
 if(t.closest('#admBzX')){ADM.imp=null;admRender();return}
 if(t.closest('#admBzGo')){const P=ADM.imp,b=t.closest('#admBzGo');b.disabled=true;b.textContent='Wird übernommen …';
  try{const d={stand:P.stand,quelle:P.quelle,anzahl:P.anzahl,raeder:P.raeder,ts:Date.now()};if(JSON.stringify(d).length>250000)throw {code:'zu_gross'};await ADM.db.doc('bestand/aktuell').set(d);ADM.imp=null;admToast('Neuer Bestand ist online.');tvAnstoss();admLog('Neuer Veloport-Bestand eingespielt ('+P.raeder.length+' Modelle)');ADM.tab='dash';admRender()}
  catch(err){b.disabled=false;b.textContent='Bestand übernehmen';admToast(err&&err.code==='zu_gross'?'Bestand zu groß für einen Speicherplatz – bitte melden.':'Übernehmen fehlgeschlagen – bitte nochmal.')}return}
 if(t.closest('#admBzReset')){const b=t.closest('#admBzReset');if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Wirklich auf Datei-Bestand zurück?';return}try{await ADM.db.doc('bestand/aktuell').delete();LG.DB=null;admRefresh();admToast('Datei-Bestand ist wieder aktiv.');admLog('Bestand auf Datei-Stand zurückgesetzt');admRender()}catch(_){admToast('Ging nicht – bitte nochmal.')}return}});
$('#adm').addEventListener('change',async e=>{const t=e.target;
 const u=t.closest('[data-up]');if(u&&u.files[0]){admPhoto(+u.dataset.up,u.files[0]);return}
 const fu=t.closest('[data-fup]');if(fu&&fu.files[0]){const [id,fid]=fu.dataset.fup.split('|'),x=admAll().find(y=>y.id===id);if(!x)return;fu.closest('.afc').classList.add('busy');admToast('Foto wird hochgeladen …');
  try{const url=await admUpload(fu.files[0]);await admPatch(x,fid,{bild:url});admToast('Foto ist online.')}catch(_){fu.closest('.afc').classList.remove('busy');admToast(ADM.assets||FBC?'Foto konnte nicht hochgeladen werden.':'Foto-Upload ist hier nicht freigeschaltet.')}return}
 if(t.id==='admCsv'&&t.files[0]){admCsvLoad(t.files[0]);return}
 if(t.id==='admMk'){ADM.mk=t.value;admRender();return}if(t.id==='admSt'){ADM.st=t.value;admRender();return}if(t.id==='admSo'){ADM.sort=t.value;admRender();return}
 if(t.id==='admFmk'){ADM.fmk=t.value;admRender();return}if(t.id==='admAnur'){ADM.anur=t.checked;admRender();return}
 const dp=t.closest('[data-dp]');if(dp){const [id,fid,n]=dp.dataset.dp.split('|'),x=admAll().find(y=>y.id===id);if(!x)return;const v=admNum(dp.value),f=admEff(x).find(y=>y.id===fid)||{};
  const pr=n==='preis'?v:f.preis,an=n==='angebot'?v:f.angebot;if(an&&pr&&an>=pr){admToast('Angebot muss unter dem Preis liegen.');dp.value=f[n]||'';return}
  try{await admPatch(x,fid,{[n]:v});admToast('Gespeichert.')}catch(_){admToast('Ging nicht – bitte nochmal.')}}});
$('#adm').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-dp]')){e.preventDefault();e.target.blur()}});
$('#adm').addEventListener('input',e=>{const t=e.target;if(t.id==='admQ'||t.id==='admAq'){if(t.id==='admQ')ADM.q=t.value;else ADM.aq=t.value;const p=t.selectionStart,id=t.id;admRender();const q=$('#'+id);q.focus();q.setSelectionRange(p,p)}});
$('#adm').addEventListener('submit',async e=>{e.preventDefault();if(e.target.id==='admF'){admSave();return}
 if(e.target.id==='admSet'){const f=e.target,v={hinweis:f.hinweis.value.trim(),hinweisAus:f.hinweisAus.checked,stand:f.stand.value.trim(),dealsAus:f.dealsAus.checked,ts:Date.now()};
  try{await admSetSave(v,'Lager-Texte geändert')}catch(_){admToast('Speichern fehlgeschlagen.')}}});
['dragover','dragleave','drop'].forEach(ev=>$('#adm').addEventListener(ev,e=>{const d=e.target.closest&&e.target.closest('#admDrop');if(!d)return;e.preventDefault();d.classList.toggle('hov',ev==='dragover');if(ev==='drop'&&e.dataTransfer.files[0])admCsvLoad(e.dataTransfer.files[0])}));
addEventListener('keydown',e=>{if(e.key!=='Escape'||$('#adm').hidden)return;if(!$('#admDr').hidden){admDrClose();if(ADM.tab==='neu'){ADM.tab='raeder';admRender()}}else admClose()});
document.addEventListener('submit',async e=>{if(e.target.id!=='admPwF')return;e.preventDefault();const u=$('#admU'),i=$('#admPw'),g=$('#admGo'),er=$('#admPwE');if(!i||g.disabled)return;
 if(!u.value.trim()||!i.value){er.textContent='Bitte Benutzer und Passwort eingeben.';return}g.disabled=true;er.textContent='';
 try{await FB.auth.signInWithEmailAndPassword(admMail(u.value),i.value);if(await admFbOk()){admIn();return}await FB.auth.signOut();er.textContent='Dieses Konto ist noch nicht freigeschaltet. Ein Admin sieht deine Anfrage unter „Benutzer“.'}
 catch(x){const c=(x&&x.code)||'';er.textContent=c==='auth/too-many-requests'?'Zu viele Versuche. Bitte in einigen Minuten nochmal.':c==='auth/network-request-failed'?'Keine Verbindung. Bitte Internet prüfen.':'Benutzer oder Passwort falsch.'}
 g.disabled=false;i.value='';i.focus()});
(()=>{let n=0,t0=0;const c=$('.legalbar span');if(c)c.addEventListener('click',()=>{const t=Date.now();n=t-t0<600?n+1:1;t0=t;if(n>=5){n=0}})})();
function admHash(){if(location.hash==='#admin')admOpen()}addEventListener('hashchange',admHash);admHash();
/* Filterleiste kompakt, sobald sie oben klebt – Höhe wird ausgeglichen (kein Springen), Umschalten mit Puffer (kein Flackern) */
(function(){const bar=$('#lgBar'),sn=$('#lgSent'),fb=$('#lgFbtn');if(!bar||!sn)return;let mini=false,hFull=0,tk=0;
 const set=m=>{if(m===mini)return;if(m){hFull=bar.offsetHeight}mini=m;bar.classList.toggle('mini',m);
  if(!m){bar.classList.remove('open');fb.setAttribute('aria-expanded','false');bar.style.marginBottom=''}else fit()};
 const fit=()=>{if(!mini)return;const base=parseFloat(getComputedStyle(bar).getPropertyValue('--mb'))||26;bar.style.marginBottom=(base+Math.max(0,hFull-bar.offsetHeight))+'px'};
 const chk=()=>{tk=0;if(cur!=='lager')return;const y=sn.getBoundingClientRect().top,top=parseFloat(getComputedStyle(bar).top)||84;
  if(!mini&&y<top-40)set(true);else if(mini&&y>top+40)set(false)};
 addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(chk)},{passive:true});addEventListener('resize',()=>{if(mini){set(false);chk()}});
 fb.addEventListener('click',()=>{const o=!bar.classList.contains('open');bar.classList.toggle('open',o);fb.setAttribute('aria-expanded',String(o));fit()});
 const cnt=()=>{const n=(LG.f.rf?1:0)+(LG.f.gr?1:0)+(LG.f.nur?1:0)+(LG.f.sort&&LG.f.sort!=='neu'?1:0),b=$('#lgFn');b.hidden=!n;b.textContent=n};
 ['click','change'].forEach(t=>bar.addEventListener(t,()=>setTimeout(cnt,0)));})();
/* Endlos-Animationen (Hintergrund, Glanz, Schweben) 25 % ruhiger – einmalige Effekte bleiben unverändert */
(function calm(){try{document.getAnimations().forEach(a=>{const t=a.effect&&a.effect.getTiming&&a.effect.getTiming();if(t&&t.iterations===Infinity&&!a._calm){a.playbackRate=.75;a._calm=1}})}catch(e){}if((calm.n=(calm.n||0)+1)<7)setTimeout(calm,2500)})();
/* ---------- i:SY Treffen: Bilder & Videos ---------- */
(function(){const D={"F":[["2024","img/treffen-luft.webp",800,600],["2024","img/treffen-hafen.webp",900,506],["2024","img/treffen-feld.webp",800,600],["2023","img/treffen/bild1-msi-jpg.webp",900,600],["2023","img/treffen/bild2-msi-jpg.webp",900,600],["2023","img/treffen/bild3-msi-jpg.webp",600,900],["2023","img/treffen/bild4-msi-jpg.webp",600,900],["2023","img/treffen/bild5-msi-jpg.webp",600,900],["2023","img/treffen/bild6-msi-jpg.webp",900,600],["2023","img/treffen/bild7-msi-jpg.webp",900,506],["2023","img/treffen/bild8-msi-jpg.webp",900,506],["2023","img/treffen/bild9-msi-jpg.webp",900,600],["2023","img/treffen/bild10-msi-jpg.webp",900,600],["2022","img/treffen/isytreffen22.webp",600,800],["2022","img/treffen/isytreffen22-2.webp",600,800],["2022","img/treffen/isytreffen22-3.webp",600,800],["2022","img/treffen/isytreffen22-4.webp",800,600],["2022","img/treffen/isytreffen22-5.webp",800,600],["2022","img/treffen/isytreffen22-6.webp",800,600],["2022","img/treffen/isytreffen22-7.webp",800,600],["2022","img/treffen/isytreffen22-8.webp",800,600],["2022","img/treffen/isytreffen22-9.webp",800,600],["2022","img/treffen/isytreffen22-10.webp",800,600],["2022","img/treffen/isytreffen22-11.webp",800,600],["2022","img/treffen/isytreffen22-12.webp",800,600],["2022","img/treffen/isytreffen22-13.webp",800,600],["2022","img/treffen/isytreffen22-14.webp",800,600],["2022","img/treffen/isytreffen22-15.webp",800,600],["2022","img/treffen/isytreffen22-16.webp",800,600],["2022","img/treffen/isytreffen22-17.webp",800,600],["2022","img/treffen/isytreffen22-18.webp",800,600],["2019","img/treffen/dji-0256.webp",800,600],["2019","img/treffen/dsc01156.webp",800,600],["2019","img/treffen/dsc01203.webp",800,600],["2019","img/treffen/dsc01121.webp",800,600],["2019","img/treffen/dsc01092.webp",800,600],["2019","img/treffen/dsc01253.webp",800,600],["2019","img/treffen/dsc01233.webp",800,600],["2019","img/treffen/dsc07380.webp",800,600],["2019","img/treffen/dsc07372.webp",800,600],["2019","img/treffen/dsc07356.webp",800,600],["2019","img/treffen/dsc07388.webp",800,600],["2019","img/treffen/dji-0286.webp",800,600],["2019","img/treffen/dji-0280.webp",800,600],["2019","img/treffen/dji-0276-2.webp",800,600],["2019","img/treffen/dsc01405.webp",800,600],["2019","img/treffen/dsc01391.webp",800,600],["2019","img/treffen/dsc01346.webp",800,600],["2019","img/treffen/dsc00493.webp",800,600],["2019","img/treffen/dsc00507.webp",800,600],["2019","img/treffen/dsc07445.webp",800,600],["2017","img/treffen/isytreffen2017-1.webp",800,600],["2017","img/treffen/isytreffen2017-3.webp",600,800],["2017","img/treffen/isytreffen2017-4.webp",800,600],["2017","img/treffen/isytreffen2017-5.webp",800,600],["2017","img/treffen/isytreffen2017-6.webp",800,600],["2017","img/treffen/isytreffen2017-7.webp",800,600],["2017","img/treffen/isytreffen2017-8.webp",800,600],["2017","img/treffen/isytreffen2017-9.webp",800,600],["2017","img/treffen/isytreffen2017-10.webp",800,600],["2017","img/treffen/isytreffen2017-11.webp",800,600],["2017","img/treffen/isytreffen2017-12.webp",800,600],["2017","img/treffen/isytreffen2017-13.webp",800,600],["2017","img/treffen/isytreffen2017-14.webp",800,600],["2017","img/treffen/isytreffen2017-15.webp",800,600]],"V":[["2024","3n_MimDOJBg","Weltrekord-Treffen 2024 · Teil 1"],["2024","6xEMwZU5ZA4","Weltrekord-Treffen 2024 · Teil 2"],["2024","PP0u439sgIo","Weltrekord-Treffen 2024 · Teil 3"],["","PXjrkMdoUCA","Laola-Welle beim i:SY-Treffen"],["2023","qLEz1Aw5_pc","Impressionen i:SY-Treffen 2023"],["2023","erCg5RpyckM","2023 von oben · Drohnenflug 1"],["2023","t7cUib1dZsY","2023 von oben · Drohnenflug 2"],["2023","wvUUzUj-Y-Q","Mittendrin 2023"],["2022","2OLN6HsOyDc","i:SY-Treffen 2022 mit Velorep"],["2022","XHKmjqfqnIc","i:SY-Treffen 2022 · Teil 2"],["2022","QmvngbETM_Y","i:SY-Treffen 2022 · Teil 3"],["2022","eggJxIOqZvw","i:SY-Treffen 2022 · Teil 4"]],"P":["isy-header2022","isy-header2022-2","isy-header2022-3","isy-header2022-4","isy-header2022-5"]},G=$('#tgG');if(!G)return;
 const YS=['2024','2023','2022','2019','2017'],TX={2024:'Weltrekord: 283 i:SY in einer Schlange',2023:'Wieder mit Velorep auf dem Rheinradweg',2022:'Über 200 Fahrer nach der Corona-Pause',2019:'Großes Treffen mit Velorep, auch von oben',2017:'Das erste i:SY-Treffen in Wörth'};
 let Y='',L=[],K=0;
 function draw(){const F=D.F.filter(f=>!Y||f[0]===Y),V=D.V.filter(v=>!Y||v[0]===Y);
  $('#tgY').innerHTML='<button type="button" data-y="" class="'+(Y?'':'on')+'">Alle<small>'+(D.F.length+D.V.length)+'</small></button>'+YS.map(y=>{const n=D.F.filter(f=>f[0]===y).length+D.V.filter(v=>v[0]===y).length;return n?'<button type="button" data-y="'+y+'" class="'+(Y===y?'on':'')+'">'+y+'<small>'+n+'</small></button>':''}).join('');
  const vc=v=>'<button type="button" class="vc" data-yt="'+v[1]+'" data-t="'+esc(v[2])+'"><img'+WH('img/treffen/yt-'+v[1]+'.webp')+' decoding="async" src="img/treffen/yt-'+v[1]+'.webp" alt="" loading="lazy"><span class="pl" aria-hidden="true"></span><span class="vt">'+(v[0]?'<i>'+v[0]+'</i>':'<i>Video</i>')+'<b>'+esc(v[2])+'</b></span></button>';
  const nz=(n,a,b)=>n?n+' '+(n===1?a:b):'';
  L=F;G.innerHTML=(Y?[Y]:YS).map(y=>{const fs=F.map((f,i)=>[f,i]).filter(([f])=>f[0]===y),vs=V.filter(v=>v[0]===y);if(!fs.length&&!vs.length)return '';
   return '<div class="tgyh"><span class="yy">'+y+'</span><div><h3>i:SY-Treffen</h3><p>'+[TX[y],nz(fs.length,'Foto','Fotos'),nz(vs.length,'Video','Videos')].filter(Boolean).join(' · ')+'</p></div></div>'+(vs.length?'<div class="tgv" data-n="'+Math.min(vs.length,5)+'">'+vs.map(vc).join('')+'</div>':'')+(fs.length?'<div class="tgg">'+fs.map(([f,i])=>'<button type="button" data-i="'+i+'" aria-label="Foto '+(i+1)+' vergrößern"><img decoding="async" src="'+f[1]+'" alt="i:SY-Treffen '+y+'" loading="lazy" width="'+f[2]+'" height="'+f[3]+'"></button>').join('')+'</div>':'')}).join('')
   +(()=>{const vs=Y?[]:V.filter(v=>!v[0]);return vs.length?'<div class="tgyh"><span class="yy">+</span><div><h3>Weitere Videos</h3><p>'+nz(vs.length,'Video','Videos')+'</p></div></div><div class="tgv" data-n="'+Math.min(vs.length,5)+'">'+vs.map(vc).join('')+'</div>':''})()
   +'<p class="tgnote">Videos werden erst beim Antippen von YouTube geladen.</p>'}
 const lb=$('#tgLb'),st=$('#tgSt'),cap=$('#tgCap');
 function open(){lb.hidden=false;document.body.style.overflow='hidden';requestAnimationFrame(()=>lb.classList.add('on'))}
 function close(){lb.classList.remove('on');st.innerHTML='';document.body.style.overflow='';setTimeout(()=>{lb.hidden=true},300)}
 function show(i){K=(i+L.length)%L.length;const f=L[K];st.innerHTML='<img'+WH(f[1])+' loading="lazy" decoding="async" src="'+f[1]+'" alt="i:SY-Treffen '+f[0]+'">';cap.textContent='i:SY-Treffen '+f[0]+' · '+(K+1)+' / '+L.length;lb.querySelectorAll('.tgnav').forEach(b=>b.hidden=L.length<2)}
 function vid(id,t,ok){if(!ok&&!ytOk()){st.innerHTML=ytConsent(id,t);cap.textContent=t;lb.querySelectorAll('.tgnav').forEach(b=>b.hidden=true);return}st.innerHTML='<div class="tgvf"><iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" title="'+esc(t)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
  cap.innerHTML=esc(t)+'<a href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">Auf YouTube öffnen ↗</a>';lb.querySelectorAll('.tgnav').forEach(b=>b.hidden=true)}
 $('#tgY').addEventListener('click',e=>{const b=e.target.closest('[data-y]');if(!b)return;Y=b.dataset.y;draw()});
 window.tgYear=y=>{Y=YS.includes(y)?y:'';draw()};
 G.addEventListener('click',e=>{const yv=e.target.closest('[data-yt]');if(yv){vid(yv.dataset.yt,yv.dataset.t);open();return}const b=e.target.closest('[data-i]');if(!b)return;show(+b.dataset.i);open()});
 
 lb.addEventListener('click',e=>{const yg=e.target.closest('[data-ytgo]');if(yg){if($('#ytRem')&&$('#ytRem').checked)LS.set('vc_yt',1);vid(yg.dataset.ytgo,yg.dataset.t,1);return}if(e.target.closest('[data-tgx]')||e.target===lb||e.target===st){close();return}const n=e.target.closest('[data-tgn]');if(n)show(K+ +n.dataset.tgn)});
 addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowRight'&&!st.querySelector('iframe'))show(K+1);else if(e.key==='ArrowLeft'&&!st.querySelector('iframe'))show(K-1)});
 let sx=null;lb.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',e=>{if(sx==null||st.querySelector('iframe'))return;const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(K+(d<0?1:-1));sx=null});
 draw()})();
/* ===================== Neu 12.11.: Merkliste, Vergleich, Rad-Finder, Probefahrt, Dienstrad-Rechner, Bewertungen, Schriftgröße, Datenschutz, SEO ===================== */
document.documentElement.lang='de';
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.6-4.6-9.4-9.4C1.2 7.4 3.6 4 7.1 4c2 0 3.6 1.1 4.9 2.8C13.3 5.1 14.9 4 16.9 4c3.5 0 5.9 3.4 4.5 7.1-1.8 4.8-9.4 9.4-9.4 9.4z"/></svg>';
function waOpen(txt){const a=document.createElement('a');a.dataset.noan='1';/* nicht als WhatsApp-Klick zählen: Formular/Probefahrt zählen selbst (Tiry 01.12.2026) */a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(txt);a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()}
/* Detailfenster auch mit fremder Liste (Finder, Merkliste) öffnen – danach gilt wieder die Lagerliste */
function lgOpenList(list,i){if(!list.length)return;LG.list=list;LG.ext=1;lgShow(i,1)}
const lgClose0=lgClose;lgClose=function(){lgClose0();if(LG.ext){LG.ext=0;if(LG.ok)LG.list=lgFilter()}};

/* ---------- SEO: Titel + Beschreibung je Bereich ---------- */
const SEO={start:['Velocenter Hessert · E-Bikes & Werkstatt in Wörth am Rhein','E-Bikes, Bosch Service Center und eigene Werkstatt in Wörth am Rhein. i:SY Experte, KTM, QiO, Velo de Ville, Victoria. Leasing, 0 % Finanzierung. Familienbetrieb seit 1995.'],
 service:['Werkstatt, Inspektion & Dienstrad-Leasing · Velocenter Hessert Wörth','Inspektion, Reparatur und Bosch-Diagnose für Fahrrad, E-Bike und E-Dreirad in Wörth am Rhein. Termin online anfragen, Dienstrad-Rechner, Leasing mit fast allen Anbietern.'],
 marken:['E-Bike-Marken: KTM, i:SY, QiO, Velo de Ville, Victoria · Velocenter Hessert','Unsere Marken in Wörth am Rhein: KTM, i:SY, QiO, Velo de Ville, Victoria, Stevens, Gudereit und Van Raam. Beratung und Probefahrt vor Ort.'],
 lager:['E-Bikes sofort verfügbar · Lager Velocenter Hessert Wörth am Rhein','E-Bikes, die jetzt bei uns in Wörth stehen: ansehen, merken, vergleichen und direkt Probefahrt anfragen. Mit Sonderangeboten.'],
 isy:['i:SY Experte in Wörth am Rhein · Velocenter Hessert','i:SY Experte seit 2015, über 1.000 i:SY verkauft: über 100 i:SY auf Lager, Probefahrt übers Wochenende, Ersatzteile vorrätig in Wörth am Rhein.'],
 treffen:['i:SY-Treffen Wörth · Weltrekord 2024 · Velocenter Hessert','Fotos und Videos der i:SY-Treffen 2017 bis 2024 in Wörth am Rhein, inklusive Weltrekord mit 283 i:SY.'],
 dreirad:['E-Dreiräder für Erwachsene · Velocenter Hessert Wörth','E-Dreiräder sicher und bequem: Beratung, Probefahrt und Service in Wörth am Rhein.'],
 kontakt:['Kontakt & Anfahrt · Velocenter Hessert, Hartmannstraße 25, Wörth','Telefon 07271 78033, WhatsApp 0163 5343133, info@velo-center.de. Hartmannstraße 25, 76744 Wörth am Rhein. Mi und So geschlossen.'],
 impressum:['Impressum · Velocenter Hessert','Impressum der Velocenter Hessert, Hartmannstraße 25, 76744 Wörth am Rhein.'],
 datenschutz:['Datenschutz · Velocenter Hessert','Datenschutzerklärung der Velocenter Hessert in Wörth am Rhein.'],
 warum:['Prototyp-Infos · Velocenter Hessert','Warum eine eigene Homepage für das Velocenter Hessert.']};
function seoSet(v){const s=SEO[v]||SEO.start;document.title=s[0];const m=(n,a,c)=>{let e=document.head.querySelector('meta['+a+'="'+n+'"]');if(!e){e=document.createElement('meta');e.setAttribute(a,n);document.head.append(e)}e.setAttribute('content',c)};
 m('description','name',s[1]);m('og:title','property',s[0]);m('og:description','property',s[1])}

/* ---------- Schriftgröße A+ ---------- */
(function(){const b=$('#fzB');if(!b)return;const L=['','fz1','fz2'],T=['A','A','A'],S=['+','++','−'];let i=Math.min(2,Math.max(0,+LS.get('vc_fz',0)||0));
 const ap=()=>{document.body.classList.remove('fz1','fz2');if(L[i])document.body.classList.add(L[i]);b.setAttribute('aria-pressed',String(i>0));b.innerHTML=T[i]+'<span>'+S[i]+'</span>';b.title=i<2?'Schrift größer':'Schrift normal';b.setAttribute('aria-label',i<2?'Schrift größer stellen':'Schrift wieder normal')};
 b.addEventListener('click',()=>{i=(i+1)%3;LS.set('vc_fz',i||null);ap()});ap()})();

/* ---------- Winter-Countdown (Sekunden) ---------- */
(function(){const D=$('#dealDays'),H=$('#cdH'),M=$('#cdM'),S=$('#cdS');
 const p=n=>String(n).padStart(2,'0');
 function t(){const [start,end]=akWin(),now=akNow(),ms=end-now;const on=now>=start&&ms>0&&!(SITE.aktion||{}).winterAus;$$('.wstrip:not(.spring):not(.akw)').forEach(w=>w.hidden=!on);if(!on)return;
  const d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60,s=Math.floor(ms/1e3)%60;
  if(D)D.textContent=d;if(H)H.textContent=p(h);if(M)M.textContent=p(m);if(S)S.textContent=p(s);$$('.wsd').forEach(x=>x.textContent=d);$$('.wsh').forEach(x=>x.textContent=p(h));$$('.wsm').forEach(x=>x.textContent=p(m));$$('.wss').forEach(x=>x.textContent=p(s))}
 t();setInterval(()=>{if(cur==='start'||cur==='service')t()},1000)})();

/* ---------- Saison: Gutschein (10.11.–24.12.), Frühjahrs-Check (März/April nach der Winter-Aktion) ---------- */
function saison(A){A=A||SITE.aktion||{};const now=akNow(),k=akKey(now),md=k.slice(5),z=akZr(A),[ws,we]=akWin(A);
 const wz=now>=ws&&now<=we,giftZeit=akIn(md,z.g[0],z.g[1]),springZeit=!wz&&akIn(md,z.f[0],z.f[1]);
 return{wz,winter:wz&&!A.winterAus,spring:springZeit&&!A.fjAus,gift:giftZeit&&!A.gutAus,giftZeit,springZeit}}
/* Datumsangaben der Winter-Aktion folgen dem Zeitraum aus dem Admin (Texte + Vorlese-Texte) */
const AK_TX=new Map();
function akTexte(){const [s0,e0]=akZr().w,R=[['01.11.2026',akDM(s0)+s0.slice(0,4)],['28.02.2027',akDM(e0)+e0.slice(0,4)],['Bis 28.02.','Bis '+akDM(e0)]];
 $$('#deal,#qkSeason,.wstrip.wcard').forEach(root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){if(!AK_TX.has(n))AK_TX.set(n,n.nodeValue);let v=AK_TX.get(n);R.forEach(([x,y])=>{v=v.split(x).join(y)});if(n.nodeValue!==v)n.nodeValue=v}
  [root,...root.querySelectorAll('[aria-label]')].forEach(x=>{const o=x.hasAttribute('data-akal')?x.getAttribute('data-akal'):x.getAttribute('aria-label');if(o==null)return;x.setAttribute('data-akal',o);let v=o;R.forEach(([p,q])=>{v=v.split(p).join(q)});x.setAttribute('aria-label',v)})})}
function akStrip(e,prev){const F=AK_FARB[e.farbe]||AK_FARB.rot,z=e.ziel||'termin',k=akKey(akNow()),d=e.bis?Math.max(0,Math.round((Date.parse(e.bis)-Date.parse(k))/864e5)):-1;
 return '<a class="wstrip akw" href="'+(AK_ZIEL[z]||'#termin')+'"'+(z==='termin'?' data-pre="'+esc(e.ti||'Termin')+'"':'')+(prev?' tabindex="-1" data-noan="1" aria-hidden="true"':' data-akv="e'+esc(e.id||'')+'"')+' style="--a1:'+F[0]+';--a2:'+F[1]+'">'+
  '<i aria-hidden="true"><svg><use href="#i-'+esc(e.icon||'spark')+'"/></svg></i><span class="wt"><small>'+(e.bis?'Aktion · bis '+akDM(e.bis):'Aktion')+'</small><strong>'+esc(e.ti||'Titel der Aktion')+(e.tx?' <em>'+esc(e.tx)+'</em>':'')+'</strong></span>'+
  (e.cd&&d>=0?'<span class="wd"><b>'+d+'</b><small>'+(d===1?'Tag':'Tage')+'</small></span>':'')+'<span class="wa" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span></a>'}
function akEigApply(){const k=akKey(akNow()),L=(((SITE.aktion||{}).eigene)||[]).filter(e=>akEigAktiv(e,k)),S=L.filter(e=>e.ort!=='termin'),T=L.filter(e=>e.ort==='termin'||e.ort==='beide');
 const s=$('#akStart'),t=$('#akTermin');if(s){s.hidden=!S.length;s.firstElementChild.innerHTML=S.map(e=>akStrip(e)).join('')}if(t)t.innerHTML=T.map(e=>akStrip(e)).join('');if(akObsFn)akObsFn()}
function seasonApply(){const {winter,spring,gift}=saison(),A=SITE.aktion||{};
 const g=$('#gutschein');if(g){g.hidden=!gift;const gs=$('.gtx>span',g);if(gs){if(!gs.dataset.o)gs.dataset.o=gs.textContent;gs.textContent=A.gutTxt||gs.dataset.o}}
 const dl=$('#deal');if(dl)dl.hidden=!winter;$$('.wstrip:not(.spring):not(.akw)').forEach(w=>{if(!winter)w.hidden=true});
 $$('.wonly').forEach(x=>x.hidden=!winter);$$('.wstrip.spring').forEach(x=>x.hidden=!spring);
 const q=$('#qkSeason');if(q&&!winter){q.classList.remove('qice');q.href='#termin';q.dataset.pre=spring?'Frühjahrs-Check (Inspektion)':'Inspektion';
  const u=q.querySelector('.ic use');if(u)u.setAttribute('href','#i-wrench');
  q.querySelector('.tx').innerHTML=spring?'<i>Saisonstart</i><b>Frühjahrs-Check</b><small>Rad fit für die Saison</small><em>Termin sichern</em>':'<i>Werkstatt</i><b>Inspektion</b><small>Sicher durch die Saison</small><em>Termin sichern</em>'}
 try{akTexte()}catch(_){}try{akEigApply()}catch(_){}}
seasonApply();

/* ---------- Merkliste ---------- */
const mKey=m=>[m.marke,m.modell,m.gebraucht?'g':'',m.vorfuehr?'v':''].join('|').toLowerCase();
let MERK=LS.get('vc_merk',[]);if(!Array.isArray(MERK))MERK=[];
const merkHas=k=>MERK.includes(k);
function merkUI(){$$('[data-merk]').forEach(b=>{const on=merkHas(b.dataset.merk);b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));if(b.classList.contains('hrtb'))b.lastChild.textContent=on?'Gemerkt':'Merken'});
 const n=MERK.length,bar=$('#mkBar');$('#mkN').textContent=n;$('#mkL').textContent=n===1?'Rad gemerkt':'Räder gemerkt';$('#mkV').hidden=n<2;bar.hidden=!(n&&(cur==='lager'||!$('#lgm').hidden))}
function merkToggle(k,btn){const i=MERK.indexOf(k);if(i>=0)MERK.splice(i,1);else{MERK.push(k);if(MERK.length>12)MERK.shift()}LS.set('vc_merk',MERK);merkUI();if(btn){btn.classList.remove('pop');void btn.offsetWidth;btn.classList.add('pop')}if(!$('#cmp').hidden)cmpDraw()}
document.addEventListener('click',e=>{const h=e.target.closest('[data-merk]');if(!h)return;e.preventDefault();e.stopPropagation();merkToggle(h.dataset.merk,h)},true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('[data-merk]'))e.stopPropagation()},true);
addEventListener('hashchange',()=>setTimeout(merkUI,600));

/* ---------- Vergleich ---------- */
function cmpModels(){const by=new Map((LG.M||[]).map(m=>[mKey(m),m]));return MERK.map(k=>({k,m:by.get(k)}))}
function cmpOpen(){lgLoad().then(()=>{const c=$('#cmp');cmpDraw();clearTimeout(c._ht);c.hidden=false;document.body.style.overflow='hidden';requestAnimationFrame(()=>c.classList.add('on'));$('.rf-x',c).focus()})}
function cmpClose(){const c=$('#cmp');c.classList.remove('on');document.body.style.overflow='';clearTimeout(c._ht);c._ht=setTimeout(()=>{c.hidden=true},320)}
function cmpDraw(){const L=cmpModels(),ok=L.filter(x=>x.m);
 $('#cmpS').textContent=L.length?(L.length===1?'1 Rad gemerkt. Merk dir ein zweites, um zu vergleichen.':L.length+' Räder nebeneinander. Gelb markiert = Unterschied.'):'';
 if(!L.length){$('#cmpB').innerHTML='<div class="cmp-empty"><p>Noch nichts gemerkt.</p><p style="margin-top:8px">Tipp bei einem Rad auf das Herz '+HEART.replace('<svg','<svg style="width:18px;height:18px;vertical-align:-3px;fill:none;stroke:#C8102E;stroke-width:2"')+', dann erscheint es hier.</p></div>';$('#cmpF').innerHTML='<a class="cta" href="#lager" data-cmpx>Zum Lager</a>';return}
 const uniq=a=>[...new Set(a.filter(Boolean))];
 const R=[['Preis',m=>{const d=m.v.filter(x=>x.angebot).sort((a,b)=>a.angebot-b.angebot)[0];return d?'<s style="color:var(--dim)">'+eur(d.preis)+'</s> <b style="color:#C8102E">'+(m.multiP?'ab ':'')+eur(d.angebot)+'</b><small class="anl">* nicht bei Leasing & Finanzierung</small>':m.minP?'<b>'+(m.multiP?'ab ':'')+eur(m.minP)+'</b>':'auf Anfrage'}],
  ['Verfügbar',m=>m.lager?'<span class="ok">Sofort, steht in Wörth</span>':'<span class="z">Lieferung ausstehend'+(m.ab?' · '+esc(m.ab):'')+'</span>'],
  ['Größen',m=>esc(m.grs.join(' · ')||'–')],['Rahmen',m=>esc(m.rahmen||'–')],
  ['Farben',m=>m.fs.map(f=>'<span class="sw" style="background:'+lgFarbe(f)+'"></span>'+esc(f)).join('<br>')||'–'],
  ['Motor',m=>esc(uniq(m.v.map(v=>v.motor)).join(' / ')||'–')],['Akku',m=>esc(uniq(m.v.map(v=>v.akku)).join(' / ')||'–')],
  ['Display',m=>esc(uniq(m.v.map(v=>v.display)).join(' / ')||'–')],['Schaltung',m=>esc(uniq(m.v.map(v=>v.schaltung)).join(' / ')||'–')],
  ['Gewicht',m=>esc(uniq(m.v.map(v=>v.gewicht)).join(' / ')||'–')],['Art',m=>esc(m.typ||'–')]];
 const head='<tr class="ch"><th></th>'+L.map(({k,m},i)=>{if(!m)return '<td><div class="im" style="--ac:#9AA0A8"><button type="button" class="x" data-merk="'+esc(k)+'" aria-label="Entfernen">×</button><span class="nf" style="font:700 12px var(--display);color:var(--dim)">Nicht mehr im Bestand</span></div><h4>'+esc(k.split('|').slice(0,2).join(' '))+'</h4></td>';
  const b=lgBrand(m.marke),im=lgImg(m);return '<td><div class="im" style="--ac:'+(b?b.c:'#8C9097')+'"><button type="button" class="x" data-merk="'+esc(k)+'" aria-label="'+esc(m.marke+' '+m.modell)+' entfernen">×</button>'+(im?'<img'+WH(im)+' decoding="async" src="'+im+'" alt="" loading="lazy">':'<span style="font:700 12px var(--display);color:var(--dim)">Foto folgt</span>')+'</div><span class="mk">'+esc(m.marke)+'</span><h4>'+esc(m.modell)+'</h4><button type="button" class="ghost" data-cmpshow="'+ok.indexOf(L[i])+'">Ansehen</button></td>'}).join('')+'</tr>';
 const rows=R.map(([l,f])=>{const vals=L.map(({m})=>m?f(m):'–');const df=ok.length>1&&new Set(vals).size>1;return '<tr class="'+(df?'df':'')+'"><th>'+l+'</th>'+vals.map(v=>'<td>'+v+'</td>').join('')+'</tr>'}).join('');
 $('#cmpB').innerHTML='<table class="ctab">'+head+rows+'</table>';
 $('#cmpF').innerHTML='<button type="button" class="lk" data-cmpclr>Merkliste leeren</button><div class="row" style="gap:10px"><button type="button" class="cta wa" data-cmpwa><svg><use href="#i-chat"/></svg>Merkliste an uns senden</button></div>'}
$('#cmp').addEventListener('click',e=>{if(e.target.closest('[data-cmpx]')){cmpClose();return}
 const s=e.target.closest('[data-cmpshow]');if(s){const ok=cmpModels().filter(x=>x.m).map(x=>x.m);cmpClose();setTimeout(()=>lgOpenList(ok,+s.dataset.cmpshow),200);return}
 if(e.target.closest('[data-cmpclr]')){const b=e.target.closest('[data-cmpclr]');if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Wirklich leeren?';return}MERK=[];LS.set('vc_merk',null);merkUI();cmpDraw();return}
 if(e.target.closest('[data-cmpwa]')){const ok=cmpModels().filter(x=>x.m).map(x=>x.m);waOpen('Hallo Velocenter,\nich habe mir diese Räder auf eurer Homepage gemerkt:\n\n'+ok.map(m=>'• '+m.marke+' '+m.modell+(m.grs.length?' ('+m.grs.join(', ')+')':'')).join('\n')+'\n\nKönnt ihr mich dazu beraten? Gern auch mit Probefahrt.')}});
$('#mkBar').addEventListener('click',cmpOpen);

/* ---------- Probefahrt per WhatsApp + Dienstrad-Link im Detail ---------- */
$('#lgm').addEventListener('click',e=>{const sh=e.target.closest('[data-share]');if(sh){const m=LG.list[LG.i],vid=(m.v[LG.vi]||{}).id,url=location.origin+location.pathname+'#rad='+rk(m)+(vid?'~'+vid:''),t=m.marke+' '+m.modell+' beim Velocenter Hessert in Wörth am Rhein';
  shOpen(m,url,t);return}
 const p=e.target.closest('[data-pf]');if(p){const m=LG.list[LG.i],v=m.v[LG.vi]||m.v[0];
  waOpen('Hallo Velocenter,\nich möchte gern dieses Rad Probe fahren'+(v.status==='bestellt'?' (sobald es da ist)':'')+':\n\n'+m.marke+' '+m.modell+'\n'+[v.gr&&'Größe: '+v.gr,v.farbe&&'Farbe: '+v.farbe].filter(Boolean).join(' · ')+(v.id?'\nBestands-Nr.: '+v.id:'')+'\n\nWann passt es euch?');return}
 const d=e.target.closest('[data-dr]');if(d){const pr=+d.dataset.dr;lgClose();DR.p=pr;drSync();setTimeout(()=>{location.hash='dienstrad'},250)}});
function lgActHtml(m,v){const k=mKey(m),on=merkHas(k),pr=v.preis||v.angebot||0;
 return '<div class="row lgm-act"><button type="button" class="cta" data-ask="Kaufen">Dieses Rad anfragen</button><button type="button" class="cta wa" data-pf><svg><use href="#i-chat"/></svg>Probefahrt per WhatsApp</button><button type="button" class="ghost hrtb'+(on?' on':'')+'" data-merk="'+esc(k)+'" aria-pressed="'+on+'">'+HEART+'<span>'+(on?'Gemerkt':'Merken')+'</span></button><button type="button" class="ghost shb" data-share><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4"/></svg><span>Teilen</span></button></div>'+
  (pr>=500?'<button type="button" class="lgdr" data-dr="'+pr+'"><span>Als <b>Dienstrad</b> leasen: Was kostet es dich im Monat?'+(v.angebot&&v.preis?'<small>Leasing zur UVP '+eur(v.preis)+', nicht zum Aktionspreis</small>':'')+'</span><span aria-hidden="true">Rechner →</span></button>':'')}

/* ---------- Rad-Finder ---------- */
const RFI={alltag:'<path d="M5 8h14l-1.5 11h-11z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',tour:'<path d="M3 20l6-12 4 7 3-4 5 9z"/><circle cx="17" cy="6" r="2"/>',sport:'<path d="M13 4l-4 8h6l-4 8"/>',drei:'<circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="M8 17h8M12 17V9h3l2 3M9 9h3"/>',
 tief:'<path d="M5 18c3 0 4-10 7-10s4 10 7 10"/>',egal:'<circle cx="12" cy="12" r="8"/><path d="M8 12h8"/>',sp:'<path d="M4 16l8-8 8 8"/>',
 b1:'<path d="M7 7h10M7 12h10M7 17h6"/>',b2:'<path d="M18 7a7 7 0 1 0 0 10M4 10h10M4 14h10"/>',sofort:'<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="9"/>',deal:'<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',akku:'<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 11v2M7 10v4M11 10v4"/>',tipp:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>'};
const rfIc0=k=>'<span class="ri"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+RFI[k]+'</svg></span>';
/* Tiry 04.12.2026: Finder-Fenster mit denselben Piktogrammen wie der Seiten-Finder (Graphit + Rot, kein Farbkreis) */
const RFP={alltag:FIC.alltag[1],tour:FIC.tour[1],drei:FIC.sicher[1],sport:FP('<path class="g" d="M3 41 16 17l7 11 7-13 15 26z"/><path class="g t" d="M11.5 25.5l4.5-3 3.5 2.5M26.5 21.5l3.5-3 3.5 3"/><path class="r d" d="M7 41c5-3 9-3 12-6s7-5 11-7"/><path class="r" d="M30 15V4.5l8 3.3-8 3.2"/>')};
const rfQo=(id,k)=>{const q=Q.find(x=>x.id===id),o=q&&q.o.find(x=>x[0]===k);return o&&o[4]};
const rfIc=(k,id)=>{const svg=id==='e'?RFP[k]:id==='s'?rfQo('s',{tief:'tief',egal:'egal',sp:'sport'}[k]):(id==='b'||id==='w')?rfQo(id,k):null;return svg?'<span class="ri fx">'+svg+'</span>':rfIc0(k)};
const RFQ=[{id:'e',q:'Wofür möchtest du dein Rad nutzen?',h:'Wähl, was am besten passt.',o:[['alltag','Alltag & Einkaufen','Wege in der Stadt, Arzt, Bäcker, Besuche','#E2232D'],['tour','Ausflüge & Touren','Rheinradweg, Pfalz, längere Strecken','#2563EB'],['sport','Sport & Gelände','Waldwege, Berge, sportlich unterwegs','#059669'],['drei','Sicher auf drei Rädern','Kein Gleichgewicht halten, viel Stauraum','#7C3AED']]},
 {id:'s',q:'Wie möchtest du aufsteigen?',h:'Der Rahmen entscheidet, wie bequem du auf- und absteigst.',o:[['tief','Ganz tief und bequem','Tiefeinsteiger oder Kompaktrad, kein Bein schwingen','#E2232D'],['egal','Ist mir egal','Zeig mir alles, was passt','#6B7282'],['sp','Sportlich, mit Oberrohr','Klassischer Herren- oder Sportrahmen','#2563EB']],skip:a=>a.e==='drei'},
 {id:'g',q:'Wie groß bist du?',h:'Daraus berechnen wir die passende Rahmenhöhe.',size:1,skip:a=>a.e==='drei'},
 {id:'b',q:'Wie viel möchtest du ausgeben?',h:'Leasing und 0 % Finanzierung sind auch möglich (zum regulären Preis, Aktionspreise gelten dafür nicht).',o:[['3','bis 3.000 €','','#059669'],['4','3.000 – 4.000 €','','#0891B2'],['5','4.000 – 5.000 €','','#2563EB'],['9','über 5.000 €','','#7C3AED'],['0','Egal – Hauptsache passend','','#6B7282']],ic:'b2'},
 {id:'w',q:'Was ist dir noch wichtig?',h:'Mehrfachauswahl möglich – oder einfach weiter.',multi:1,o:[['sofort','Sofort verfügbar','Steht schon bei uns in Wörth','#059669'],['deal','Sonderangebot','Reduzierte Räder bevorzugen','#C8102E'],['akku','Großer Akku','Ab 625 Wh für lange Strecken','#2563EB']]}];
const RF={a:{w:[]},i:0,h:172,sl:''};
const rfSteps=()=>RFQ.filter(q=>!(q.skip&&q.skip(RF.a)));
function rfOpen(){lgLoad().then(()=>{RF.a={w:[]};RF.i=0;rfDraw();const r=$('#rf');clearTimeout(r._ht);r.hidden=false;document.body.style.overflow='hidden';requestAnimationFrame(()=>r.classList.add('on'))})}
function rfClose(){const r=$('#rf');r.classList.remove('on');document.body.style.overflow='';clearTimeout(r._ht);r._ht=setTimeout(()=>{r.hidden=true},320)}
const rfTarget=()=>{const sl=parseFloat(String(RF.sl).replace(',','.'));const L=sl>=55&&sl<=110?sl:RF.h*.47;return{t:L*.66,m:L*.574,sl:sl>=55&&sl<=110}};
function rfDraw(){const S=rfSteps(),n=S.length,B=$('#rfB');
 if(RF.i>=n){rfResult();$('#rfBar').style.width='100%';$('#rfStep').textContent='Ergebnis';return}
 const q=S[RF.i];$('#rfBar').style.width=(RF.i/n*100)+'%';$('#rfStep').textContent='Frage '+(RF.i+1)+' von '+n;
 let body='';
 if(q.size){const T=rfTarget(),lo=Math.round(T.t-2),hi=Math.round(T.t+2);
  body='<div class="rf-sz"><div class="val" id="rfHv">'+RF.h+'<small>cm</small></div><label class="sl">Schrittlänge (optional)<input id="rfSl" inputmode="decimal" value="'+esc(RF.sl)+'" placeholder="cm"></label>'+
   '<input type="range" id="rfH" min="145" max="205" step="1" value="'+RF.h+'" aria-label="Körpergröße in cm">'+
   '<div class="rec" id="rfRec">'+rfRecTxt()+'</div></div>'}
 else body='<div class="rf-o">'+q.o.map(([v,t,s,c])=>{const on=q.multi?RF.a.w.includes(v):RF.a[q.id]===v;return '<button type="button" data-rfv="'+v+'" class="'+(on?'on':'')+'" style="--c:'+c+'">'+(rfIc(v,q.id).includes('ri fx')?rfIc(v,q.id):rfIc0(RFI[v]?v:(q.ic||'b1')))+'<b>'+t+'</b>'+(s?'<small>'+s+'</small>':'')+'</button>'}).join('')+'</div>';
 B.innerHTML='<h2 class="rf-q" id="rfT">'+q.q+'</h2><p class="rf-h">'+q.h+'</p>'+body+
  '<div class="rf-nav">'+(RF.i?'<button type="button" class="lk" data-rfback>← Zurück</button>':'<span></span>')+((q.size||q.multi)?'<button type="button" class="cta" data-rfnext>'+(RF.i===n-1?'Passende Räder zeigen':'Weiter')+'</button>':'')+'</div>';
 B.scrollTop=0}
function rfRecTxt(){const T=rfTarget();const r=(x)=>Math.round(x-2)+'–'+Math.round(x+2)+' cm';return '<span>Trekking & City: <b>'+r(T.t)+'</b></span><span>Mountainbike: <b>'+r(T.m)+'</b></span><span>Kompaktrad: <b>passt fast allen</b></span><small style="flex-basis:100%;color:var(--dim)">'+(T.sl?'Aus deiner Schrittlänge berechnet.':'Richtwert aus der Körpergröße. Mit Schrittlänge wird es genauer.')+' Die genaue Größe prüfen wir bei der Probefahrt.</small>'}
const rfGr=g=>{const n=lgGrN(g);if(n>=999)return null;return n<30?n*2.54:n};
const rfWh=a=>{const n=parseInt(String(a||'').replace(/\./g,''),10);return isFinite(n)?n:0};
function rfScore(m){const A=RF.a,T=rfTarget();let best=null;
 m.v.forEach((v,vi)=>{let s=0,mx=0;const why=[],warn=[];const rf=v.rahmen||m.rahmen||'',isMtb=/MTB/i.test(rf)||/MTB/i.test(v.typ||''),isDrei=/Dreirad/i.test(rf)||/Dreirad/i.test(v.typ||''),tief=/Tiefeinsteiger|Kompakt|Dreirad/i.test(rf),komp=/Kompakt/i.test(rf);
  if(A.e==='drei'){if(!isDrei)return;s+=60;mx+=60;why.push('Drei Räder')}else if(isDrei)return;
  if(A.e==='alltag'){mx+=30;if(isMtb)return;if(tief||/Trapez/i.test(rf)){s+=30;why.push('Ideal für den Alltag')}else s+=12}
  if(A.e==='tour'){mx+=30;if(/Trapez|Diamant|Herren|Tiefeinsteiger/i.test(rf)){s+=26;why.push('Gut für Touren')}else if(komp)s+=14;else if(isMtb)s+=6;if(rfWh(v.akku)>=625){s+=4}}
  if(A.e==='sport'){mx+=40;if(isMtb){s+=40;why.push('Für Gelände gebaut')}else if(/Diamant|Herren/i.test(rf))s+=18;else return}
  if(A.s==='tief'){mx+=25;if(tief){s+=25;why.push('Tiefer Einstieg')}else if(/Trapez/i.test(rf))s+=10;else s-=30}
  if(A.s==='sp'){mx+=20;if(isMtb||/Diamant|Herren/i.test(rf)){s+=20;why.push('Sportlicher Rahmen')}else if(/Trapez/i.test(rf))s+=8}
  if(A.e!=='drei'){mx+=25;if(komp){s+=18;why.push('Kompaktrad: weit verstellbar')}else{const g=rfGr(v.gr);if(g!=null){const d=Math.abs(g-(isMtb?T.m:T.t));if(d<=2.5){s+=25;why.push('Größe passt')}else if(d<=4.5){s+=10;warn.push('Größe knapp')}else s-=25}}}
  const pr=vP(v);if(A.b&&A.b!=='0'){mx+=20;const lim={3:[0,3000],4:[3000,4000],5:[4000,5000],9:[5000,1e9]}[A.b];if(pr){if(pr>=lim[0]&&pr<=lim[1]){s+=20;why.push('Im Budget')}else if(pr>lim[1]&&pr<=lim[1]*1.1){s+=6;warn.push('Leicht über Budget')}else if(pr<lim[0]){s+=12;why.push('Unter Budget')}else s-=30}}
  (A.w||[]).forEach(w=>{mx+=15;if(w==='sofort'){if(v.status!=='bestellt'&&!v.res){s+=15;why.push('Sofort da')}else s-=8}if(w==='deal'&&v.angebot){s+=15;why.push('Sonderangebot')}if(w==='akku'&&rfWh(v.akku)>=625){s+=15;why.push(v.akku)}});
  if(v.status!=='bestellt'&&!v.res)s+=3;
  const r={vi,s,mx:Math.max(mx,1),why,warn};if(!best||r.s>best.s)best=r});
 return best}
function rfResult(){const R=(LG.M||[]).map(m=>{const b=rfScore(m);return b?{m,b,p:Math.max(0,Math.min(99,Math.round(b.s/b.mx*100)))}:null}).filter(x=>x&&x.p>=45).sort((a,b)=>b.p-a.p||(b.m.lager-a.m.lager)).slice(0,9);
 RF.res=R;const B=$('#rfB');
 B.innerHTML='<h2 class="rf-q" id="rfT">'+(R.length?'Diese Räder passen zu dir.':'Gerade nichts Passendes im Lager.')+'</h2><p class="rf-h">'+(R.length?'Sortiert nach Übereinstimmung. Antippen für Fotos, Farben und Größen.':'Kein Problem: Wir bestellen dir das passende Rad. Schreib uns kurz, was du suchst.')+'</p>'+
  (R.length?'<div class="rf-res">'+R.map((x,i)=>{const m=x.m,v=m.v[x.b.vi]||m.v[0],b=lgBrand(m.marke),im=lgImg(m,x.b.vi),k=mKey(m),on=merkHas(k),dl=!!(v.angebot&&v.preis>v.angebot);
   return '<div class="rfc" role="button" tabindex="0" data-rfshow="'+i+'" style="--ac:'+(b?b.c:'#8C9097')+'"><div class="im">'+(im?'<img'+WH(im)+' decoding="async" src="'+im+'" alt="" loading="lazy">':'<span class="nf">Foto folgt</span>')+(dl?'<span class="rfdl">% Sonderangebot</span>':'')+'</div><span class="pc">'+x.p+' % passend</span><button type="button" class="hrt'+(on?' on':'')+'" data-merk="'+esc(k)+'" aria-pressed="'+on+'" aria-label="Merken">'+HEART+'</button>'+
    '<div class="bd2"><span class="mk">'+esc(m.marke)+'</span><h4>'+esc(m.modell)+'</h4><div class="why">'+x.b.why.slice(0,4).map(w=>'<span>'+esc(w)+'</span>').join('')+x.b.warn.map(w=>'<span class="w">'+esc(w)+'</span>').join('')+'</div>'+
    '<div class="pr'+(dl?' dl':'')+'"><span>'+(dl?'<span class="uvw"><small class="uvp">UVP</small> <s>'+eur(v.preis)+'</s></span><b class="an">'+eur(v.angebot)+'<sup class="ast">*</sup></b><small class="sv">Du sparst '+eur(v.preis-v.angebot)+'</small><small class="anl">* Angebotspreis, nicht bei Leasing & Finanzierung</small>':(vP(v)?eur(vP(v)):'Preis auf Anfrage'))+'</span><i>'+(v.status!=='bestellt'?'Sofort da':'Lieferung ausstehend')+'</i></div></div></div>'}).join('')+'</div>':'<div class="rf-none"><a class="cta wa" href="https://wa.me/'+WA+'?text='+encodeURIComponent('Hallo Velocenter, ich suche ein Rad. Könnt ihr mich beraten?')+'" target="_blank" rel="noopener"><svg><use href="#i-chat"/></svg>Beratung per WhatsApp</a></div>')+
  '<div class="rf-nav"><button type="button" class="lk" data-rfre>Nochmal von vorn</button><div class="row" style="gap:10px"><a class="ghost" href="#termin" data-pre="Probefahrt" data-rfx>Beratungstermin</a><a class="cta" href="#lager" data-rfx>Ganzes Lager ansehen</a></div></div>';B.scrollTop=0}
$('#rf').addEventListener('click',e=>{const t=e.target;if(t.closest('[data-rfx]')){rfClose();return}
 const S=rfSteps(),q=S[RF.i];
 const o=t.closest('[data-rfv]');if(o&&q){const v=o.dataset.rfv;if(q.multi){const i=RF.a.w.indexOf(v);if(i>=0)RF.a.w.splice(i,1);else RF.a.w.push(v);rfDraw()}else{RF.a[q.id]=v;rfDraw();setTimeout(()=>{RF.i=Math.min(RF.i+1,rfSteps().length);rfDraw()},220)}return}
 if(t.closest('[data-rfnext]')){RF.i++;rfDraw();return}if(t.closest('[data-rfback]')){RF.i=Math.max(0,RF.i-1);rfDraw();return}
 if(t.closest('[data-rfre]')){RF.a={w:[]};RF.i=0;rfDraw();return}
 const c=t.closest('[data-rfshow]');if(c){rfClose();const L=RF.res.map(x=>x.m),i=+c.dataset.rfshow;setTimeout(()=>{lgOpenList(L,i);LG.vi=RF.res[i].b.vi;lgStage();lgInfo()},200)}});
$('#rf').addEventListener('keydown',e=>{const c=e.target.closest&&e.target.closest('[data-rfshow]');if(c&&(e.key==='Enter'||e.key===' ')&&!e.target.closest('[data-merk]')){e.preventDefault();c.click()}});
$('#rf').addEventListener('input',e=>{if(e.target.id==='rfH'){RF.h=+e.target.value;$('#rfHv').innerHTML=RF.h+'<small>cm</small>';$('#rfRec').innerHTML=rfRecTxt()}if(e.target.id==='rfSl'){RF.sl=e.target.value.trim();$('#rfRec').innerHTML=rfRecTxt()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-rfopen]');if(b){e.preventDefault();rfOpen()}});

/* ---------- Dienstrad-Rechner (Gehaltsumwandlung, 0,25-%-Regel; Tarif 2026, vereinfacht) ---------- */
const DR={p:4000,b:3800,k:'1',ki:0,kd:1,z:0,f:3,r:'',vz:0,sp:0},DRSP=[0,7.9,12.9,19.9],DRSPT=['','1 Inspektion pro Jahr','Inspektion + Budget für Verschleiß','Inspektion + Verschleiß unbegrenzt'];
function est26(x){x=Math.floor(Math.max(0,x));if(x<=12348)return 0;if(x<=17799){const y=(x-12348)/1e4;return Math.floor((914.51*y+1400)*y)}if(x<=69878){const z=(x-17799)/1e4;return Math.floor((173.10*z+2397)*z+1034.87)}if(x<=277825)return Math.floor(.42*x-11135.63);return Math.floor(.45*x-19470.38)}
function est5(x){x=Math.floor(Math.max(0,x));const f=y=>Math.max(2*(est26(1.25*y)-est26(.75*y)),Math.floor(.14*y)),W1=14071,W3=222260;if(x<=W1)return f(x);if(x<=W3)return Math.floor(f(W1)+.42*(x-W1));return Math.floor(f(W1)+.42*(W3-W1)+.45*(x-W3))}
function steuer(gJahr,kl,ki){const vor=.093*Math.min(gJahr,101400)+(.0875+.018)*Math.min(gJahr,69750);const zve=Math.max(0,gJahr-1230-36-vor-(kl==='2'?4260:0));const sp=kl==='3';
 const est=sp?2*est26(zve/2):kl==='5'?est5(zve):est26(zve);const fg=sp?40700:20350;const soli=est<=fg?0:Math.min(.055*est,.119*(est-fg));return est+soli+(ki?est*.09:0)}
function sozial(b,kd){return .093*Math.min(b,8450)+.013*Math.min(b,8450)+.0875*Math.min(b,5812.5)+(kd?.018:.024)*Math.min(b,5812.5)}
function drCalc(){const P=DR.p,B=DR.b,R0=DR.r!==''&&+DR.r>0?+DR.r:Math.round(P*DR.f)/100,V=DR.vz?Math.max(2.38,Math.round(P*.3)/100):0,SPm=Math.round(DRSP[DR.sp]*119)/100,R=R0+V+SPm,U=Math.max(0,R-DR.z),GV=.0025*Math.floor(P/100)*100,B1=B-U+GV;
 const st=Math.round((steuer(12*B,DR.k,DR.ki)-steuer(12*B1,DR.k,DR.ki))/12*100)/100,sv=Math.round((sozial(B,DR.kd)-sozial(B1,DR.kd))*100)/100,net=Math.max(0,Math.round((U-st-sv)*100)/100);return{R,R0,V,SPm,U,GV,st,sv,net,tot:net*36,P}}
const e2=n=>(Math.round(n*100)/100).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €',e0=n=>Math.round(n).toLocaleString('de-DE')+' €';
function drSync(){const f=$('#drF');if(!f)return;f.p.value=DR.p;f.pr.value=DR.p;f.b.value=DR.b;f.br.value=DR.b;drDraw()}
function drDraw(){const o=$('#drO');if(!o)return;const c=drCalc(),f=$('#drF');f.querySelector('[name=po]').textContent=e0(DR.p);f.querySelector('[name=bo]').textContent=e0(DR.b);
 f.querySelector('#drRh').textContent=DR.r!==''&&+DR.r>0?'Wir rechnen mit deiner Rate. Versicherung und Paket oben nur wählen, wenn sie nicht schon darin stecken.':'Ohne Angebot rechnen wir mit ca. '+e0(c.R0)+' im Monat (Richtwert: '+String(DR.f).replace('.',',')+' % vom Kaufpreis).';
 f.querySelector('#drVh').textContent=DR.vz?'Grob gerechnet mit ca. '+e2(c.V)+' im Monat (Richtwert: 0,3 % vom Kaufpreis).':'Bei den meisten Anbietern wie JobRad, Bikeleasing oder BusinessBike ist sie dabei.';
 f.querySelector('#drSh').textContent=DR.sp?DRSPT[DR.sp]+': grob ca. '+e2(c.SPm)+' im Monat (Richtwert, je Anbieter unterschiedlich).':'Inspektion und Verschleiß zahlst du dann selbst bei uns in der Werkstatt.';
 const mx=Math.max(c.P,c.tot)||1,sp=c.R?Math.round((1-c.net/c.R)*100):0;
 o.innerHTML='<span class="k">Dein Rad kostet dich als Dienstrad</span><div class="big2"><b>'+e0(c.net)+'</b><span>pro Monat<br>netto, ca.</span></div><p class="sub">statt '+e2(c.R)+' Leasingrate – du sparst rund '+sp+' % über Steuern und Sozialabgaben.</p>'+
  '<ul class="drcl"><li><span>Leasingrate Rad'+(DR.r!==''&&+DR.r>0?'':' (geschätzt)')+'</span><b>'+e2(c.R0)+'</b></li>'+(c.V?'<li><span>+ Versicherung (grob)</span><b>'+e2(c.V)+'</b></li>':'')+(c.SPm?'<li><span>+ Service-Paket „'+['','Inspektion','Verschleiß','Rundum'][DR.sp]+'“ (grob)</span><b>'+e2(c.SPm)+'</b></li>':'')+((c.V||c.SPm)?'<li class="t"><span>Monatsrate gesamt (brutto)</span><b>'+e2(c.R)+'</b></li>':'')+(DR.z?'<li class="g"><span>Zuschuss Arbeitgeber</span><b>– '+e2(Math.min(DR.z,c.R))+'</b></li>':'')+
  '<li class="g"><span>Ersparnis Lohnsteuer'+(DR.ki?' & Kirchensteuer':'')+'</span><b>– '+e2(c.st)+'</b></li><li class="g"><span>Ersparnis Sozialabgaben</span><b>– '+e2(c.sv)+'</b></li>'+
  '<li><span>darin enthalten: Versteuerung 0,25 % vom Listenpreis ('+e2(c.GV)+' geldwerter Vorteil)</span><b></b></li><li class="t"><span>Du zahlst netto</span><b>'+e2(c.net)+'</b></li></ul>'+
  '<div class="drvs"><div><span>Kaufpreis</span><i style="width:'+(c.P/mx*100)+'%"></i><b>'+e0(c.P)+'</b></div><div><span>36 Monate Dienstrad</span><i class="a" style="width:'+(c.tot/mx*100)+'%"></i><b>'+e0(c.tot)+'</b></div></div>'+
  '<a class="cta" href="#termin" data-pre="Dienstrad-Beratung">Dienstrad-Beratung anfragen</a>'+
  '<p class="fine">Unverbindliche Beispielrechnung, keine Steuerberatung. Annahmen: Gehaltsumwandlung, 36 Monate, Pedelec bis 25 km/h, Lohnsteuertarif 2026 vereinfacht (Steuerklasse 2 mit Entlastungsbetrag für Alleinerziehende, Steuerklasse 4 ohne Faktor, Steuerklasse 5 nur grobe Schätzung), Sozialabgaben 2026 mit durchschnittlichem Zusatzbeitrag. Nach 36 Monaten gibst du das Rad zurück oder übernimmst es je nach Anbieter zum Restwert – der ist hier nicht enthalten. Versicherung und Service-Pakete sind grobe Richtwerte (Versicherung 0,3 % vom Kaufpreis, Pakete nach den E-Bike-Paketen von JobRad inkl. MwSt.). Die genaue Rate steht im Angebot deines Leasing-Anbieters.</p>'}
(function(){const f=$('#drF');if(!f)return;
 f.addEventListener('input',e=>{const t=e.target,n=t.name;const cl=(v,a,b)=>Math.min(b,Math.max(a,v));
  if(n==='pr'){DR.p=+t.value;f.p.value=DR.p}if(n==='p'){const v=+t.value;if(v>0){DR.p=cl(v,500,20000);f.pr.value=DR.p}}
  if(n==='br'){DR.b=+t.value;f.b.value=DR.b}if(n==='b'){const v=+t.value;if(v>0){DR.b=cl(v,1000,20000);f.br.value=DR.b}}
  if(n==='z')DR.z=Math.max(0,+t.value||0);if(n==='r')DR.r=t.value.trim().replace(',','.');drDraw()});
 f.addEventListener('click',e=>{const b=e.target.closest('[data-drk]');if(!b)return;const [k,v]=b.dataset.drk.split('|');DR[k]=k==='k'?v:+v;$$('[data-drk^="'+k+'|"]',f).forEach(x=>x.classList.toggle('on',x===b));drDraw()});
 f.addEventListener('submit',e=>e.preventDefault());drSync()})();

/* ---------- Bewertungen (aus dem Admin, sonst die festen drei) ---------- */
const BEW0={score:'4,8',items:$$('#qs .q').map(q=>({t:q.querySelector('p').textContent,n:q.querySelector('small').textContent.replace(/\s*·\s*Google$/,'')}))};
function bewRender(d){d=d&&Array.isArray(d.items)&&d.items.filter(x=>x&&x.t).length?d:BEW0;const it=d.items.filter(x=>x&&x.t&&!x.aus);if(!it.length)return;
 /* Tiry 23.11.2026: bei jedem Besuch 3 zufällige aus dem Pool echter Google-Bewertungen */
 for(let i=it.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[it[i],it[j]]=[it[j],it[i]]}
 /* Tiry 23.11.2026: alle 10 s rückt alles nach links, links fällt eine raus, rechts kommt eine neue zufällige (nur 5 Sterne) */
 BWP=it.map((x,i)=>Object.assign({k:'b'+i},x));BWQ=BWP.slice(3);
 const sc=$('.score b');if(sc&&d.score)sc.textContent=d.score;
 $('#qs').innerHTML=BWP.slice(0,3).map((x,i)=>bwCard(x,i?'':' on')).join('');it.splice(3);
 $('#qd').innerHTML=it.map((x,i)=>'<button class="'+(i?'':'on')+'" aria-label="Bewertung '+(i+1)+'"></button>').join('');qBind();bwH()}

/* ---------- Bewertungen laufen durch (Tiry 23.11.2026) ---------- */
function bwCard(x,c){return '<div class="q'+(c||'')+(String(x.t).length>220?' ql':'')+(typeof BWCUT!=='undefined'&&BWCUT.has(x.k)?' qcut':'')+'" data-k="'+x.k+'"><p>'+esc(x.t)+'</p><small>'+esc(x.n||'Kunde')+' · Google</small></div>'}
let BWP=[],BWQ=[],BWSEH=true,BWBUSY=false;
function bwNext(zeig){if(!BWQ.length){const s=new Set(zeig);BWQ=BWP.filter(x=>!s.has(x.k));for(let i=BWQ.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[BWQ[i],BWQ[j]]=[BWQ[j],BWQ[i]]}}
 return BWQ.shift()||null}
function bwSt(e,o){for(const k in o)e.style.setProperty(k,o[k],'important')}
/* Alle Bewertungskarten gleich hoch (Tiry 24.11.2026): Höhe = längste Bewertung im Vorrat, gedeckelt; sehr lange Texte blenden unten weich aus. Seite darunter springt nie. */
let BWCUT=new Set(),BWHT=0;
function bwH(){const box=$('#qs');if(!box||!BWP.length)return;const ref=box.firstElementChild;if(!ref)return;const w=ref.getBoundingClientRect().width;if(!w)return;
 const quer=box.children.length>1&&Math.abs(box.children[1].getBoundingClientRect().top-ref.getBoundingClientRect().top)<4;
 const m=document.createElement('div');bwSt(m,{position:'absolute',left:'0',top:'0',width:w+'px',visibility:'hidden','pointer-events':'none'});box.appendChild(m);
 const hs=BWP.map(x=>{m.innerHTML=bwCard(x);const q=m.firstElementChild;bwSt(q,{height:'auto','min-height':'0'});return[x.k,q.getBoundingClientRect().height]});m.remove();
 const cap=quer?Math.max(300,Math.round(innerHeight*.5)):Math.max(260,Math.round(innerHeight*.42));
 const H=Math.ceil(Math.min(cap,Math.max(...hs.map(h=>h[1]))));BWCUT=new Set(hs.filter(h=>h[1]>H+1).map(h=>h[0]));BWHT=H;
 box.style.setProperty('--qh',H+'px');[...box.children].forEach(c=>c.classList.toggle('qcut',BWCUT.has(c.dataset.k)))}
{let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{if(!BWBUSY)bwH()},200)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>bwH())}
function bwTick(){const box=$('#qs');if(!box||BWBUSY||document.hidden||!BWSEH||BWP.length<2)return;const cs=[...box.children];if(cs.length<2)return;
 const out=cs[0];let nx=bwNext(cs.slice(1).map(c=>c.dataset.k));if(!nx)nx=BWP.find(x=>x.k===out.dataset.k);if(!nx)return;BWBUSY=true;
 /* die neue Karte schiebt sich rechts herein und drückt im selben Zug die linke hinaus */
 const b=box.getBoundingClientRect(),r0=out.getBoundingClientRect(),r1=cs[1].getBoundingClientRect(),rl=cs[cs.length-1].getBoundingClientRect();
 const dx=r1.left-r0.left,dy=r1.top-r0.top,quer=Math.abs(dx)>Math.abs(dy);
 box.insertAdjacentHTML('beforeend',bwCard(nx));const neu=box.lastElementChild;
 bwSt(neu,quer?{position:'absolute',left:(rl.left-b.left+dx)+'px',top:(rl.top-b.top+dy)+'px',width:rl.width+'px',height:rl.height+'px',transition:'none',transform:'none',opacity:'1'}
  :{position:'absolute',left:(rl.left-b.left)+'px',top:(rl.bottom-b.top+(r1.top-r0.bottom))+'px',width:rl.width+'px',transition:'none',transform:'none',opacity:'1'});
 if(quer)bwSt(box,{'clip-path':'inset(-60px -6px -60px -6px)'});
 void box.offsetWidth;const T='transform 1s cubic-bezier(.65,0,.35,1)';
 [...cs,neu].forEach(c=>bwSt(c,{'will-change':'transform,opacity',transition:T+',opacity .8s ease',transform:'translate('+(-dx)+'px,'+(-dy)+'px)'}));
 bwSt(out,{opacity:'0'});
 setTimeout(()=>{/* Aufräumen ohne Rücksprung: erst Übergänge aus, dann Platz frei machen und Verschiebung zurücknehmen, erst danach Stile löschen */
  const rest=[...box.children].filter(c=>c!==out);rest.forEach(c=>bwSt(c,{transition:'none'}));out.remove();
  rest.forEach(c=>{c.style.removeProperty('position');c.style.removeProperty('left');c.style.removeProperty('top');c.style.removeProperty('width');c.style.removeProperty('height');bwSt(c,{transform:'none'})});
  box.style.removeProperty('clip-path');void box.offsetWidth;
  rest.forEach((c,i)=>c.classList.toggle('on',!i));requestAnimationFrame(()=>requestAnimationFrame(()=>{rest.forEach(c=>c.removeAttribute('style'));BWBUSY=false}))},1050)}
setInterval(bwTick,10000);
if('IntersectionObserver' in window){const qb=$('#qs');if(qb)new IntersectionObserver(es=>{BWSEH=es[0].isIntersecting},{rootMargin:'200px'}).observe(qb)}
bewRender(null);
/* ---------- YouTube erst nach Freigabe ---------- */
const ytOk=()=>!!LS.get('vc_yt',0);
function ytConsent(id,t){return '<div class="ytc"><b>Video von YouTube</b><p>Beim Abspielen wird eine Verbindung zu YouTube (Google Ireland Limited) hergestellt. Dabei werden Daten wie deine IP-Adresse übertragen. Mehr dazu in der <a href="#datenschutz" data-tgx>Datenschutzerklärung</a>.</p><label><input type="checkbox" id="ytRem"> Für alle Videos merken</label><div class="row"><button type="button" class="cta" data-ytgo="'+esc(id)+'" data-t="'+esc(t)+'">Video laden</button><a class="ghost" href="https://www.youtube.com/watch?v='+esc(id)+'" target="_blank" rel="noopener">Auf YouTube öffnen</a></div></div>'}

/* ---------- E-Dreirad: Videos (YouTube erst nach Freigabe) ---------- */
(function(){const lb=$('#drLb'),st=$('#drSt');if(!lb)return;
 const play=(id,t)=>{st.innerHTML='<div class="tgvf"><iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" title="'+esc(t)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>'};
 const close=()=>{lb.hidden=true;st.innerHTML='';document.body.style.overflow=''};
 $$('.drv').forEach(V=>V.addEventListener('click',e=>{const b=e.target.closest('[data-dryt]');if(!b)return;lb.hidden=false;document.body.style.overflow='hidden';if(ytOk())play(b.dataset.dryt,b.dataset.t);else st.innerHTML=ytConsent(b.dataset.dryt,b.dataset.t)}));
 $$('.drsw button').forEach(b=>b.addEventListener('click',()=>{const t=$('#'+b.dataset.drj);if(t)scrollTo({top:t.getBoundingClientRect().top+scrollY-((document.querySelector('.hdr')||{}).offsetHeight||72)-18,behavior:'smooth'})}));
 /* Aktionen nach Ablauf ausblenden */
 $$('[data-bis]').forEach(e=>{if(new Date()>new Date(e.dataset.bis+'T23:59:59+01:00'))e.remove()});
 lb.addEventListener('click',e=>{const g=e.target.closest('[data-ytgo]');if(g){if($('#ytRem',lb)&&$('#ytRem',lb).checked)LS.set('vc_yt',1);play(g.dataset.ytgo,g.dataset.t);return}
  if(e.target.closest('[data-tgx]')){close();return}if(e.target===lb||e.target.closest('.drx'))close()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!lb.hidden)close()})})();
(function(){const b=$('#dsReset');if(b)b.addEventListener('click',()=>{['vc_yt','vc_merk','vc_fz'].forEach(k=>LS.set(k,null));try{localStorage.removeItem('vc_srl')}catch(e){}MERK=[];merkUI();document.body.classList.remove('fz1','fz2');b.textContent='Gelöscht ✓';setTimeout(()=>location.reload(),700)});
 const y=$('#dsYt');if(y)y.addEventListener('click',()=>{LS.set('vc_yt',null);y.textContent='YouTube-Freigabe zurückgenommen ✓'})})();

/* ---------- Escape für Finder + Vergleich ---------- */
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(!$('#rf').hidden)rfClose();if(!$('#cmp').hidden)cmpClose()});

/* ---------- Admin: Bewertungen + Livegang ---------- */
ADM_ICO.bewertungen='<path d="m12 3 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z"/>';ADM_ICO.livegang='<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>';
ADM_TAB.bewertungen=['Bewertungen','Echte Google-Bewertungen für die Startseite auswählen'];ADM_TAB.livegang=['Livegang','Was vor dem Online-Gang erledigt sein muss'];
ADM.bew=null;ADM.live={};ADM.bewEd=null;
const LIVE=[['schrift','Schriften lokal eingebunden – keine Verbindung zu Google Fonts',1],['yt','YouTube-Videos laden erst nach Klick und Zustimmung',1],['form','Formulare senden nichts an einen Server – WhatsApp/E-Mail öffnet sich beim Kunden',1],['intern','Keine internen Daten auf der Seite: kein EK, keine Rahmennummer, kein Lagerort, keine Stückzahlen',1],
 ['personen','Fotos mit Personen (i:SY-Treffen): Nutzung geklärt (Tiry, 12.11.2026)',1],
 ['ds','Datenschutzerklärung von Anwalt oder Datenschutz-Generator prüfen lassen und Hosting eintragen'],['imp','Impressum: 1:1 aus geprüfter Fassung von velo-center.de übernommen'],['host','Hosting-Anbieter festlegen und Auftragsverarbeitungsvertrag (AVV) abschließen'],
 ['domain','Domain velo-center.de umziehen, SSL aktiv, Agentur-Vertrag kündigen (Fristen prüfen)'],['preise','Streichpreise als „UVP“ gekennzeichnet (§ 11 PAngV, Tiry 23.11.2026)',1],
 ['bilder','Herstellerfotos: Händler-Nutzungsrecht je Marke bestätigen lassen'],['bfsg','Barrierefreiheitsstärkungsgesetz prüfen (gilt für Online-Verkauf/-Buchung, Kleinstunternehmen teils ausgenommen)'],
 ['seo','Jeder Bereich als eigene Adresse (Unterseite) für Google + Sitemap; „noindex“ aus dem Prototyp entfernen'],['gbp','Google-Unternehmensprofil: Website-Link und Öffnungszeiten abgleichen']];
function admBew(b){const d=ADM.bew||BEW0;if(!ADM.bewEd)ADM.bewEd={score:d.score||'4,8',items:JSON.parse(JSON.stringify(d.items||[]))};const E=ADM.bewEd;
 b.innerHTML='<form class="admf acard" id="admBewF"><label>Durchschnitt bei Google (wie im Google-Profil angezeigt)<input name="score" value="'+esc(E.score)+'" placeholder="z. B. 4,8"></label>'+
  '<div class="bwl">'+E.items.map((x,i)=>'<div class="acard" style="padding:14px;margin:0 0 10px;display:grid;gap:8px"><label>Bewertung '+(i+1)+(x.g?' · automatisch von Google (KI-Zentrale)':'')+'<textarea rows="3" data-bw="t|'+i+'">'+esc(x.t||'')+'</textarea></label><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end"><label style="flex:1;min-width:180px">Name (wie bei Google, gekürzt)<input data-bw="n|'+i+'" value="'+esc(x.n||'')+'"></label><label class="ck"><input type="checkbox" data-bw="aus|'+i+'"'+(x.aus?' checked':'')+'> ausblenden</label><button type="button" class="ghost" data-bwup="'+i+'"'+(i?'':' disabled')+'>↑</button><button type="button" class="ghost" data-bwdel="'+i+'">Löschen</button></div></div>').join('')+'</div>'+
  '<div class="admrow"><button type="button" class="ghost" data-bwadd>+ Bewertung hinzufügen</button><button class="cta" type="submit">Speichern</button></div>'+
  '<p class="admnote">Nur echte Google-Bewertungen übernehmen: Text unverändert, Name so gekürzt wie bei Google. Leer gelassen = die drei bisherigen Bewertungen bleiben. Die KI-Zentrale trägt neue 5-Sterne-Bewertungen automatisch ein; „ausblenden“ bleibt dabei erhalten, Löschen holt sie beim nächsten Abgleich zurück. <a href="https://g.page/r/CYlWWOy1HBsvEBM/review" target="_blank" rel="noopener">Google-Profil öffnen</a></p></form>'}
function admLive(b){const L=ADM.live.done||{};const n=LIVE.filter(([k,,a])=>a||L[k]).length;
 b.innerHTML='<div class="acard"><h4>'+n+' von '+LIVE.length+' erledigt</h4><p class="admnote" style="margin-bottom:14px">Vor dem Livegang: Die Seite ist ein Prototyp und nicht öffentlich. Haken werden gespeichert. Grüne Punkte hat der Prototyp schon erledigt.</p>'+
  LIVE.map(([k,t,a])=>'<label class="ck" style="display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-top:1px solid rgba(255,255,255,.08)"><input type="checkbox" data-live="'+k+'"'+(a||L[k]?' checked':'')+(a?' disabled':'')+'><span>'+esc(t)+(a?' <b style="color:#34D399">· erledigt im Prototyp</b>':'')+'</span></label>').join('')+'</div>'}
$('#adm').addEventListener('input',e=>{const t=e.target.closest('[data-bw]');if(!t||!ADM.bewEd)return;const [k,i]=t.dataset.bw.split('|');ADM.bewEd.items[+i][k]=k==='aus'?t.checked:t.value});
$('#adm').addEventListener('change',async e=>{const t=e.target;if(t.matches('[data-bw^="aus|"]')){ADM.bewEd.items[+t.dataset.bw.split('|')[1]].aus=t.checked;return}
 const l=t.closest('[data-live]');if(l){const done=Object.assign({},ADM.live.done||{});if(l.checked)done[l.dataset.live]=true;else delete done[l.dataset.live];try{await ADM.db.doc('site/livegang').set({done,ts:Date.now()});admToast('Gespeichert.');admLog('Livegang-Liste: '+(l.checked?'erledigt':'offen')+' · '+((LIVE.find(x=>x[0]===l.dataset.live)||[])[1]||'').slice(0,60))}catch(_){admToast('Speichern fehlgeschlagen.')}}});
$('#adm').addEventListener('click',e=>{const t=e.target;if(!ADM.bewEd)return;
 if(t.closest('[data-bwadd]')){ADM.bewEd.items.push({t:'',n:''});admRender();return}
 const d=t.closest('[data-bwdel]');if(d){ADM.bewEd.items.splice(+d.dataset.bwdel,1);admRender();return}
 const u=t.closest('[data-bwup]');if(u){const i=+u.dataset.bwup,a=ADM.bewEd.items;if(i>0){[a[i-1],a[i]]=[a[i],a[i-1]];admRender()}}});
$('#adm').addEventListener('submit',async e=>{if(e.target.id!=='admBewF')return;e.preventDefault();const E=ADM.bewEd;E.score=e.target.score.value.trim();
 const items=E.items.map(x=>Object.assign({t:String(x.t||'').trim(),n:String(x.n||'').trim(),aus:!!x.aus},x.g?{g:String(x.g)}:{})).filter(x=>x.t); /* g = Google-Kennung, damit die KI-Zentrale „ausblenden“ beibehält */
 try{await ADM.db.doc('site/bewertungen').set({score:E.score,items,ts:Date.now()});admToast('Bewertungen sind online.');admLog('Bewertungen gespeichert ('+items.length+')')}catch(_){admToast('Speichern fehlgeschlagen.')}});
/* ===================== Bearbeiten-Modus (13.11.2026): Texte + Bilder direkt auf der Homepage ändern ===================== */
const TX={ov:{},img:{},on:false,d:{},di:{},cur:null};const TXO=new Map(),TXI=new Map();
const TXTAG='h1,h2,h3,h4,h5,p,li,dt,dd,figcaption,blockquote';
const TXSEL='.view h1,.view h2,.view h3,.view h4,.view h5,.view p,.view li,.view dt,.view dd,.view figcaption,.view blockquote,footer h4,footer p';
const TXNO='#adm,#lgm,#rf,#cmp,#tgLb,#shs,form,a,button,label,select,[id^=lg],#hours,#hours2,#ocard,#ftHours,#tgG,#tgY,#qs,[data-noedit],#hnote,.ostat,.legalbar,[contenteditable=false]';
const txHash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return 't'+h.toString(36)};
const txNorm=s=>s.replace(/\s+/g,' ').trim();
function txEls(){return [...document.querySelectorAll(TXSEL)].filter(e=>!e.id&&!e.closest(TXNO)&&!e.querySelector(TXTAG)&&!e.querySelector('[id],a,button,input,svg,img')&&txNorm(e.textContent).length>1)}
function txKey(e){if(!e.dataset.tk){TXO.set(e,e.innerHTML);e.dataset.tk=txHash(e.tagName+'|'+txNorm(e.innerHTML))}return e.dataset.tk}
function txImgs(){return [...document.querySelectorAll('.view img,.foot img')].filter(i=>!i.closest('#adm,#lgm,[id^=lg],#rf,#cmp,#tgG,#tgLb,#shs,[data-noedit]')&&i.getAttribute('src')&&!i.getAttribute('src').startsWith('data:'))}
function txIKey(i){if(!i.dataset.ik){TXI.set(i,i.getAttribute('src'));i.dataset.ik=txHash('img|'+i.getAttribute('src'))}return i.dataset.ik}
function txClean(h){const d=document.createElement('div');d.innerHTML=String(h||'');const ok=['b','strong','i','em','br','span','u','small','sup','sub'];
 for(let k=0;k<4;k++)d.querySelectorAll('*').forEach(c=>{const t=c.tagName.toLowerCase();if(!ok.includes(t)){c.replaceWith(...c.childNodes);return}[...c.attributes].forEach(a=>{if(!(t==='span'&&a.name==='class'))c.removeAttribute(a.name)})});
 return d.innerHTML.slice(0,5000)}
function txApply(){txEls().forEach(e=>{const k=txKey(e);if(TX.on&&e===document.activeElement)return;const v=k in TX.d?TX.d[k]:TX.ov[k];const want=v!=null?txClean(v):TXO.get(e);if(want!=null&&e.innerHTML!==want)e.innerHTML=want});
 txImgs().forEach(i=>{const k=txIKey(i),v=k in TX.di?TX.di[k]:TX.img[k];const want=v?fotoSrc(v)||TXI.get(i):TXI.get(i);if(want&&i.getAttribute('src')!==want){i.setAttribute('src',want);i.removeAttribute('srcset')}})}
function txLoad(d){TX.ov=(d&&d.ov)||{};TX.img=(d&&d.img)||{};txApply()}
/* Schlüssel der Originaltexte sofort beim Laden merken (bevor etwas überschrieben wird) */
txEls().forEach(txKey);txImgs().forEach(txIKey);
new MutationObserver(()=>{if(!TX.on&&(Object.keys(TX.ov).length||Object.keys(TX.img).length)){clearTimeout(TX.mt);TX.mt=setTimeout(txApply,120)}}).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});
function txCount(){return Object.keys(TX.d).length+Object.keys(TX.di).length}
function txBar(){let b=$('#txBar');if(!b){b=document.createElement('div');b.id='txBar';b.className='txbar';b.setAttribute('data-noedit','');document.body.append(b)}
 const n=txCount(),f=TX.cur&&TX.cur.dataset.tk,hasOv=f&&(TX.ov[f]!=null||TX.d[f]!=null);
 b.innerHTML='<span class="txl"><i></i><b>Bearbeiten-Modus</b><small>'+(n?n+' ungespeicherte Änderung'+(n>1?'en':''):'Text antippen und tippen · Bild antippen = austauschen')+'</small></span>'+
  (hasOv?'<button type="button" data-txorig>↺ Original</button>':'')+(n?'<button type="button" data-txundo>Verwerfen</button><button type="button" class="pri" data-txsave>Speichern</button>':'')+'<button type="button" data-txend>Fertig</button>';b.hidden=false}
function txStart(){if(!ADM.ok||!ADM.db)return;TX.on=true;TX.d={};TX.di={};admClose();document.body.classList.add('txon');
 txEls().forEach(e=>{txKey(e);e.setAttribute('contenteditable','true');e.setAttribute('spellcheck','true')});txImgs().forEach(txIKey);txBar();admToast('Bearbeiten-Modus an: Text antippen und ändern.')}
function txEnd(force){if(txCount()&&!force){if(!confirm('Es gibt ungespeicherte Änderungen. Wirklich verwerfen?'))return}TX.on=false;TX.d={};TX.di={};TX.cur=null;document.body.classList.remove('txon');
 document.querySelectorAll('[contenteditable=true]').forEach(e=>e.removeAttribute('contenteditable'));txApply();const b=$('#txBar');if(b)b.hidden=true}
async function txSave(){const ov=Object.assign({},TX.ov),img=Object.assign({},TX.img),L=[];
 txEls().forEach(e=>{const k=txKey(e);if(!(k in TX.d))return;const v=txClean(TX.d[k]),o=TXO.get(e);if(txNorm(v)===txNorm(o||''))delete ov[k];else ov[k]=v;
  const a=txNorm(e.textContent);L.push('„'+(a.length>60?a.slice(0,58)+' …':a)+'“')});
 Object.keys(TX.di).forEach(k=>{if(TX.di[k])img[k]=TX.di[k];else delete img[k];L.push('Bild ausgetauscht')});
 try{await ADM.db.doc('site/texte').set({ov,img,ts:Date.now()});TX.ov=ov;TX.img=img;const n=txCount();TX.d={};TX.di={};admLog('Homepage bearbeitet ('+n+'): '+L.slice(0,3).join(', ')+(L.length>3?' …':''));admToast('Gespeichert – ist jetzt live.');txBar()}
 catch(_){admToast('Speichern fehlgeschlagen – bitte nochmal.')}}
document.addEventListener('input',e=>{if(!TX.on)return;const el=e.target.closest&&e.target.closest('[data-tk][contenteditable=true]');if(!el)return;TX.d[el.dataset.tk]=el.innerHTML;txBar()});
document.addEventListener('focusin',e=>{if(!TX.on)return;const el=e.target.closest&&e.target.closest('[data-tk][contenteditable=true]');if(el){TX.cur=el;txBar()}});
document.addEventListener('paste',e=>{if(!TX.on||!e.target.closest||!e.target.closest('[contenteditable=true]'))return;e.preventDefault();document.execCommand('insertText',false,(e.clipboardData||window.clipboardData).getData('text/plain'))});
document.addEventListener('keydown',e=>{if(!TX.on)return;const el=e.target.closest&&e.target.closest('[contenteditable=true]');if(el&&e.key==='Enter'&&!e.shiftKey&&/^H|^LI|^DT/.test(el.tagName)){e.preventDefault();el.blur()}if(e.key==='Escape'&&el){e.preventDefault();e.stopImmediatePropagation();el.blur()}},true);
document.addEventListener('click',async e=>{if(!TX.on)return;const t=e.target;
 if(t.closest('#txBar')){if(t.closest('[data-txsave]'))txSave();else if(t.closest('[data-txundo]')){TX.d={};TX.di={};TX.cur=null;txApply();txBar()}else if(t.closest('[data-txend]'))txEnd();
  else if(t.closest('[data-txorig]')&&TX.cur){const k=TX.cur.dataset.tk;TX.d[k]=TXO.get(TX.cur)||'';TX.cur.innerHTML=TX.d[k];txBar()}return}
 if(t.closest('[contenteditable=true]')){e.preventDefault();e.stopPropagation();return}
 const im=t.closest('img[data-ik]');if(im&&!im.closest('#adm,#lgm,[id^=lg],#shs')){e.preventDefault();e.stopPropagation();const f=document.createElement('input');f.type='file';f.accept='image/*';
  f.onchange=async()=>{if(!f.files[0])return;admToast('Bild wird hochgeladen …');try{const u=await admUpload(f.files[0]);TX.di[im.dataset.ik]=u;im.setAttribute('src',fotoSrc(u)||u);im.removeAttribute('srcset');txBar();admToast('Bild getauscht – noch „Speichern“ drücken.')}catch(_){admToast('Bild konnte nicht hochgeladen werden.')}};f.click()}},true);
addEventListener('beforeunload',e=>{if(TX.on&&txCount()){e.preventDefault();e.returnValue=''}});

/* ===================== Admin 2.0 (13.11.2026): Öffnungszeiten, Hinweise & Aktionen, Analyse, Protokoll, Hilfe ===================== */
const AI={edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',tx:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',zeiten:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',meldung:'<path d="M3 11v2a2 2 0 0 0 2 2h2l5 4V5L7 9H5a2 2 0 0 0-2 2zM16 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
 analyse:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',protokoll:'<path d="M12 8v4l3 2"/><path d="M3.05 11a9 9 0 1 1 .5 4M3 4v5h5"/>',hilfe:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>',
 out:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/>',share:'<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4"/>',
 snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2"/>',gift:'<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8S10 3 7.5 4.5 9 8 12 8zM12 8s2-5 4.5-3.5S15 8 12 8z"/>',
 flower:'<circle cx="12" cy="12" r="3"/><path d="M12 9a3 3 0 1 1 3-3M15 12a3 3 0 1 1 3 3M12 15a3 3 0 1 1-3 3M9 12a3 3 0 1 1-3-3"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'};
Object.assign(ADM_ICO,AI);
ADM_TAB.seite=['Lager-Texte','Hinweis und Stand über dem Bestand'];
Object.assign(ADM_TAB,{analyse:['Analyse','Besucher, Klicks und Anfragen der Homepage'],zeiten:['Öffnungszeiten','Zeiten, Betriebsferien und Sonderzeiten'],meldung:['Hinweise & Aktionen','Hinweis auf der Startseite und Saison-Aktionen'],
 protokoll:['Protokoll','Wer hat wann was geändert'],hilfe:['Hilfe','So änderst du selbst etwas – Schritt für Schritt']});
const ADM_GRP=[['Überblick',['dash','analyse']],['Räder',['raeder','fotos','angebote','neu','import']],['Homepage',['zeiten','meldung','seite','bewertungen']],['Hilfe & Verlauf',['hilfe','protokoll']]];
/* Livegang-Reiter entfernt (Tiry 29.11.2026: alles erledigt). „site/livegang“ bleibt – die Anmeldung prüft damit die Admin-Rechte. */delete ADM_TAB.livegang;
const admI=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ADM_ICO[k]||AI[k]||'')+'</svg>';
ADM.prot={items:[]};
/* Wer ist angemeldet? (Firebase: Name vor dem @) */
function admWho(){let e='';try{e=(FB.auth&&FB.auth.currentUser&&FB.auth.currentUser.email)||''}catch(_){}if(e){const n=e.split('@')[0];return n.charAt(0).toUpperCase()+n.slice(1)}
 const u=ADM.user;return (u&&(u.name||u.displayName))||'Team'}
const AVC=[['#FF5A6E','#B87333'],['#22D3EE','#2563EB'],['#A78BFA','#DB2777'],['#34D399','#0D9488'],['#F5B83D','#EA580C']];
const avCol=n=>{let h=0;for(const ch of String(n))h=(h*31+ch.charCodeAt(0))>>>0;const c=AVC[h%AVC.length];return '--a1:'+c[0]+';--a2:'+c[1]};
function admMe(){const el=$('#admMe');if(!el)return;if(!ADM.ok){el.hidden=true;return}const n=admWho(),h=+berlin().m;
 el.hidden=false;el.innerHTML='<span class="av" style="'+avCol(n)+'">'+esc(n.charAt(0))+'</span><span><b>'+(h<660?'Moin':h<1080?'Hallo':'Guten Abend')+', '+esc(n)+'</b><small>angemeldet</small></span>'+(FBC?'<button type="button" data-alogout title="Abmelden" aria-label="Abmelden">'+admI('out')+'</button>':'');
 const lo=$('#admOut');if(lo)lo.hidden=true;
 const lv=$('#admLive');if(lv){const o=oeffStatus();lv.hidden=false;lv.className='alive'+(o.open?'':' zu');lv.innerHTML='<i></i>Laden '+(o.open?'geöffnet':'geschlossen')}}
/* Protokoll: jede Änderung mit Name + Uhrzeit (die letzten 300) */
function admLog(w){if(!ADM.db)return;const it={t:Date.now(),u:admWho(),w:String(w).slice(0,160)};const items=[it,...((ADM.prot&&ADM.prot.items)||[])].slice(0,300);ADM.prot={items};
 Promise.resolve().then(()=>ADM.db.doc('site/protokoll').set({items,ts:Date.now()})).catch(()=>{})}
/* Einstellungen speichern: vorhandene Felder bleiben erhalten */
async function admSetSave(patch,log){const v=Object.assign({},ADM.set,patch,{ts:Date.now()});await ADM.db.doc('site/einstellungen').set(v);ADM.set=SITE=v;ADM.dirty=0;siteApply();if(log)admLog(log);admToast('Gespeichert – gilt sofort auf der Homepage.')}
const admNm=id=>{const x=admAll().find(y=>y.id===id);return x?(x.r.marke+' '+x.r.modell+(x.r.gr?' · '+x.r.gr:'')):id};
{const p0=admPatch;admPatch=async function(x,fid,patch){await p0(x,fid,patch);const f=(x.r.farben||[]).find(y=>y.id===fid)||{};
 admLog(Object.keys(patch).map(k=>({bild:'Foto',preis:'Preis',angebot:'Angebot'}[k]||k)).join(', ')+' geändert · '+x.r.marke+' '+x.r.modell+(f.farbe?' ('+f.farbe+')':''))}}

/* ---------- Startseite: alles anwenden ---------- */
function siteApply(){zApply();try{live()}catch(_){}try{seasonApply()}catch(_){}noteApply();if(ADM.ok)admMe()}
function ftHours(){const el=$('#ftHours');if(!el)return;const ord=[1,2,3,4,5,6,0],sh=['So','Mo','Di','Mi','Do','Fr','Sa'],G=[];
 ord.forEach(d=>{const k=H[d].map(([a,b])=>hm(a)+'–'+hm(b)).join(' · ');const g=G.find(x=>x.k===k);if(g)g.d.push(d);else G.push({k,d:[d]})});
 const lst=a=>a.length>1?a.slice(0,-1).map(d=>sh[d]).join(', ')+' & '+sh[a[a.length-1]]:sh[a[0]];
 el.innerHTML='<h4>Öffnungszeiten</h4>'+G.filter(g=>g.k).map(g=>'<span>'+(g.d.length>2?g.d.map(d=>sh[d]).join(', ')+'<br>':lst(g.d)+' ')+g.k+'</span>').join('')+G.filter(g=>!g.k).map(g=>'<span style="color:#DC2626">'+lst(g.d)+' geschlossen</span>').join('')+
  ausKommend().slice(0,2).map(a=>'<span style="color:#B87333">'+esc(dSpan(a))+': '+(a.txt?esc(a.txt)+', ':'')+ausZeit(a)+'</span>').join('')}
const NLINK={'':'',termin:'#termin',lager:'#lager',kontakt:'#kontakt',besuch:'#besuch',deal:'#deal',service:'#service'};
function noteAktiv(n){if(!n||!n.on||!String(n.txt||'').trim())return false;const h=heuteK();return (!n.von||n.von<=h)&&(!n.bis||n.bis>=h)}
function noteHtml(n){const ic=n.typ==='warn'?'<path d="M12 9v4M12 17v.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>':n.typ==='gut'?'<path d="M20 6 9 17l-5-5"/>':'<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M12 11v5"/>';
 return '<span class="nd"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+ic+'</svg></span><span>'+esc(n.txt)+'</span>'+(NLINK[n.link]?'<svg class="na" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>':'')}
function noteApply(){const el=$('#hnote');if(!el)return;let n=SITE.meldung;
 if(!noteAktiv(n)){const a=ausKommend()[0];n=a?{on:1,typ:'warn',link:'besuch',txt:(a.txt?a.txt+': ':'')+dSpan(a)+' '+(zParse(a.zeiten).length?ausZeit(a):'geschlossen')}:null}
 if(!n){el.hidden=true;return}el.className='hnote'+(n.typ&&n.typ!=='info'?' '+n.typ:'');el.innerHTML=noteHtml(n);
 if(NLINK[n.link]){el.setAttribute('href',NLINK[n.link]);el.removeAttribute('aria-disabled')}else el.removeAttribute('href');el.hidden=false}
/* Geschlossen-Tag über dem Showroom (Tiry 29.11.2026): Schrift wie die Hero-Überschrift, Buchstaben fallen ein wie Herbstlaub */
const ZUMK=[[/\bbosch\b/gi,'zub-bosch.svg','Bosch'],[/\bktm\b/gi,'marke-ktm.svg','KTM'],[/\bi:sy\b/gi,'marke-isy.svg','i:SY'],[/\bqio\b/gi,'marke-qio.svg','QiO'],[/\bstevens\b/gi,'marke-stevens.svg','Stevens'],[/\bvan raam\b/gi,'marke-vanraam.svg','Van Raam'],[/\bvelo de ville\b|\bvdv\b/gi,'marke-vdv.svg','Velo de Ville'],[/\bvictoria\b/gi,'marke-victoria.svg','Victoria'],[/\bgudereit\b/gi,'marke-gudereit.svg','Gudereit'],[/\benra\b/gi,'logo-enra.svg','ENRA'],[/\btargo ?bank\b/gi,'logo-targobank.svg','TARGOBANK']];
function zuMarken(t){let h=esc(t);ZUMK.forEach(([r,f,n])=>{h=h.replace(r,()=>'<img'+WH('img/'+f)+' loading="lazy" class="zmk" src="'+'img/'+f+'" alt="'+n+'" decoding="async">')});return h}
function zuHtml(a){const v=a.von,b=a.bis||a.von,dv=new Date(v+'T12:00:00Z'),db=new Date(b+'T12:00:00Z'),ein=v===b;
 let w='';for(let i=1;i<=14;i++){const k=dPlus(b,i),x=new Date(k+'T12:00:00Z');if(slotsAt(x.getUTCFullYear(),x.getUTCMonth()+1,x.getUTCDate(),x.getUTCDay()).length){w=DN[x.getUTCDay()]+', '+k.slice(8)+'.'+k.slice(5,7)+'.';break}}
 const d1=ein?DN[dv.getUTCDay()]+', '+v.slice(8)+'.'+v.slice(5,7)+'.':v.slice(8)+'.'+v.slice(5,7)+'. bis '+b.slice(8)+'.'+b.slice(5,7)+'.';
 const lt=[...'geschlossen'].map((c,i)=>'<span style="--i:'+i+'">'+c+'</span>').join('');
 return '<span class="z1 hgTxL">'+d1+'</span><span class="z2 it" aria-hidden="true">'+lt+'</span><span class="z3 hgTxL">'+(a.txt?'<span>'+zuMarken(a.txt)+'.</span>':'')+(w?'<span>Ab '+w+' wieder für dich da.</span>':'')+'</span>'}
{const na0=noteApply;let zk='';noteApply=function(){na0();const z=$('#hzu');if(!z)return;const a=noteAktiv(SITE.meldung)?null:ausKommend()[0];
 if(!a||zParse(a.zeiten).length){z.hidden=true;zk='';document.documentElement.style.removeProperty('--zuh');$('#hvis')&&$('#hvis').classList.remove('mitzu');return}
 const el=$('#hnote');if(el)el.hidden=true;const k=JSON.stringify(a);if(k!==zk){zk=k;z.innerHTML=zuHtml(a);z.setAttribute('aria-label','Geschlossen am '+dSpan(a)+(a.txt?': '+a.txt:''))}
 z.hidden=false;$('#hvis')&&$('#hvis').classList.add('mitzu');requestAnimationFrame(()=>document.documentElement.style.setProperty('--zuh',(z.offsetHeight+24)+'px'))}}

/* ---------- Ansicht: Öffnungszeiten ---------- */
function admZeiten(b){const z=SITE.zeiten||{},h=heuteK();
 const row=d=>{const T=typeof z[d]==='string'?zParse(z[d]):H0[d],on=T.length>0,a=T[0]||[540,720],c=T[1];
  return '<div class="azr'+(on?'':' off')+'" data-zd="'+d+'"><b>'+DN[d]+'</b><label class="asw"><input type="checkbox" data-zon'+(on?' checked':'')+'><i></i><span>'+(on?'geöffnet':'geschlossen')+'</span></label>'+
   '<span class="azt"><input type="time" step="900" data-z="a1" value="'+hm(a[0])+'" aria-label="'+DN[d]+' öffnet"><em>–</em><input type="time" step="900" data-z="a2" value="'+hm(a[1])+'" aria-label="'+DN[d]+' schließt"></span>'+
   '<span class="azt azt2'+(c?'':' no')+'"><label class="ack2"><input type="checkbox" data-z2'+(c?' checked':'')+'>Pause, dann</label><input type="time" step="900" data-z="b1" value="'+(c?hm(c[0]):'14:30')+'" aria-label="'+DN[d]+' öffnet nach der Pause"><em>–</em><input type="time" step="900" data-z="b2" value="'+(c?hm(c[1]):'18:00')+'" aria-label="'+DN[d]+' schließt nach der Pause"></span></div>'};
 const L=(SITE.ausnahmen||[]).slice().sort((x,y)=>x.von<y.von?-1:1);
 const days=Array.from({length:21},(_,i)=>{const k=dPlus(h,i),x=new Date(k+'T12:00:00Z'),T=slotsAt(x.getUTCFullYear(),x.getUTCMonth()+1,x.getUTCDate(),x.getUTCDay()),a=ausAt(x.getUTCFullYear(),x.getUTCMonth()+1,x.getUTCDate()),ft=feiertag(x.getUTCFullYear(),x.getUTCMonth()+1,x.getUTCDate());
  return '<span class="'+(a?'ax ':'')+(T.length?'':'zu ')+(i?'':'hd')+'"><b>'+(i?dKurz(k):'Heute')+'</b><small>'+(T.length?T.map(([p,q])=>hk(p)+'–'+hk(q)).join('<br>'):'geschlossen')+'</small>'+(a&&a.txt?'<em>'+esc(a.txt)+'</em>':!a&&ft?'<em>'+esc(ft)+'</em>':'')+'</span>'}).join('');
 b.innerHTML='<section class="acard"><h4>So sieht es die nächsten 3 Wochen aus</h4><div class="adays">'+days+'</div><p class="admnote">Genau so rechnet die Homepage: Wochenzeiten, Feiertage in Rheinland-Pfalz (automatisch) und deine Ausnahmen.</p></section>'+
  '<div class="azg"><section class="acard"><h4>Normale Öffnungszeiten</h4><form id="admZF" class="azw">'+[1,2,3,4,5,6,0].map(row).join('')+
  '<div class="admrow"><button class="cta" type="submit">Zeiten speichern</button><button class="ghost" type="button" data-zreset>Auf Standard zurück</button></div><p class="admnote">Gilt überall: Statusanzeige oben, Öffnungszeiten-Liste, Fußzeile und Startseite. Feiertage schließt die Seite automatisch.</p></form></section>'+
  '<section class="acard"><h4>Betriebsferien & Sonderzeiten</h4>'+(L.length?'<div class="aausl">'+L.map((a,i)=>{const T=zParse(a.zeiten),vorbei=(a.bis||a.von)<h,jetzt=a.von<=h&&!vorbei,ab=dPlus(a.von,-(a.ank==null?14:+a.ank));
   return '<div class="aaus'+(T.length?' zeit':'')+'"><span class="ad">'+esc(a.von.slice(8,10)+'.'+a.von.slice(5,7))+'</span><span class="at"><b>'+esc(a.txt||(T.length?'Sonderzeiten':'Geschlossen'))+'</b><small>'+esc(dSpan(a))+' · '+ausZeit(a)+'</small></span><span class="st'+(vorbei?' old':jetzt?' w':'')+'">'+(vorbei?'vorbei':jetzt?'läuft gerade':+a.ank===0?'nicht angekündigt':ab<=h?'wird angekündigt':'Hinweis ab '+dKurz(ab))+'</span><button type="button" data-ausdel="'+i+'">Löschen</button></div>'}).join('')+'</div>':'<p class="admnote" style="margin-bottom:12px">Noch keine Ausnahmen eingetragen.</p>')+
  '<form id="admAusF" class="admf" style="margin-top:12px"><h4>Neue Ausnahme</h4><div class="apre"><button type="button" data-aup="Betriebsferien">Betriebsferien</button><button type="button" data-aup="Heiligabend|12-24">Heiligabend</button><button type="button" data-aup="Silvester|12-31">Silvester</button><button type="button" data-aup="Inventur">Inventur</button><button type="button" data-aup="Brückentag">Brückentag</button><button type="button" data-aup="Weiterbildung">Weiterbildung</button></div>'+
  '<div class="ag2"><label>Von<input type="date" name="von" required min="'+h+'"></label><label>Bis (leer = nur ein Tag)<input type="date" name="bis" min="'+h+'"></label></div>'+
  '<label>Grund (steht so auf der Homepage)<input name="txt" maxlength="26" placeholder="z. B. Betriebsferien"></label>'+
  '<div class="atyp"><label><input type="radio" name="art" value="zu" checked><span style="--c:#C8102E">Geschlossen</span></label><label><input type="radio" name="art" value="zeit"><span style="--c:#D97706">Andere Zeiten</span></label></div>'+
  '<div class="azt" id="admAusZ" hidden><input type="time" step="900" name="a1" value="09:00"><em>–</em><input type="time" step="900" name="a2" value="12:00"><label class="ack2" style="display:inline-flex;gap:6px;align-items:center;font:600 12.5px var(--display);color:var(--mut)"><input type="checkbox" name="z2"> und</label><input type="time" step="900" name="b1" value="14:30"><em>–</em><input type="time" step="900" name="b2" value="18:00"></div>'+
  '<label>Auf der Startseite ankündigen<select name="ank"><option value="7">7 Tage vorher</option><option value="14" selected>14 Tage vorher</option><option value="21">3 Wochen vorher</option><option value="30">4 Wochen vorher</option><option value="0">nicht ankündigen</option></select></label>'+
  '<p class="err" id="admAusE"></p><div class="admrow"><button class="cta" type="submit">Ausnahme speichern</button></div></form></section></div>'}
async function admZSave(F){const z={};let bad='';
 F.querySelectorAll('[data-zd]').forEach(r=>{const d=r.dataset.zd,g=n=>{const v=r.querySelector('[data-z='+n+']').value;const [x,y]=v.split(':');return +x*60+ +y};
  if(!r.querySelector('[data-zon]').checked){z[d]='';return}const T=[[g('a1'),g('a2')]];if(r.querySelector('[data-z2]').checked)T.push([g('b1'),g('b2')]);
  if(T.some(([a,c])=>!(c>a))||(T[1]&&T[1][0]<T[0][1]))bad=DN[d];z[d]=zFmt(T)});
 if(bad){admToast('Bitte Zeiten am '+bad+' prüfen (Ende nach Anfang).');return}
 try{await admSetSave({zeiten:z},'Öffnungszeiten geändert')}catch(_){admToast('Speichern fehlgeschlagen.')}}

/* ---------- Ansicht: Hinweise & Aktionen ---------- */
function admMeldung(b){ADM.akDraft=ADM.akDraft||null;const n=Object.assign({on:false,txt:'',typ:'info',link:'',von:'',bis:''},SITE.meldung||{}),A=SITE.aktion||{},S=saison(),h=heuteK();
 const lk=[['','ohne Link'],['termin','Termin-Formular'],['lager','Lager / Räder'],['besuch','Öffnungszeiten & Anfahrt'],['kontakt','Kontakt'],['service','Werkstatt & Service'],['deal','Winter-Aktion']];
 const ak=(k,ti,sub,ic,c1,c2,zeit,ex)=>'<div class="aak"><span class="ic" style="--c1:'+c1+';--c2:'+c2+'">'+admI(ic)+'</span><span><b>'+ti+' '+(zeit?(A[k]?'<span class="abadge off">ausgeschaltet</span>':'<span class="abadge">gerade sichtbar</span>'):'<span class="abadge off">nicht in der Saison</span>')+'</b><small>'+sub+'</small></span><label class="asw"><input type="checkbox" name="'+k+'"'+(A[k]?'':' checked')+'><i></i><span class="sr">zeigen</span></label>'+(ex?'<div class="ex">'+ex+'</div>':'')+'</div>';
 b.innerHTML='<div class="agrid2" style="grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)"><section class="acard"><h4>Hinweis auf der Startseite</h4><form id="admMelF" class="admf">'+
  '<label class="asw"><input type="checkbox" name="on"'+(n.on?' checked':'')+'><i></i><span>Hinweis anzeigen</span></label>'+
  '<label>Text (kurz, max. 90 Zeichen)<input name="txt" maxlength="90" value="'+esc(n.txt)+'" placeholder="z. B. Am Samstag, 22.11. ab 11 Uhr geöffnet"></label>'+
  '<div class="atyp">'+[['info','Info','#2563EB'],['warn','Wichtig','#C8102E'],['gut','Gute Nachricht','#059669']].map(([v,l,c])=>'<label><input type="radio" name="typ" value="'+v+'"'+(n.typ===v?' checked':'')+'><span style="--c:'+c+'">'+l+'</span></label>').join('')+'</div>'+
  '<label>Antippen führt zu<select name="link">'+lk.map(([v,l])=>'<option value="'+v+'"'+(n.link===v?' selected':'')+'>'+l+'</option>').join('')+'</select></label>'+
  '<div class="ag2"><label>Zeigen ab (leer = sofort)<input type="date" name="von" value="'+esc(n.von)+'"></label><label>Zeigen bis (leer = bis ausgeschaltet)<input type="date" name="bis" value="'+esc(n.bis)+'" min="'+h+'"></label></div>'+
  '<div class="anprev"><p class="admnote" style="margin:0 0 10px">Vorschau</p><a class="hnote" id="admNPrev" style="animation:none"></a></div>'+
  '<div class="admrow"><button class="cta" type="submit">Hinweis speichern</button></div><p class="admnote">Steht oben auf der Startseite über der Überschrift. Ohne eigenen Hinweis kündigt die Seite dort automatisch deine nächsten Betriebsferien an.</p></form></section>'+
  '<section class="acard" id="akPlan"></section></div><section class="acard akbig" id="akBox"></section>';
 akAdmRender();
 admNPrev()}
function admNPrev(){const F=$('#admMelF'),p=$('#admNPrev');if(!F||!p)return;const n={txt:F.txt.value||'Dein Text erscheint hier',typ:F.typ.value,link:F.link.value};p.className='hnote'+(n.typ!=='info'?' '+n.typ:'');p.innerHTML=noteHtml(n)}


/* ---------- Admin: Aktionen & Saison (Tiry 02.12.2026) – Jahresplan, Lücken-Warnung, Vorschau nach Datum, Bilder, Zahlen, eigene Aktionen ---------- */
const AK_BILD={w:[['img/aktion/winter-banner.webp','img/aktion/winter-banner-k.webp','Startseite: Banner mit Countdown'],['img/aktion/winter-kachel.webp','img/aktion/winter-kachel-k.webp','Startseite: Kachel oben'],['img/aktion/winter-termin.webp','img/aktion/winter-termin-k.webp','Termin-Bereich: Leiste']],
 g:[['img/aktion/gutschein.webp','img/aktion/gutschein-k.webp','Startseite: Gutschein-Hinweis']],f:[['img/aktion/fruehjahr.webp','img/aktion/fruehjahr-k.webp','Termin-Bereich: Frühjahrs-Leiste']]};
const AK_ICO=[['spark','Stern-Funken'],['bike','Fahrrad'],['wrench','Werkstatt'],['shield','Sicherheit'],['euro','Preis'],['gift','Geschenk'],['star','Stern'],['cal','Kalender'],['tri','Dreirad'],['box','Paket'],['truck','Lieferung'],['tune','Einstellung']];
const AK_ZL=[['termin','Termin-Formular'],['lager','Räder auf Lager'],['dienstrad','Dienstrad-Rechner'],['besuch','Öffnungszeiten & Anfahrt'],['service','Werkstatt & Service'],['kontakt','Kontakt']];
const AK_ORT=[['beide','Startseite + Termin'],['start','Nur Startseite'],['termin','Nur Termin-Bereich']];
const AK_VOR=[{k:'probe',ti:'Probefahrt-Wochen',tx:'Neue E-Bikes testen – Termin sichern',md:['04-01','05-31'],ziel:'termin',ort:'beide',icon:'bike',farbe:'gruen',cd:1},
 {k:'urlaub',ti:'Urlaubs-Check',tx:'Rad fit für die Reise – vor dem Urlaub in die Werkstatt',md:['06-01','07-31'],ziel:'termin',ort:'beide',icon:'shield',farbe:'blau',cd:0},
 {k:'licht',ti:'Licht- & Herbst-Check',tx:'Sicher durch die dunkle Jahreszeit',md:['10-01','10-31'],ziel:'termin',ort:'beide',icon:'spark',farbe:'gold',cd:1},
 {k:'dienst',ti:'Dienstrad-Leasing',tx:'E-Bike über den Arbeitgeber – wir beraten',tage:[0,60],ziel:'dienstrad',ort:'start',icon:'euro',farbe:'lila',cd:0},
 {k:'lager',ti:'Neu auf Lager',tx:'Frisch eingetroffen – jetzt ansehen',tage:[0,30],ziel:'lager',ort:'start',icon:'bike',farbe:'rot',cd:0},
 {k:'offen',ti:'Tag der offenen Tür',tx:'Kommen Sie vorbei – Probefahrt und Beratung',tage:[14,14],ziel:'besuch',ort:'start',icon:'star',farbe:'rot',cd:1}];
function akNaechst(md){const h=heuteK(),y=+h.slice(0,4);let v=y+'-'+md[0],b=(md[0]<=md[1]?y:y+1)+'-'+md[1];if(b<h){v=(y+1)+'-'+md[0];b=(md[0]<=md[1]?y+1:y+2)+'-'+md[1]}return[v,b]}
function akDLang(k){return k?akDM(k)+k.slice(2,4):''}
function akA(){return ADM.akDraft||SITE.aktion||{}}
function akRows(A){const z=akZr(A),inW=k=>k>=z.w[0]&&k<=z.w[1];
 const R=[{id:'w',n:'Winter-Aktion',c:['#38BDF8','#2563EB'],on:!A.winterAus,f:inW},{id:'g',n:'Gutscheine',c:['#FF5A6E','#C8102E'],on:!A.gutAus,f:k=>akIn(k.slice(5),z.g[0],z.g[1])},
  {id:'f',n:'Frühjahrs-Check',c:['#34D399','#0D9488'],on:!A.fjAus,f:k=>!inW(k)&&akIn(k.slice(5),z.f[0],z.f[1])}];
 (A.eigene||[]).forEach(e=>R.push({id:'e'+e.id,n:e.ti||'Ohne Titel',c:AK_FARB[e.farbe]||AK_FARB.rot,on:!!e.on&&!!e.ti,f:k=>(!e.von||k>=e.von)&&(!e.bis||k<=e.bis),e}));return R}
function akPlanRender(A){const box=$('#akPlan');if(!box)return;A=A||akA();const h=heuteK(),W0=h.slice(0,8)+'01',N=365,R=akRows(A),days=[];for(let i=0;i<N;i++)days.push(dPlus(W0,i));
 const pc=i=>(i/N*100).toFixed(2)+'%',runs=fn=>{const o=[];let a=-1;days.forEach((k,i)=>{const v=fn(k);if(v&&a<0)a=i;if((!v||i===N-1)&&a>=0){o.push([a,v&&i===N-1?i+1:i]);a=-1}});return o};
 const ti=days.indexOf(h),act=k=>R.some(r=>r.on&&r.f(k));
 let mon='';for(let i=0;i<12;i++){const k=dPlus(W0,0).slice(0,5)+String(+W0.slice(5,7)+i>12?+W0.slice(5,7)+i-12:+W0.slice(5,7)+i).padStart(2,'0')+'-01',yr=+W0.slice(5,7)+i>12?+W0.slice(0,4)+1:+W0.slice(0,4),kk=yr+k.slice(4),j=days.indexOf(kk);
  if(j>=0)mon+='<span style="left:'+pc(j)+'">'+(m=>m.slice(0,1)+'<i>'+m.slice(1)+'</i>')(new Date(kk+'T12:00:00Z').toLocaleDateString('de-DE',{month:'short'}).replace('.',''))+'</span>'}
 const bars=r=>runs(r.f).map(([a,b])=>'<i class="'+(r.on?'':'off')+'" style="left:'+pc(a)+';width:'+pc(b-a)+'" title="'+esc(r.n)+': '+akDM(days[a])+' – '+akDM(days[b-1])+(r.on?'':' (ausgeschaltet)')+'"></i>').join('');
 const gaps=runs(k=>k>=h&&!act(k)).filter(([a,b])=>b-a>=7);
 let rows=R.filter(r=>runs(r.f).length).map(r=>'<div class="aktl-r"><span class="aktl-n" title="'+esc(r.n)+'">'+esc(r.n)+'</span><span class="aktl-b" style="--c1:'+r.c[0]+';--c2:'+r.c[1]+'">'+bars(r)+'</span></div>').join('');
 if(gaps.length)rows+='<div class="aktl-r gap"><span class="aktl-n">Lücken</span><span class="aktl-b">'+gaps.map(([a,b])=>'<i class="gap" style="left:'+pc(a)+';width:'+pc(b-a)+'" title="Keine Aktion: '+akDM(days[a])+' – '+akDM(days[b-1])+'"></i>').join('')+'</span></div>';
 const W=[];R.forEach(r=>{if(r.on&&r.f(h)){let n=0;while(n<400&&r.f(dPlus(h,n+1)))n++;if(n<=14)W.push(['','„'+esc(r.n)+'“ endet '+(n===0?'heute':n===1?'morgen':'in '+n+' Tagen')+' ('+akDM(dPlus(h,n))+'). Nachfolger planen?'])}});
 if(!R.some(r=>r.on&&r.f(h)))W.push(['rot','Gerade läuft keine Aktion – die Homepage zeigt nur die normalen Inhalte.']);
 const g1=gaps.find(([a])=>a>ti&&a-ti<=45);if(g1)W.push(['','Ab '+akDM(days[g1[0]])+' ist '+(g1[1]-g1[0])+' Tage lang keine Aktion geplant. Unten eine Vorlage wählen.']);
 (A.eigene||[]).forEach(e=>{if(e.on&&e.bis&&e.bis<h)W.push(['','„'+esc(e.ti||'Ohne Titel')+'“ ist seit '+akDM(e.bis)+' abgelaufen – löschen oder neu terminieren.'])});
 if(!W.length)W.push(['ok','Alles geplant: Die nächsten 45 Tage läuft durchgehend eine Aktion.']);
 box.innerHTML='<h4>Aktions-Kalender · 12 Monate</h4><div class="aktl"><div class="aktl-m">'+mon+'</div>'+rows+(ti>=0?'<span class="aktl-t" style="left:calc(var(--akl,110px) + (100% - var(--akl,110px)) * '+(ti/N).toFixed(4)+')"></span>':'')+'</div>'+
  '<ul class="akw2">'+W.map(([c,t])=>'<li class="'+c+'"><span>'+t+'</span></li>').join('')+'</ul>'+
  '<div class="akpd"><label>Homepage an einem Tag ansehen<input type="date" id="akPd" value="'+h+'" min="'+h+'"></label><button type="button" class="cta" data-akprev>Vorschau öffnen</button></div>'+
  '<p class="admnote">Die Vorschau zeigt den gespeicherten Stand so, wie Besucher ihn an diesem Tag sehen. Sie wird nicht mitgezählt.</p>';
 const m=$('#akPlan .aktl-t');if(m&&matchMedia('(max-width:760px)').matches)m.style.left='calc(84px + (100% - 84px) * '+(ti/N).toFixed(4)+')'}
function akSel(n,v,L,c){return '<select '+(c?'data-f="'+n+'"':'name="'+n+'"')+'>'+L.map(([k,l])=>'<option value="'+k+'"'+(v===k?' selected':'')+'>'+l+'</option>').join('')+'</select>'}
function akThumbs(id){return '<div class="akths">'+(AK_BILD[id]||[]).map(([g,k,c])=>'<button type="button" class="akth" data-aklb="'+g+'" data-cap="'+esc(c)+'" title="'+esc(c)+' – groß ansehen"><img'+WH(k)+' src="'+k+'" alt="'+esc(c)+'" loading="lazy" decoding="async"></button>').join('')+'</div>'}
function akBadge(r,h,z){if(!r.on)return '<span class="abadge off">ausgeschaltet</span>';if(r.f(h))return '<span class="abadge">gerade sichtbar</span>';
 let n=1;while(n<370&&!r.f(dPlus(h,n)))n++;return n<370?'<span class="abadge off">ab '+akDM(dPlus(h,n))+'</span>':'<span class="abadge off">'+(r.e&&r.e.bis&&r.e.bis<h?'abgelaufen':'nicht geplant')+'</span>'}
function akAdmRender(){const box=$('#akBox');if(!box)return;const A=akA(),z=akZr(A),h=heuteK(),R=akRows(A),rb=id=>R.find(r=>r.id===id);
 const gN=akNaechst(z.g),fN=akNaechst(z.f);
 const card=(k,id,ti,sub,ic,c,zeit,extra)=>'<div class="akc'+(A[k]?' is-off':'')+'" data-akc="'+id+'"><div class="akh"><span class="ic" style="--c1:'+c[0]+';--c2:'+c[1]+'">'+admI(ic)+'</span><span><b>'+ti+' '+akBadge(rb(id),h,z)+'</b><small>'+sub+'</small></span><label class="asw"><input type="checkbox" name="'+k+'"'+(A[k]?'':' checked')+'><i></i><span class="sr">zeigen</span></label></div>'+
  '<div class="akz">'+zeit+'</div>'+(extra||'')+'<div class="akf">'+akThumbs(id)+'<span class="aks" data-aks="'+id+'"><em>Zahlen werden geladen …</em></span></div></div>';
 const eig=(A.eigene||[]).map(e=>{const r=rb('e'+e.id),F=AK_FARB;return '<div class="akc ake'+(e.on?'':' is-off')+'" data-id="'+esc(e.id)+'"><div class="akh"><span class="ic" style="--c1:'+(F[e.farbe]||F.rot)[0]+';--c2:'+(F[e.farbe]||F.rot)[1]+'"><svg viewBox="0 0 24 24"><use href="#i-'+esc(e.icon||'spark')+'"/></svg></span><span><b>'+esc(e.ti||'Neue Aktion')+' '+akBadge(r,h,z)+'</b><small>Eigene Aktion · erscheint als Leiste'+(e.ort==='start'?' auf der Startseite':e.ort==='termin'?' im Termin-Bereich':' auf der Startseite und im Termin-Bereich')+'</small></span><label class="asw"><input type="checkbox" data-f="on"'+(e.on?' checked':'')+'><i></i><span class="sr">zeigen</span></label></div>'+
  '<div class="akg"><label class="w3 wf">Titel (max. 40)<input data-f="ti" maxlength="40" value="'+esc(e.ti||'')+'" placeholder="z. B. Probefahrt-Wochen"></label><label class="w3 wf">Zusatz (max. 90)<input data-f="tx" maxlength="90" value="'+esc(e.tx||'')+'" placeholder="z. B. Neue E-Bikes testen – Termin sichern"></label>'+
  '<label>Von<input type="date" data-f="von" value="'+esc(e.von||'')+'"></label><label>Bis<input type="date" data-f="bis" value="'+esc(e.bis||'')+'"></label><label class="w2">Antippen führt zu'+akSel('ziel',e.ziel||'termin',AK_ZL,1)+'</label><label class="w2">Wo zeigen'+akSel('ort',e.ort||'beide',AK_ORT,1)+'</label>'+
  '<label class="w2">Symbol'+akSel('icon',e.icon||'spark',AK_ICO,1)+'</label><label class="w2">Farbe<span class="akfa">'+Object.keys(F).map(f=>'<label title="'+f+'"><input type="radio" name="fa_'+esc(e.id)+'" value="'+f+'"'+((e.farbe||'rot')===f?' checked':'')+'><span style="--c1:'+F[f][0]+';--c2:'+F[f][1]+'"></span></label>').join('')+'</span></label>'+
  '<label class="akck w2"><input type="checkbox" data-f="cd"'+(e.cd?' checked':'')+'>Tage-Countdown zeigen</label></div>'+
  '<div class="akf"><div class="akpv">'+akStrip(e,true)+'</div><span class="aks" data-aks="e'+esc(e.id)+'"><em>Zahlen werden geladen …</em></span><button type="button" class="akdel" data-akdel>Löschen</button></div></div>'}).join('');
 const yr=k=>k?k.slice(0,4):'';
 box.innerHTML='<h4>Aktionen & Saison</h4><form id="admAktF" class="aakt" novalidate>'+
  card('winterAus','w','Winter-Aktion','Banner mit Countdown, Kachel oben und Leiste im Termin-Bereich.','snow',['#38BDF8','#2563EB'],
   '<label>Start<input type="date" name="zw0" value="'+z.w[0]+'"></label><label>Ende<input type="date" name="zw1" value="'+z.w[1]+'"></label>')+
  card('gutAus','g','Gutscheine zu Weihnachten','Hinweis auf der Startseite. Jedes Jahr wieder im gleichen Zeitraum.','gift',['#FF5A6E','#C8102E'],
   '<label>Start (jährlich)<input type="date" name="zg0" value="'+gN[0]+'"></label><label>Ende (jährlich)<input type="date" name="zg1" value="'+gN[1]+'"></label>',
   '<label class="akg" style="display:flex;flex-direction:column;gap:6px;font:700 12px var(--display);color:var(--mut)">Eigener Text (leer = Standard)<input name="gutTxt" maxlength="90" value="'+esc(A.gutTxt||'')+'" placeholder="Für alle, die gern Rad fahren. Bei uns im Laden erhältlich."></label>')+
  card('fjAus','f','Frühjahrs-Check','Leiste im Termin-Bereich und Kachel oben, sobald die Winter-Aktion vorbei ist. Jährlich.','flower',['#34D399','#0D9488'],
   '<label>Start (jährlich)<input type="date" name="zf0" value="'+fN[0]+'"></label><label>Ende (jährlich)<input type="date" name="zf1" value="'+fN[1]+'"></label>')+
  '<h4 style="margin:26px 0 8px">Eigene Aktionen</h4><p class="admnote" style="margin:0 0 10px">Vorlage antippen = fertige Aktion mit passendem Zeitraum, Text und Farbe. Danach anpassen und speichern.</p>'+
  '<div class="akvor">'+AK_VOR.map(v=>{const F=AK_FARB[v.farbe],d=v.md?akNaechst(v.md):[dPlus(h,v.tage[0]),dPlus(h,v.tage[1])];return '<button type="button" data-akvor="'+v.k+'" style="--c1:'+F[0]+';--c2:'+F[1]+'" title="'+esc(v.tx)+'"><i><svg viewBox="0 0 24 24"><use href="#i-'+v.icon+'"/></svg></i>'+esc(v.ti)+' <small style="font-weight:600;color:var(--mut)">'+akDM(d[0])+(d[1]!==d[0]?'–'+akDM(d[1]):'')+'</small></button>'}).join('')+
   '<button type="button" class="akn" data-aknew>+ Eigene Aktion</button></div>'+
  (eig||'<div class="akleer">Noch keine eigene Aktion. Vorlage antippen oder „+ Eigene Aktion“.</div>')+
  '<div class="admrow" style="margin-top:16px"><button class="cta" type="submit">Aktionen speichern</button></div><p class="admnote">Schalter aus = auf der Homepage weg, auch im Zeitraum. Zahlen: „gesehen“ = Aktion war im Bild, „angetippt“ = Klick darauf, jeweils die letzten 30 Tage.</p></form>';
 akPlanRender(A);akStats()}
async function akStats(){const h=heuteK(),fr=dPlus(h,-29);let D=null;try{D=await anLoad(30)}catch(_){}
 $$('[data-aks]').forEach(el=>{const id=el.dataset.aks;let v=0,k=0;if(D)Object.keys(D).forEach(d=>{if(d<fr)return;const x=D[d]||{};v+=+x['ak_'+id+'_v']||0;k+=+x['ak_'+id+'_k']||0});
  el.innerHTML=!D||(!v&&!k)?'<em>Noch keine Zahlen – wird ab jetzt gezählt.</em>':'<i><b>'+v.toLocaleString('de-DE')+'</b> gesehen</i><i><b>'+k.toLocaleString('de-DE')+'</b> angetippt</i>'+(v?'<i class="q"><b>'+(k/v*100).toLocaleString('de-DE',{maximumFractionDigits:1})+' %</b> Quote</i>':'')})}
function akCollect(F){const A=Object.assign({},SITE.aktion||{}),md=x=>(x||'').slice(5);
 A.winterAus=!F.winterAus.checked;A.gutAus=!F.gutAus.checked;A.fjAus=!F.fjAus.checked;A.gutTxt=F.gutTxt.value.trim();
 A.zr={w:[F.zw0.value,F.zw1.value],g:[md(F.zg0.value),md(F.zg1.value)],f:[md(F.zf0.value),md(F.zf1.value)]};
 A.eigene=$$('.ake',F).map(c=>{const q=n=>c.querySelector('[data-f="'+n+'"]');return{id:c.dataset.id,on:q('on').checked,ti:q('ti').value.trim(),tx:q('tx').value.trim(),von:q('von').value,bis:q('bis').value,ziel:q('ziel').value,ort:q('ort').value,icon:q('icon').value,farbe:(c.querySelector('input[type=radio]:checked')||{}).value||'rot',cd:q('cd').checked}});return A}
function akLb(src,cap){let L=$('#akLb');if(!L){L=document.createElement('div');L.id='akLb';L.className='aklb';L.setAttribute('role','dialog');L.setAttribute('aria-modal','true');L.innerHTML='<figure><img loading="lazy" decoding="async" alt=""><figcaption></figcaption></figure><button type="button" aria-label="Schließen">×</button>';
  L.addEventListener('click',()=>{L.hidden=true});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!L.hidden){L.hidden=true}});document.body.append(L)}
 L.querySelector('img').src=src;L.querySelector('img').alt=cap||'';L.querySelector('figcaption').textContent=cap||'';L.hidden=false;L.querySelector('button').focus()}
function akRe(F,fn){const A=akCollect(F);fn(A);ADM.akDraft=A;ADM.dirty=1;const y=scrollY;akAdmRender();scrollTo(0,y)}
$('#adm').addEventListener('click',e=>{const t=e.target;if(!t.closest||!t.closest('#akBox,#akPlan'))return;
 const lb=t.closest('[data-aklb]');if(lb){akLb(lb.dataset.aklb,lb.dataset.cap);return}
 if(t.closest('[data-akprev]')){const d=($('#akPd')||{}).value||heuteK();window.open(location.origin+'/?aktdatum='+d+'&noan#start','_blank','noopener');return}
 const F=$('#admAktF');if(!F)return;const nid=()=>Date.now().toString(36);
 const v=t.closest('[data-akvor]');if(v){const T=AK_VOR.find(x=>x.k===v.dataset.akvor),h=heuteK(),d=T.md?akNaechst(T.md):[dPlus(h,T.tage[0]),dPlus(h,T.tage[1])];
  akRe(F,A=>A.eigene.push({id:nid(),on:true,ti:T.ti,tx:T.tx,von:d[0],bis:d[1],ziel:T.ziel,ort:T.ort,icon:T.icon,farbe:T.farbe,cd:!!T.cd}));admToast('„'+T.ti+'“ angelegt – prüfen und speichern.');return}
 if(t.closest('[data-aknew]')){akRe(F,A=>A.eigene.push({id:nid(),on:true,ti:'',tx:'',von:heuteK(),bis:dPlus(heuteK(),30),ziel:'termin',ort:'beide',icon:'spark',farbe:'rot',cd:false}));const i=$$('.ake [data-f="ti"]').pop();if(i)i.focus();return}
 const dl=t.closest('[data-akdel]');if(dl){if(dl.dataset.sure!=='1'){dl.dataset.sure='1';dl.textContent='Wirklich löschen?';return}const id=dl.closest('.ake').dataset.id;akRe(F,A=>{A.eigene=A.eigene.filter(x=>x.id!==id)});admToast('Gelöscht – erst mit „Aktionen speichern“ endgültig.')}});
$('#adm').addEventListener('input',e=>{const F=e.target.closest&&e.target.closest('#admAktF');if(!F)return;ADM.dirty=1;const c=e.target.closest('.ake');let A;try{A=akCollect(F)}catch(_){return}
 if(c){const x=A.eigene.find(y=>y.id===c.dataset.id),p=c.querySelector('.akpv');if(x&&p)p.innerHTML=akStrip(x,true);const ic=c.querySelector('.akh .ic');if(x&&ic){const f=AK_FARB[x.farbe]||AK_FARB.rot;ic.style.setProperty('--c1',f[0]);ic.style.setProperty('--c2',f[1]);ic.innerHTML='<svg viewBox="0 0 24 24"><use href="#i-'+esc(x.icon)+'"/></svg>'}c.classList.toggle('is-off',!(x&&x.on))}
 else{const k=e.target.closest('.akc');if(k&&e.target.name&&/Aus$/.test(e.target.name))k.classList.toggle('is-off',!e.target.checked)}
 akPlanRender(A)});
$('#adm').addEventListener('change',e=>{if(e.target.closest&&e.target.closest('#admAktF')&&(e.target.type==='radio'||e.target.tagName==='SELECT'||e.target.type==='checkbox'))e.target.dispatchEvent(new Event('input',{bubbles:true}))});

/* ---------- Ansicht: Protokoll ---------- */
function admProtokoll(b){const it=(ADM.prot&&ADM.prot.items)||[],us=[...new Set(it.map(x=>x.u))],f=ADM.pf||'';const L=it.filter(x=>!f||x.u===f);
 const tag=t=>{const k=new Date(t).toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'}),h=heuteK();return k===h?'Heute':k===dPlus(h,-1)?'Gestern':new Date(t).toLocaleDateString('de-DE',{weekday:'long',day:'2-digit',month:'2-digit',year:'numeric',timeZone:'Europe/Berlin'})};
 let last='',h='';L.forEach(x=>{const d=tag(x.t);if(d!==last){if(last)h+='</ul>';h+='<p class="apday">'+d+'</p><ul class="apl">';last=d}
  h+='<li><span class="av" style="'+avCol(x.u)+'">'+esc(String(x.u).charAt(0))+'</span><span><b>'+esc(x.u)+'</b> · '+esc(x.w)+'</span><time>'+new Date(x.t).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Berlin'})+' Uhr</time></li>'});if(last)h+='</ul>';
 b.innerHTML='<section class="acard">'+(us.length>1?'<div class="aplf"><button type="button" class="apill'+(f?'':' on')+'" data-pf="">Alle</button>'+us.map(u=>'<button type="button" class="apill'+(f===u?' on':'')+'" data-pf="'+esc(u)+'">'+esc(u)+'</button>').join('')+'</div>':'')+
  (h||'<div class="anempty"><span class="ic">'+admI('protokoll')+'</span><b>Noch keine Änderungen</b><p>Ab jetzt steht hier jede Änderung im Admin – mit Name, Datum und Uhrzeit.</p></div>')+'</section>'}

/* ---------- Ansicht: Hilfe ---------- */
const HILFE=[['tx','Texte & Bilder der Homepage ändern','#FF5A6E','#B87333',['Unten links „Seite direkt bearbeiten“ tippen.','Auf der Homepage jeden Text antippen und einfach tippen.','Bild antippen = neues Foto wählen.','Unten „Speichern“ – sofort live. „↺ Original“ holt den alten Text zurück.']],['zeiten','Öffnungszeiten ändern','#FF5A6E','#C8102E',['Links auf „Öffnungszeiten“ tippen.','Bei jedem Tag Schalter „geöffnet“ an oder aus, Uhrzeiten wählen.','„Pause, dann“ anhaken, wenn mittags zu ist.','„Zeiten speichern“ – fertig, gilt sofort überall.']],
 ['zeiten','Betriebsferien oder Heiligabend eintragen','#F5B83D','#B87333',['„Öffnungszeiten“ öffnen, rechts „Neue Ausnahme“.','Von- und Bis-Datum wählen, Grund eintragen (z. B. Betriebsferien).','„Geschlossen“ oder „Andere Zeiten“ wählen.','Speichern. Die Startseite kündigt es automatisch vorher an.']],
 ['meldung','Hinweis auf die Startseite setzen','#22D3EE','#2563EB',['„Hinweise & Aktionen“ öffnen.','Schalter „Hinweis anzeigen“ an, kurzen Text schreiben.','Farbe und Ziel wählen, unten siehst du die Vorschau.','Speichern. Wieder weg: Schalter aus und speichern.']],
 ['angebote','Sonderangebot setzen','#FF5A6E','#B87333',['„Sonderangebote“ öffnen.','Rad suchen (Modell, Farbe, Größe).','Angebotspreis eintragen, Enter drücken.','Leer machen = Angebot wieder weg.']],
 ['raeder','Verkauftes Rad ausblenden','#A78BFA','#DB2777',['„Bestand“ öffnen und Rad suchen.','Auf „Ausblenden“ tippen.','Das Rad ist sofort nicht mehr auf der Homepage.','Rückgängig: „Einblenden“.']],
 ['fotos','Foto hochladen','#34D399','#0D9488',['„Fotos“ öffnen – dort stehen alle Räder ohne Bild.','Kachel antippen und Foto wählen.','Das Bild wird verkleinert und ist sofort online.','Tipp: Seitenansicht, ruhiger Hintergrund, keine Personen.']],
 ['import','Neuen Bestand aus Veloport einspielen','#38BDF8','#2563EB',['In Veloport den Fahrzeugbestand als CSV exportieren.','„Veloport-Import“ öffnen und die Datei hineinziehen.','Vorschau prüfen, dann „Bestand übernehmen“.','Interne Daten (EK, Rahmennummer) kommen nie auf die Seite.']],
 ['analyse','Besucher-Zahlen lesen','#F5B83D','#C8102E',['„Analyse“ öffnen, Zeitraum oben wählen.','Oben: Besuche und Anfragen mit Vergleich zum Zeitraum davor.','Darunter: welche Seiten, Räder und Knöpfe genutzt werden.','Ohne Cookies – Admins werden nicht mitgezählt.']]];
function admHilfe(b){b.innerHTML='<div class="ahero"><span class="hi">'+admI('hilfe')+'</span><div><h3>Alles, was du hier änderst, ist sofort auf der Homepage.</h3><p>Keine Programmierkenntnisse nötig. Jede Änderung steht im <b>Protokoll</b> mit Name und Uhrzeit – so lässt sich alles nachvollziehen. Bei Fragen hilft Tiry.</p></div></div>'+
 '<div class="ahelp">'+HILFE.map(([go,t,c1,c2,st])=>'<article class="ahc" style="--g:'+c1+'33"><header><span class="ic" style="--c1:'+c1+';--c2:'+c2+'">'+admI(go)+'</span><h4>'+t+'</h4></header><ol>'+st.map(x=>'<li>'+x+'</li>').join('')+'</ol><button type="button" class="cta" '+(go==='tx'?'data-txstart':'data-go="'+go+'"')+'>Jetzt öffnen →</button></article>').join('')+
 '<article class="ahc" style="--g:#22D3EE33"><header><span class="ic" style="--c1:#64748B;--c2:#1B1E25">'+admI('out')+'</span><h4>So kommst du in den Admin</h4></header><ol><li>Adresse der Homepage öffnen und <b>/admin</b> anhängen.</li><li>Benutzer = dein Vorname, dann dein Passwort.</li><li>Fertig. Abmelden unten links.</li></ol><a class="cta" href="#start" data-aclose>Homepage ansehen →</a></article></div>'}

/* ---------- Übersicht: Homepage jetzt ---------- */
{const d0=admDash;admDash=function(b){d0(b);const o=oeffStatus(),n=SITE.meldung,a=ausKommend(true)[0];
 const lab=o.open?'Laden geöffnet · bis '+hm(o.bis)+' Uhr':(o.aus||o.ft||'Laden geschlossen')+(o.k<99?' · öffnet '+(o.k===0?'heute':o.k===1?'morgen':DN[o.wd])+' '+hm(o.ab):'');
 const qb=(go,ic,t)=>'<button type="button" '+(go==='tx'?'data-txstart':'data-go="'+go+'"')+'>'+admI(ic)+t+'</button>';
 b.firstChild.insertAdjacentHTML('afterbegin','<div class="anow"><div class="anowc"><span class="stl'+(o.open?'':' zu')+'"><i></i>'+esc(lab)+'</span><h3>Die Homepage gerade</h3><p>'+(noteAktiv(n)?'Hinweis aktiv: „'+esc(n.txt)+'“':'Kein eigener Hinweis aktiv.')+'<br>'+(a?'Nächste Ausnahme: '+esc(dSpan(a))+(a.txt?' · '+esc(a.txt):'')+' · '+ausZeit(a):'Keine Betriebsferien eingetragen.')+'</p>'+
  '<div class="row2">'+qb('tx','edit','Seite direkt bearbeiten')+qb('zeiten','cal','Betriebsferien eintragen')+qb('meldung','meldung','Hinweis setzen')+qb('analyse','analyse','Analyse ansehen')+qb('hilfe','hilfe','Hilfe')+'</div></div>'+
  '<div class="anows"><div class="ank" style="--c1:#FF5A6E;--c2:#C8102E"><small>Besuche heute</small><b id="anT1">–</b><em id="anT1e">wird geladen</em></div><div class="ank" style="--c1:#F5B83D;--c2:#B87333"><small>Besuche 7 Tage</small><b id="anT7">–</b><em id="anT7e">&nbsp;</em></div>'+
  '<div class="ank" style="--c1:#34D399;--c2:#0D9488"><small>Kontakt-Klicks 7 Tage</small><b id="anK7">–</b><em>WhatsApp · Anruf · E-Mail</em></div><div class="ank" style="--c1:#22D3EE;--c2:#2563EB"><small>Letzte Änderung</small><b style="font-size:17px;line-height:1.25" id="anLc">–</b><em id="anLce">noch nichts geändert</em></div></div></div>');
 const pi=(ADM.prot.items||[])[0];if(pi){$('#anLc').textContent=pi.w.length>42?pi.w.slice(0,40)+' …':pi.w;$('#anLce').textContent=pi.u+' · '+new Date(pi.t).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}
 anLoad(7).then(D=>{const e=$('#anT1');if(!e)return;if(!D){$('#anT1e').textContent='noch keine Daten';return}const h=heuteK(),ks=Array.from({length:7},(_,i)=>dPlus(h,-i)),v=k=>(D[k]||{});
  e.textContent=v(h).bs||0;$('#anT1e').textContent=(v(h).pv||0)+' Seitenaufrufe';$('#anT7').textContent=ks.reduce((s,k)=>s+(v(k).bs||0),0);$('#anT7e').textContent=ks.reduce((s,k)=>s+(v(k).pv||0),0)+' Seitenaufrufe';
  $('#anK7').textContent=ks.reduce((s,k)=>s+(v(k).c_wa||0)+(v(k).c_tel||0)+(v(k).c_mail||0),0)})}}

/* ---------- Analyse: zählen (ohne Cookies, ohne Speicher im Browser, ohne IP) ---------- */
const AN={q:{},t:0,on:false,c:{},n:+LS.get('vc_an',30)||30};
try{AN.on=!!(FBC&&FBC.projectId)&&!navigator.webdriver&&navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl&&!LS.get('vc_noan',0)&&!/[?&]noan\b/.test(location.search)}catch(_){AN.on=false}
function anHit(k,n){if(!AN.on)return;k=String(k).toLowerCase().replace(/[^a-z0-9_]/g,'_').slice(0,60);AN.q[k]=(AN.q[k]||0)+(n||1);clearTimeout(AN.t);AN.t=setTimeout(()=>anFlush(false),6000)}
function anFlush(ka){clearTimeout(AN.t);const ks=Object.keys(AN.q);if(!ks.length||!AN.on)return;const now=ks.slice(0,36),q=AN.q;AN.q={};ks.slice(36).forEach(k=>AN.q[k]=q[k]);
 const P='projects/'+FBC.projectId+'/databases/(default)/documents',body=JSON.stringify({writes:[{update:{name:P+'/stats/'+heuteK(),fields:{}},updateMask:{fieldPaths:[]},updateTransforms:now.map(k=>({fieldPath:k,increment:{integerValue:String(q[k])}}))}]});
 try{fetch('https://firestore.googleapis.com/v1/'+P+':commit?key='+encodeURIComponent(FBC.apiKey),{method:'POST',body,keepalive:!!ka,headers:{'Content-Type':'application/json'}}).catch(()=>{})}catch(_){}
 if(Object.keys(AN.q).length)AN.t=setTimeout(()=>anFlush(false),1500)}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')anFlush(true)});addEventListener('pagehide',()=>anFlush(true));
if(AN.on){let r='direkt';try{const u=document.referrer?new URL(document.referrer):null;if(u&&u.host!==location.host){const hh=u.hostname.replace(/^www\./,'');
  r=/(chatgpt|openai|perplexity|copilot\.microsoft|claude\.ai|gemini\.google|you\.com|mistral\.ai)/.test(hh)?'ki':/(youtube|youtu\.be)/.test(hh)?'youtube':/whatsapp/.test(hh)?'whatsapp':/(^|\.)google\./.test(hh)?'google':/bing\./.test(hh)?'bing':/(facebook|fb)\./.test(hh)?'facebook':/instagram\./.test(hh)?'instagram':/(duckduckgo|ecosia|yahoo|qwant)\./.test(hh)?'suche':/velo-center\.de$/.test(hh)?'altseite':'andere'}
  else if(u)r=null}catch(_){}
 if(r){AN.src=r;AN.dv=innerWidth<=760?'handy':innerWidth<=1100?'tablet':'pc';anHit('bs');anHit('r_'+r);anHit('dv_'+AN.dv);anHit('h_'+p2(Math.floor(berlin().m/60)))}}
{const s0=show;show=function(v,a,f){s0(v,a,f);anHit('pv');anHit('s_'+v)}}
{const l0=lgShow;lgShow=function(k,d){l0(k,d);try{const m=LG.list[LG.i];if(m)anHit('b_'+rk(m))}catch(_){}}}
document.addEventListener('click',e=>{if(!AN.on)return;const t=e.target.closest&&e.target.closest('a,button');if(!t||t.closest('#adm')||t.dataset.noan)return;const h=t.getAttribute('href')||'';let k='';
 {const av=t.closest('[data-akv]');if(av)anHit('ak_'+av.dataset.akv+'_k')}
 if(h.startsWith('tel:'))k='tel';else if(h.includes('wa.me/'+WA))k='wa';else if(h.startsWith('mailto:'))k='mail';else if(/google\.[a-z.]+\/maps|maps\.app|maps\.google/.test(h))k='route';
 else if(/g\.page|search\.google.*review/.test(h))k='bewertung';else if(/instagram\.com|facebook\.com\/velo/.test(h))k='social';else if(t.matches('[data-pf]'))k='probefahrt';else if(t.matches('[data-ask]'))k='anfragerad';
 else if(t.matches('[data-merk]'))k='merk';else if(h==='#finder')k='finder';else if(h==='#dienstrad')k='rechner';else if(t.matches('[data-pre]')||h==='#termin')k='termin';
 if(k)anHit('c_'+k)},true);
/* Aktionen (Tiry 02.12.2026): „gesehen“ = einmal je Seitenaufruf mindestens zu 20 % im Bild */
{const seen={};let io=null;akObsFn=()=>{if(!AN.on||!('IntersectionObserver' in window))return;if(!io)io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const k=x.target.dataset.akv;io.unobserve(x.target);if(!k||seen[k])return;seen[k]=1;anHit('ak_'+k+'_v')}),{threshold:.2});$$('[data-akv]').forEach(el=>{if(!el._akio){el._akio=1;io.observe(el)}})};akObsFn()}
{const f=$('#tf');if(f)f.addEventListener('submit',()=>{if(!$('#tErr').textContent)setTimeout(()=>{if(!$('#tErr').textContent)anHit('c_anfrage')},0)})}
{const r0=rfResult;rfResult=function(){r0();anHit('c_finderok')}}
/* ---------- Analyse 2 (Tiry 30.11.2026): Verweildauer, Einstieg/Ausstieg, Scrolltiefe, Technik, Ladezeit, Kampagnen, Anfragen je Herkunft.
   Weiter ohne Cookies, ohne Speicher im Browser, ohne IP, ohne Kennung: alles nur als Tagessummen. Zeit zählt nur, solange die Seite sichtbar ist (wie „aktive Zeit“ bei GA4).
   Ein Besuch = ein Aufruf von außen (wie bisher „bs“); innerhalb des Besuchs Bereichswechsel ohne Neuladen. Verteilungen per Umbuchen (alter Topf −1, neuer +1). */
const AV={on:false,src:'',dv:'',sec:0,sent:0,vs:0,view:'',vt:0,pp:0,eng:0,act:0,cv:0,b:'',x:'',ppb:'',n:0,e:0,sc:{},lcp:0,cls:0,clsOff:0,vit:0,err:0,sr:0,ig:0};
function anAdd(k,n){if(!AN.on)return;k=String(k).toLowerCase().replace(/[^a-z0-9_]/g,'_').slice(0,60);AN.q[k]=(AN.q[k]||0)+n}
function anClock(){if(!AV.vs)return;const t=performance.now(),d=Math.max(0,Math.min(1800,(t-AV.vs)/1000));AV.vs=t;AV.sec+=d;if(AV.view)AV.vt+=d}
function anSt(){const w=Math.floor(AV.vt);if(w>0&&AV.view){anAdd('st_'+AV.view,w);AV.vt-=w}}
function anFlip(f,v){if(AV[f]===v)return;if(AV[f])anAdd(AV[f],-1);anAdd(v,1);AV[f]=v}
function anTick(){if(!AN.on)return;const hid=document.visibilityState==='hidden';anClock();if(hid)AV.vs=0;anSt();
 if(hid&&!AV.vit){AV.vit=1;if(AV.lcp)anAdd('lcp_'+(AV.lcp<=2500?'g':AV.lcp<=4000?'m':'s'),1);anAdd('cls_'+(AV.cls<=.1?'g':AV.cls<=.25?'m':'s'),1)}
 if(!AV.on)return;const s=Math.min(1800,AV.sec),d=Math.floor(s)-AV.sent;
 if(!AV.n){AV.n=1;anAdd('t_n',1)}
 if(d>0){AV.sent+=d;anAdd('t_s',d);anAdd('ts_'+AV.src,d);anAdd('td_'+AV.dv,d)}
 anFlip('b',s<10?'d0':s<30?'d1':s<60?'d2':s<180?'d3':s<600?'d4':'d5');
 if(AV.view)anFlip('x','x_'+AV.view);
 const p=AV.pp;if(p)anFlip('ppb',p<2?'pp1':p<3?'pp2':p<6?'pp3':'pp6');
 if(!AV.eng&&(s>=10||p>=2||AV.act)){AV.eng=1;anAdd('eng',1)}}
{const f0=anFlush;anFlush=function(ka){try{anTick()}catch(_){}f0(ka)}}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&AN.on)AV.vs=performance.now()});
function anScroll(){if(!AN.on||!AV.view||performance.now()<AV.ig)return;const h=document.documentElement.scrollHeight,p=h>0?(scrollY+innerHeight)/h:1;
 for(const q of [25,50,75,100])if(!AV.sc[q]&&p>=(q===100?.97:q/100)){AV.sc[q]=1;anHit('sc_'+q);if(q===100)anHit('sb_'+AV.view)}}
if(AN.on){AV.vs=document.visibilityState==='visible'?performance.now():0;
 addEventListener('scroll',()=>{if(AV.sr)return;AV.sr=1;requestAnimationFrame(()=>{AV.sr=0;anScroll()})},{passive:true});
 try{new PerformanceObserver(l=>{const e=l.getEntries();if(e.length)AV.lcp=e[e.length-1].startTime}).observe({type:'largest-contentful-paint',buffered:true})}catch(_){}
 try{new PerformanceObserver(l=>{if(AV.clsOff)return;for(const e of l.getEntries())if(!e.hadRecentInput)AV.cls+=e.value}).observe({type:'layout-shift',buffered:true})}catch(_){}
 addEventListener('error',e=>{if(AV.err<3&&e&&e.message){AV.err++;anHit('err')}});
 /* Merkmale des Besuchs (nur grobe Klassen) */
 if(AN.src){const ua=navigator.userAgent||'';AV.on=true;AV.src=AN.src;AV.dv=AN.dv;
  anHit('br_'+(/FBAN|FBAV|Instagram|WhatsApp/.test(ua)?'inapp':/SamsungBrowser/.test(ua)?'samsung':/Edg\//.test(ua)?'edge':/OPR\/|Opera/.test(ua)?'opera':/Firefox|FxiOS/.test(ua)?'firefox':/CriOS|Chrome/.test(ua)?'chrome':/Safari/.test(ua)?'safari':'andere'));
  anHit('os_'+(/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?'ios':/Android/.test(ua)?'android':/Windows/.test(ua)?'windows':/Mac OS X|Macintosh/.test(ua)?'mac':/CrOS|Linux/.test(ua)?'linux':'andere'));
  const la=String(navigator.language||'').slice(0,2).toLowerCase();anHit('la_'+(['de','en','fr','nl','it','pl','tr','ru','es'].includes(la)?la:'andere'));
  try{const u=new URLSearchParams(location.search).get('utm_source');if(u){const c=u.toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,24);if(c)anHit('u_'+c)}}catch(_){}}}
{const s1=show;show=function(v,a,f){if(AN.on){anClock();anSt()}s1(v,a,f);if(!AN.on)return;if(AV.view)AV.clsOff=1;AV.view=v;AV.vt=0;AV.sc={};AV.pp++;AV.ig=performance.now()+1300;/* Bereichswechsel: Scroll springt kurz, erst danach messen */
 if(AV.on&&!AV.e){AV.e=1;anHit('e_'+v)}setTimeout(anScroll,1500)}}
{const h0=anHit;anHit=function(k,n){h0(k,n);if(!AN.on||!/^c_/.test(k))return;AV.act=1;
 if(AV.on&&!AV.cv&&/^c_(wa|tel|mail|anfrage|probefahrt|anfragerad|route|kontaktform)$/.test(k)){AV.cv=1;h0('cr_'+AV.src);h0('cd_'+AV.dv)}}}
/* ---------- Analyse 3 (Tiry 01.12.2026: „richtig ausführlich“): Termin-Formular, Kontakt wann/wo, Kampagnen-Erfolg, verweisende Seiten, Direktlinks, Technik.
   Weiter nur Tagessummen – keine Cookies, keine Kennung, keine IP, keine Inhalte aus Formularen (nur die angetippten Auswahl-Knöpfe). */
const anCl=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,24);
AV.u='';try{AV.u=anCl(new URLSearchParams(location.search).get('utm_source'))}catch(_){}
if(AN.on&&AV.on){
 try{const c=navigator.connection;anHit('net_'+(c&&c.effectiveType?anCl(c.effectiveType):'unbek'))}catch(_){}
 try{const m=navigator.deviceMemory;anHit('mem_'+(!m?'unbek':m<=2?'2':m<=4?'4':'8'))}catch(_){}
 try{const c=navigator.hardwareConcurrency;anHit('cpu_'+(!c?'unbek':c<=2?'2':c<=4?'4':c<=8?'8':'16'))}catch(_){}
 try{anHit('th_'+(matchMedia('(prefers-color-scheme: dark)').matches?'dunkel':'hell'))}catch(_){}
 try{const u=document.referrer?new URL(document.referrer):null;if(u&&u.host!==location.host)anHit('rf_'+u.hostname.toLowerCase().replace(/^www\./,'').replace(/[^a-z0-9.-]/g,'').replace(/[.-]/g,'_').slice(0,40))}catch(_){}
 if(/^#termin=/.test(location.hash))anHit('dl_termin');else if(/^#rad=/.test(location.hash))anHit('dl_rad');else if(location.hash.length>1)anHit('dl_bereich');
 if(AV.u)anHit('ud_'+AV.dv)}
/* Kontakt: Uhrzeit, Bereich, Zeit bis zum ersten Kontakt, Kampagne */
{const h1=anHit;anHit=function(k,n){const was=AV.cv;h1(k,n);if(!AN.on||!/^c_(wa|tel|mail|anfrage|probefahrt|anfragerad|route|kontaktform)$/.test(k))return;
 {const H=p2(Math.floor(berlin().m/60));h1('ch_'+H);if(/^c_(wa|probefahrt)$/.test(k))h1('cw_'+H);else if(/^c_(anfrage|kontaktform)$/.test(k))h1('cf_'+H)}if(AV.view)h1('ck_'+AV.view);
 if(AV.on&&!was&&AV.cv){anClock();const t=AV.sec;h1('tk_'+(t<30?'0':t<60?'1':t<180?'2':t<600?'3':'4'));if(AV.u)h1('cu_'+AV.u)}}}
/* Lesezeit je Kampagne */
{const t0=anTick;anTick=function(){const b=AV.sent;t0();if(AV.u&&AV.sent>b)anAdd('tu_'+AV.u,AV.sent-b)}}
/* Termin-Formular: begonnen → abgeschickt, mit Anliegen, Radart, Marke, Zeitwunsch (nur die Knöpfe, keine Texte) */
{let fs=0,ks=0;document.addEventListener('focusin',e=>{if(!AN.on||!e.target.closest)return;if(!fs&&e.target.closest('#tf')){fs=1;anHit('fs_termin')}if(!ks&&e.target.closest('#kf')){ks=1;anHit('fs_kontakt')}});
 document.addEventListener('click',e=>{if(!AN.on||fs||!e.target.closest||!e.target.closest('#tf button:not([type=submit])'))return;fs=1;anHit('fs_termin')},true);
 const tf=$('#tf');if(tf)tf.addEventListener('submit',()=>setTimeout(()=>{if(!AN.on||$('#tErr').textContent)return;
  const a=anCl(val('tArt'))||'ohne',r=anCl(val('tRad'))||'ohne';let m='';try{m=tMarke()}catch(_){}const ml=['gudereit','ktm','qio','stevens','vanraam','velodeville','victoria','isy','kalkhoff','cube'];m=anCl(m);
  anHit('fa_'+a);anHit('fr_'+r);anHit('fm_'+(!m?'ohne':ml.includes(m)?m:'andere'));{const n=tAnz();if(n)anHit('fn_'+(n==='1'?'1':n==='2'?'2':'3'))}},0));
 const kf=$('#kf');if(kf)kf.addEventListener('submit',()=>setTimeout(()=>{if(AN.on&&$('#kErr').style.color)anHit('c_kontaktform')},0))}
/* ---------- Analyse: auswerten ---------- */
async function anLoad(n){const c=AN.c[n];if(c&&Date.now()-c.t<60000)return c.d;if(!ADM.db)return null;const from=dPlus(heuteK(),-(2*n-1));let docs=null;
 try{const q=ADM.db.collection('stats');let s;try{s=await q.where(firebase.firestore.FieldPath.documentId(),'>=',from).get()}catch(_){s=await q.get()}docs=s.docs}catch(_){docs=null}
 if(!docs)return null;const D={};docs.forEach(x=>{if(x.id>=from)D[x.id]=x.data()});const d=Object.keys(D).length?D:null;AN.c[n]={t:Date.now(),d};return d}
const ANS={start:'Startseite',lager:'Lager / Räder',service:'Werkstatt & Service',marken:'Marken',isy:'i:SY Experte',treffen:'i:SY-Treffen',dreirad:'E-Dreiräder',kontakt:'Kontakt',impressum:'Impressum',datenschutz:'Datenschutz',warum:'Infos'};
const ANC={wa:'WhatsApp geöffnet',tel:'Anruf angetippt',mail:'E-Mail angetippt',anfrage:'Termin-Formular abgeschickt',kontaktform:'Kontakt-Formular abgeschickt',termin:'„Termin anfragen“ angetippt',probefahrt:'Probefahrt per WhatsApp',anfragerad:'Rad angefragt',route:'Route / Karte',finder:'E-Bike-Finder geöffnet',finderok:'Finder bis zum Ergebnis',merk:'Rad gemerkt',share:'Rad geteilt',rechner:'Dienstrad-Rechner',bewertung:'Google-Bewertung',social:'Instagram / Facebook'};
const ANR={direkt:'Direkt / Lesezeichen',google:'Google',bing:'Bing',suche:'Andere Suchmaschine',facebook:'Facebook',instagram:'Instagram',altseite:'Alte Homepage',andere:'Andere Webseiten'};
const ANSH={wa:'WhatsApp',mail:'E-Mail',sms:'SMS',fb:'Facebook',tg:'Telegram',x:'X',link:'Link kopiert',mehr:'Weitere Apps'};
const MN=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const anTr=(a,c)=>{if(!c)return a?' <em class="antd up" title="vorher 0">neu</em>':'';const p=Math.round((a-c)/c*100);return ' <em class="antd '+(p>0?'up':p<0?'dn':'')+'" title="vorher '+c+'">'+(p>0?'▲':p<0?'▼':'±')+'</em>'};
function anCsv(){const L=AN.last;if(!L){admToast('Noch keine Zahlen zum Speichern.');return}const F=['bs','pv','t_n','t_s','eng','d0','d1','d2','d3','d4','d5','pp1','pp2','pp3','pp6','sc_25','sc_50','sc_75','sc_100','lcp_g','lcp_m','lcp_s','cls_g','cls_m','cls_s','err','c_wa','c_tel','c_mail','c_anfrage','c_probefahrt','c_anfragerad','c_route','c_finder','c_merk','c_share','dv_handy','dv_tablet','dv_pc','fs_termin','c_kontaktform','fs_kontakt','dl_termin','dl_rad'];
 const H=['Tag','Besuche','Seitenaufrufe','Besuche gemessen','Aktive Sekunden','Interessierte Besuche','unter 10 s','10-30 s','30-60 s','1-3 min','3-10 min','über 10 min','1 Bereich','2 Bereiche','3-5 Bereiche','6+ Bereiche','Scroll 25 %','Scroll 50 %','Scroll 75 %','Scroll 100 %','Ladezeit gut','Ladezeit mittel','Ladezeit schlecht','CLS gut','CLS mittel','CLS schlecht','Skript-Fehler','WhatsApp','Anrufe','E-Mail','Termin-Formular','Probefahrt','Rad angefragt','Route','E-Bike-Finder','Gemerkt','Geteilt','Handy','Tablet','PC','Termin-Formular begonnen','Kontakt-Formular abgeschickt','Kontakt-Formular begonnen','Termin-Direktlink','Rad-Direktlink'];
 const csv='\ufeff'+[H.join(';')].concat(L.cur.map(k=>[k.slice(8,10)+'.'+k.slice(5,7)+'.'+k.slice(0,4)].concat(F.map(f=>(L.D[k]||{})[f]||0)).join(';'))).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='homepage-besucher-'+heuteK()+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
/* ---------- Analyse 2: Auswertung (Tiry 30.11.2026) ---------- */
const ANT={d0:'unter 10 Sekunden',d1:'10 – 30 Sekunden',d2:'30 – 60 Sekunden',d3:'1 – 3 Minuten',d4:'3 – 10 Minuten',d5:'über 10 Minuten'};
const ANPP={pp1:'1 Bereich',pp2:'2 Bereiche',pp3:'3 – 5 Bereiche',pp6:'6 und mehr'};
const ANBR={chrome:'Chrome',safari:'Safari',samsung:'Samsung Internet',edge:'Edge',firefox:'Firefox',opera:'Opera',inapp:'In-App (Instagram, Facebook, WhatsApp)',andere:'Andere'};
const ANOS={android:'Android',ios:'iPhone / iPad',windows:'Windows',mac:'Mac',linux:'Linux / Chromebook',andere:'Andere'};
const ANLA={de:'Deutsch',en:'Englisch',fr:'Französisch',nl:'Niederländisch',it:'Italienisch',pl:'Polnisch',tr:'Türkisch',ru:'Russisch',es:'Spanisch',andere:'Andere'};
Object.assign(ANR,{ki:'KI-Suche (ChatGPT, Perplexity …)',youtube:'YouTube',whatsapp:'WhatsApp'});
const anDur=s=>s==null||!isFinite(s)?'–':s<60?Math.round(s)+' s':Math.floor(s/60)+':'+p2(Math.round(s%60))+' min';
/* Balken mit eigener Anzeige (Zeit, Quote), feste Reihenfolge möglich */
function anRb(E,fmt,c1,c2,sort){E=E.filter(e=>e[1]!=null&&isFinite(e[1]));if(sort)E.sort((a,c)=>c[1]-a[1]);if(!E.length||!E.some(e=>e[1]>0))return '<p class="admnote">Noch keine Daten – die Messung läuft seit dem 30.11.2026.</p>';const mx=Math.max(...E.map(e=>e[1]))||1;
 return '<div class="anbl anw">'+E.map(([l,v,sub])=>'<div class="anb"><span title="'+esc(l)+'">'+esc(l)+'</span><i style="--c1:'+c1+';--c2:'+c2+'"><s style="--w:'+(v/mx*100).toFixed(1)+'%"></s></i><b>'+fmt(v)+(sub?'<small>'+sub+'</small>':'')+'</b></div>').join('')+'</div>'}
/* Wochentag × Uhrzeit aus den vorhandenen Stunden-Zählern */
function anHeat(cur,D){const G=[1,2,3,4,5,6,0].map(()=>new Array(24).fill(0));let mx=0;
 cur.forEach(k=>{const x=D[k];if(!x)return;const wd=new Date(k+'T12:00:00Z').getUTCDay(),r=G[(wd+6)%7];for(let h=0;h<24;h++){const v=x['h_'+p2(h)]||0;r[h]+=v;if(r[h]>mx)mx=r[h]}});
 if(!mx)return '<p class="admnote">Noch keine Daten.</p>';const H=[];for(let h=6;h<24;h++)H.push(h);
 return '<div class="anhm" style="--n:'+H.length+'"><span></span>'+H.map(h=>'<em>'+(h%3?'':h)+'</em>').join('')+
  [1,2,3,4,5,6,0].map((d,ri)=>'<span>'+DN[d].slice(0,2)+'</span>'+H.map(h=>{const v=G[ri][h];return '<i style="--a:'+(v?(.12+.88*v/mx).toFixed(2):0)+'" title="'+DN[d]+', '+h+'–'+(h+1)+' Uhr: '+v+' Besuche"></i>'}).join('')).join('')+'</div>'+
  '<p class="admnote" style="margin-top:8px">Je dunkler, desto mehr Besuche (Wochentag × Uhrzeit, 6–24 Uhr). Tipp: Social-Media-Beiträge kurz vor den dunklen Feldern posten.</p>'}
/* alle neuen Zahlen eines Zeitraums */
function anX(cur,prv,D,sum,agg){const T=ks=>ks.filter(k=>(D[k]||{}).t_n),cT=T(cur),pT=T(prv);
 /* Korrektur (Tiry 01.12.2026): An Tagen, an denen die Zeitmessung erst später startete (30.11. ab 16:25), werden Nenner wie Besuche je Herkunft/Gerät/Bereich
    auf den gemessenen Teil umgerechnet (Anteil t_n/bs) – sonst wären Zeiten und Quoten zu klein. Volle Tage: Faktor 1. */
 const fac=k=>{const x=D[k]||{};return x.bs&&x.t_n<x.bs*.9?x.t_n/x.bs:1};
 const aggF=(ks,pre)=>{const o={};ks.forEach(k=>{const x=D[k]||{},f=fac(k);for(const q in x)if(q.startsWith(pre)&&typeof x[q]==='number')o[q.slice(pre.length)]=(o[q.slice(pre.length)]||0)+x[q]*f});return o};
 const sumF=(ks,f)=>ks.reduce((s,k)=>s+((D[k]||{})[f]||0)*fac(k),0);
 const avg=ks=>{const n=sum(ks,'t_n');return n?sum(ks,'t_s')/n:null},a1=avg(cT),a0=avg(pT);
 const rate=(ks,f)=>{const n=sum(ks,'t_n');return n?sum(ks,f)/n:null},e1=rate(cT,'eng'),e0=rate(pT,'eng');
 const bk=agg(cT,'d'),bn=['d0','d1','d2','d3','d4','d5'].map(k=>[k,bk[k.slice(1)]||0]);const bt=bn.reduce((s,x)=>s+x[1],0);let med=null;if(bt){let c=0;for(const [k,v] of bn){c+=v;if(c>=bt/2){med=k;break}}}
 return {aggF,sumF,cT,pT,a1,a0,e1,e0,bn,bt,med,tot:sum(cT,'t_s'),pv:sum(cT,'pv'),bs:sum(cT,'bs'),n:sum(cT,'t_n')}}
function anMore(cur,prv,D,sum,agg,bars,X){const {cT,pT,bn,bt,aggF,sumF}=X,pc=(a,b)=>b?Math.round(a/b*100)+' %':'–';
 const sO=aggF(cT,'s_'),stO=agg(cT,'st_'),secT=Object.keys(stO).map(k=>[ANS[k]||k,sO[k]?stO[k]/sO[k]:null,Math.round(sO[k]||0)+' Aufrufe']);
 const rO=aggF(cT,'r_'),tsO=agg(cT,'ts_'),crO=agg(cT,'cr_'),dvO=aggF(cT,'dv_'),tdO=agg(cT,'td_'),cdO=agg(cT,'cd_');
 const srcT=Object.keys(rO).map(k=>[ANR[k]||k,rO[k]?(tsO[k]||0)/rO[k]:null,Math.round(rO[k])+' Besuche']);
 const srcC=Object.keys(rO).filter(k=>rO[k]>=3).map(k=>[ANR[k]||k,(crO[k]||0)/rO[k]*100,(crO[k]||0)+' von '+Math.round(rO[k])]);
 const dvT=['handy','tablet','pc'].filter(k=>dvO[k]).map(k=>[{handy:'Handy',tablet:'Tablet',pc:'PC / Laptop'}[k],(tdO[k]||0)/dvO[k],Math.round(dvO[k])+' Besuche']);
 const dvC=['handy','tablet','pc'].filter(k=>dvO[k]).map(k=>[{handy:'Handy',tablet:'Tablet',pc:'PC / Laptop'}[k],(cdO[k]||0)/dvO[k]*100,(cdO[k]||0)+' Kontakte']);
 const pv=sumF(cT,'pv'),scr=[25,50,75,100].map(q=>[q===100?'bis ganz unten':'mind. '+q+' % der Seite',pv?sum(cT,'sc_'+q)/pv*100:null]);
 const sbO=agg(cT,'sb_'),sbT=Object.keys(sO).filter(k=>sO[k]>=3).map(k=>[ANS[k]||k,(sbO[k]||0)/sO[k]*100,(sbO[k]||0)+' von '+Math.round(sO[k])]);
 const ppO=agg(cT,'pp'),ppT=['1','2','3','6'].map(k=>[ANPP['pp'+k],ppO[k]||0]),ppt=ppT.reduce((s,x)=>s+x[1],0);
 const xO=agg(cT,'x_'),eO=agg(cT,'e_'),xR=Object.keys(xO).filter(k=>sO[k]>=3).map(k=>[ANS[k]||k,Math.min(100,(xO[k]||0)/sO[k]*100),(xO[k]||0)+' Ausstiege']);
 const vit=(p)=>{const g=sum(cT,p+'_g'),m=sum(cT,p+'_m'),s=sum(cT,p+'_s'),t=g+m+s;return {g,m,s,t}},L=vit('lcp'),C=vit('cls'),er=sum(cT,'err');
 const vu=o=>o.t<20?'<span class="anv w">Noch zu wenige Messungen ('+o.t+')</span>':o.g/o.t>=.75?'<span class="anv ok">✓ Bestanden</span>':'<span class="anv no">⚠ Handeln nötig</span>';
 const vbar=(o,lab)=>o.t?'<div class="anvt"><b>'+lab+vu(o)+'</b><div class="anvb"><i class="g" style="--w:'+(o.g/o.t*100)+'%" title="gut: '+o.g+'"></i><i class="m" style="--w:'+(o.m/o.t*100)+'%" title="mittel: '+o.m+'"></i><i class="s" style="--w:'+(o.s/o.t*100)+'%" title="langsam: '+o.s+'"></i></div><small>'+Math.round(o.g/o.t*100)+' % gut · '+Math.round(o.m/o.t*100)+' % mittel · '+Math.round(o.s/o.t*100)+' % schlecht</small></div>':'';
 const noD='<p class="admnote">Noch keine Daten – die Messung läuft seit dem 30.11.2026.</p>';
 const h4=(t,s)=>'<h4>'+t+'</h4>'+(s?'<p class="admnote ansub">'+s+'</p>':'');
 /* Grundlage offen zeigen (Tiry 01.12.2026): Zeit, Scrolltiefe, Ladezeit & Co. werden erst seit 30.11.2026 16:25 Uhr gemessen – vorher nur Besuche/Klicks */
 const nT=sum(cT,'t_n'),nB=sum(cur,'bs'),basis=nB&&nT<nB*.9?'<div class="acard anbasis" style="margin-top:16px;border-left:4px solid #FB923C"><p class="admnote" style="margin:0"><b>Grundlage der folgenden Karten: '+nT.toLocaleString('de-DE')+' von '+nB.toLocaleString('de-DE')+' Besuchen.</b> Verweildauer, Scrolltiefe, Ein-/Ausstieg, Ladezeit, Technik und Kampagnen messen wir erst seit <b>30.11.2026, 16:25 Uhr</b>. Besuche davor (z. B. der Newsletter-Ansturm am Vormittag) zählen oben bei Besuchen und Klicks, haben aber keine Zeitmessung. Quoten und Durchschnitte rechnen wir für den 30.11. auf den gemessenen Teil um, damit sie nicht zu klein ausfallen.</p></div>':'';
 return basis+'<section class="acard" style="margin-top:16px">'+h4('Wie lange bleiben die Besucher?','nur sichtbare Zeit, wie „aktive Zeit“ bei Google · '+bt.toLocaleString('de-DE')+' Besuche mit Zeitmessung')+
   (bt?anRb(bn.map(([k,v])=>[ANT[k],v,pc(v,bt)]),v=>v.toLocaleString('de-DE'),'#FF5A6E','#C8102E'):noD)+'</section>'+
  '<div class="agrid2" style="margin-top:16px">'+
  '<section class="acard">'+h4('Ø Zeit je Bereich','je Aufruf')+anRb(secT,anDur,'#F5B83D','#B87333',1)+'</section>'+
  '<section class="acard">'+h4('Ø Verweildauer je Herkunft')+anRb(srcT,anDur,'#22D3EE','#2563EB',1)+'</section>'+
  '<section class="acard">'+h4('Welche Herkunft bringt Kunden?','Besuche mit Anruf, WhatsApp, Mail, Anfrage oder Route')+anRb(srcC,v=>v.toLocaleString('de-DE',{maximumFractionDigits:1})+' %','#34D399','#0D9488',1)+'</section>'+
  '<section class="acard">'+h4('Handy, Tablet oder PC im Vergleich')+anRb(dvT,anDur,'#A78BFA','#7C3AED',0)+'<h4 style="margin-top:14px">Kontakt-Quote je Gerät</h4>'+anRb(dvC,v=>v.toLocaleString('de-DE',{maximumFractionDigits:1})+' %','#34D399','#0D9488',0)+'</section>'+
  '<section class="acard">'+h4('Wo steigen die Besucher ein?')+bars(eO,k=>ANS[k]||k,10,'#FF5A6E','#B87333',agg(pT,'e_'))+'</section>'+
  '<section class="acard">'+h4('Wo verlassen sie die Seite?','Anteil der Aufrufe, nach denen Schluss war')+anRb(xR,v=>Math.round(v)+' %','#FB923C','#C8102E',1)+'</section>'+
  '<section class="acard">'+h4('Wie viele Bereiche pro Besuch?')+(ppt?anRb(ppT.map(([l,v])=>[l,v,pc(v,ppt)]),v=>v.toLocaleString('de-DE'),'#F472B6','#7C3AED',0):noD)+'</section>'+
  '<section class="acard">'+h4('Wie weit wird gescrollt?','Anteil aller Aufrufe')+anRb(scr,v=>Math.round(v)+' %','#60A5FA','#2563EB',0)+'<h4 style="margin-top:14px">Bis ganz unten gelesen – je Bereich</h4>'+anRb(sbT,v=>Math.round(v)+' %','#60A5FA','#7C3AED',1)+'</section>'+
  '</div>'+
  '<section class="acard" style="margin-top:16px"><h4>Wann ist am meisten los?</h4>'+anHeat(cur,D)+'</section>'+
  '<div class="agrid2" style="margin-top:16px">'+
  '<section class="acard">'+h4('Browser')+bars(agg(cT,'br_'),k=>ANBR[k]||k,8,'#F5B83D','#EA580C')+'</section>'+
  '<section class="acard">'+h4('Betriebssystem')+bars(agg(cT,'os_'),k=>ANOS[k]||k,6,'#22D3EE','#0D9488')+'</section>'+
  '<section class="acard">'+h4('Sprache der Besucher','Browser-Einstellung')+bars(agg(cT,'la_'),k=>ANLA[k]||k,8,'#A78BFA','#DB2777')+'</section>'+
  '<section class="acard">'+h4('Ladezeit & Stabilität','echte Besucher · Google-Maßstab: bestanden, wenn mind. 75 % der Besuche „gut“ sind')+(L.t||C.t?anVerdikt(L,C)+vbar(L,'Ladezeit (LCP: gut ≤ 2,5 s, schlecht > 4 s)')+vbar(C,'Ruhiges Bild beim Laden (CLS: gut ≤ 0,1)'):noD)+
   '<div id="anTempo" class="antw"></div><p class="admnote" style="margin-top:10px">'+(er?'<b style="color:#B00D29">'+er+' Skript-Fehler</b> bei Besuchern im Zeitraum – Claude im Admin kann das prüfen.':'Keine Skript-Fehler bei Besuchern im Zeitraum.')+'</p></section>'+
  '</div>'+
  anMore3(cur,cT,D,sum,agg,bars,X)+
  '<section class="acard" style="margin-top:16px">'+h4('Kampagnen & QR-Codes','z. B. Flyer, Aufkleber, Newsletter, Anzeige – Besuche, Kontakte und Lesezeit je Kampagne')+anKamp(cur,agg,pT)+
   '<div class="anutm"><label>Name der Kampagne<input id="anUtmN" maxlength="24" placeholder="z. B. flyerwinter" autocomplete="off"></label><label>Ziel<select id="anUtmZ">'+[['','Startseite'],['service/','Service'],['lager/','Auf Lager'],['hersteller/','Marken'],['isy-experte/','i:SY Experte'],['e-dreiraeder/','E-Dreiräder'],['kontakt/','Kontakt']].map(([v,l])=>'<option value="'+v+'">'+l+'</option>').join('')+'</select></label><button type="button" class="apill" data-anutm>Link kopieren</button><code id="anUtmL">Erst einen Namen eingeben</code></div>'+
   '<p class="admnote">Diesen Link auf Flyer, QR-Code oder in den Newsletter setzen – dann steht hier, wie viele Besucher darüber kamen.</p></section>'+
  '<section class="acard" style="margin-top:16px"><h4>Was wir bewusst nicht messen</h4><p class="admnote">Wiederkehrende Besucher, Wohnort/Stadt, einzelne Besuchsverläufe und „gerade online“ bräuchten Cookies, eine Kennung oder die IP-Adresse. Das lassen wir weg – dafür braucht die Homepage keinen Cookie-Hinweis. Zeiten vor dem 30.11.2026 haben nur die alten Zahlen (Besuche, Bereiche, Klicks, Herkunft, Gerät, Uhrzeit).</p></section>'}
/* ---------- Analyse 3: Auswertung (Tiry 01.12.2026) ---------- */
const ANFA={inspektion:'Inspektion',reparatur:'Reparatur',probefahrt:'Probefahrt',verfgbarkeit:'Verfügbarkeit',ohne:'nicht gewählt'};
const ANFR={ebike:'E-Bike',edreirad:'E-Dreirad',fahrrad:'Fahrrad',zubehr:'Zubehör',ohne:'nicht gewählt'};
const ANFM={gudereit:'Gudereit',ktm:'KTM',qio:'QiO',stevens:'Stevens',vanraam:'Van Raam',velodeville:'Velo de Ville',victoria:'Victoria',isy:'i:SY',kalkhoff:'Kalkhoff',cube:'Cube',andere:'andere Marke',ohne:'keine Angabe'};
const ANFZ={vormittag:'Vormittag',nachmittag:'Nachmittag',egal:'egal'};
const ANTK={0:'unter 30 Sekunden',1:'30 – 60 Sekunden',2:'1 – 3 Minuten',3:'3 – 10 Minuten',4:'über 10 Minuten'};
const ANNET={'4g':'4G / WLAN schnell','3g':'3G (langsam)','2g':'2G (sehr langsam)',slow2g:'sehr langsames Netz',unbek:'unbekannt (iPhone, Firefox)'};
const ANMEM={2:'bis 2 GB (schwach)',4:'4 GB',8:'8 GB und mehr',unbek:'unbekannt (iPhone, Firefox)'};
const ANCPU={2:'1–2 Kerne (schwach)',4:'3–4 Kerne',8:'5–8 Kerne',16:'mehr als 8 Kerne',unbek:'unbekannt'};
const ANDL={termin:'Termin-Link (#termin=…)',rad:'Rad-Link (#rad=…)',bereich:'Bereichs-Link (z. B. #service)'};
function anKamp(cur,agg,pT){const u=agg(cur,'u_'),c=agg(cur,'cu_'),t=agg(cur,'tu_'),u0=agg(pT||[],'u_'),K=Object.keys(u).filter(k=>u[k]>0).sort((a,b)=>u[b]-u[a]).slice(0,15);
 if(!K.length)return '<p class="admnote">Noch keine Kampagnen-Besuche im Zeitraum. Unten einen Link erstellen und im Newsletter, auf Flyern oder QR-Codes verwenden.</p>';
 return '<div class="antb"><div class="antr anth"><span>Kampagne</span><span>Besuche</span><span>Kontakte</span><span>Ø Zeit</span></div>'+K.map(k=>'<div class="antr"><span><b>'+esc(k)+'</b>'+(u0[k]!=null?anTr(u[k],u0[k]||0):'')+'</span><span>'+u[k]+'</span><span>'+(c[k]||0)+' <small>('+Math.round((c[k]||0)/u[k]*100)+' %)</small></span><span>'+anDur((t[k]||0)/u[k])+'</span></div>').join('')+'</div>'+
  '<p class="admnote" style="margin-top:8px">Kontakte = Besuche mit Anruf, WhatsApp, Mail, Anfrage oder Route (ab 01.12.2026 gezählt). Ø Zeit = aktive Lesezeit je Besuch.</p>'}
/* Anfragen nach Uhrzeit: WhatsApp / Formular getrennt (Tiry 03.12.2026, gezählt ab 03.12.2026) */
function anAnfH(w,f,noD){const t=o=>Object.values(o).reduce((s,v)=>s+v,0),tw=t(w),tf=t(f);if(!tw&&!tf)return '<section class="acard"><h4>Um wie viel Uhr kommen Anfragen rein?</h4><p class="admnote ansub">WhatsApp und Formular getrennt</p><p class="admnote">Wird seit 03.12.2026 gemessen – erste Zahlen kommen mit den nächsten Anfragen.</p></section>';
 const mx=Math.max(1,...Object.values(w),...Object.values(f)),top=o=>{const k=Object.keys(o).filter(h=>o[h]>0).sort((a,b)=>o[b]-o[a]||a-b)[0];return k?(+k)+'–'+(+k+1)+' Uhr':'–'},
 row=(o,c,lab,n)=>'<div class="anah"><div class="anahk"><b>'+lab+'</b><span>'+n.toLocaleString('de-DE')+' · meist '+top(o)+'</span></div><div class="anhr '+c+'">'+Array.from({length:24},(_,i)=>{const v=o[p2(i)]||0;return '<i class="'+(v?'':'z')+'" style="--h:'+(v/mx*100).toFixed(1)+'%" title="'+i+'–'+(i+1)+' Uhr: '+v+' '+lab+'"></i>'}).join('')+'</div></div>',
 ax='<div class="anhx">'+Array.from({length:24},(_,i)=>'<span>'+(i%3?'':i)+'</span>').join('')+'</div>',
 lst=Array.from({length:24},(_,i)=>p2(i)).filter(h=>(w[h]||0)+(f[h]||0)).map(h=>'<div class="antr"><span>'+(+h)+'–'+(+h+1)+' Uhr</span><span>'+(w[h]||0)+'</span><span>'+(f[h]||0)+'</span><span>'+((w[h]||0)+(f[h]||0))+'</span></div>').join('');
 return '<section class="acard" style="margin-top:16px"><h4>Um wie viel Uhr kommen Anfragen rein?</h4><p class="admnote ansub">WhatsApp geöffnet (auch „Probefahrt per WhatsApp“) und Formular abgeschickt (Termin- und Kontakt-Formular), nach Uhrzeit</p>'+
  row(w,'anwa','WhatsApp',tw)+row(f,'anfo','Formular',tf)+ax+
  '<div class="antb an4" style="margin-top:14px"><div class="antr anth"><span>Uhrzeit</span><span>WhatsApp</span><span>Formular</span><span>Zusammen</span></div>'+lst+'</div>'+
  '<p class="admnote" style="margin-top:8px">Gezählt ab 03.12.2026, deutsche Uhrzeit. Ohne Namen oder Inhalte – nur die Stunde.</p></section>'}
function anMore3(cur,cT,D,sum,agg,bars,X){
 const noD3='<p class="admnote">Wird seit 01.12.2026 gemessen – erste Zahlen kommen mit den nächsten Besuchen.</p>',has=o=>Object.values(o).some(v=>v>0);
 const B3=(o,lab,lim,c1,c2)=>has(o)?bars(o,lab,lim,c1,c2):noD3,tot=o=>Object.values(o).reduce((s,v)=>s+v,0),pc=(a,b)=>b?Math.round(a/b*100)+' %':'–';
 /* Termin-Formular */
 const fs=sum(cur,'fs_termin'),fa=sum(cur,'c_anfrage'),ks=sum(cur,'fs_kontakt'),ka=sum(cur,'c_kontaktform');
 const form=fs||ka?'<div class="anfun"><div><b>'+fs+'</b><small>Termin-Formular begonnen</small></div><div><b>'+fa+'</b><small>abgeschickt</small></div><div><b>'+pc(Math.min(fa,fs),fs)+'</b><small>Abschluss-Quote</small></div><div><b>'+Math.max(0,fs-fa)+'</b><small>abgebrochen</small></div></div>'+
  (ks?'<p class="admnote" style="margin-top:8px">Kontakt-Formular: '+ks+'× begonnen, '+ka+'× abgeschickt ('+pc(Math.min(ka,ks),ks)+').</p>':''):noD3;
 /* Öffnungszeiten (aus den Stunden-Zählern + eingestellten Zeiten inkl. Feiertage/Ausnahmen; Stunde zählt als offen, wenn mind. 30 Min. geöffnet) */
 let op=0,cl=0,cop=0,ccl=0;cur.forEach(k=>{const x=D[k];if(!x)return;const [y,mo,d]=k.split('-').map(Number),S=slotsAt(y,mo,d,new Date(k+'T12:00:00Z').getUTCDay())||[];
  for(let h=0;h<24;h++){const ov=S.reduce((s,[a,e])=>s+Math.max(0,Math.min(e,h*60+60)-Math.max(a,h*60)),0)>=30,v=x['h_'+p2(h)]||0,c=x['ch_'+p2(h)]||0;if(ov){op+=v;cop+=c}else{cl+=v;ccl+=c}}});
 const oz=op+cl?'<div class="anfun"><div><b>'+pc(op,op+cl)+'</b><small>Besuche, während der Laden offen ist</small></div><div><b>'+pc(cl,op+cl)+'</b><small>Besuche, wenn der Laden zu ist</small></div>'+(cop+ccl?'<div><b>'+pc(ccl,cop+ccl)+'</b><small>der Kontakte außerhalb der Öffnungszeiten</small></div>':'')+'</div><p class="admnote" style="margin-top:8px">'+(cl>op?'Die meisten Besucher kommen, wenn der Laden <b>geschlossen</b> ist – WhatsApp und Termin-Formular sind dann der einzige Weg zu uns.':'Die meisten Besucher kommen während der Öffnungszeiten – Anrufe werden dann direkt angenommen.')+' (berechnet mit den eingestellten Öffnungszeiten, Feiertagen und Ausnahmen)</p>':'<p class="admnote">Noch keine Daten.</p>';
 /* Werktag gegen Wochenende */
 let wk=[0,0],we=[0,0];cur.forEach(k=>{const x=D[k];if(!x)return;const w=new Date(k+'T12:00:00Z').getUTCDay();(w===0||w===6?we:wk)[0]+=x.bs||0;(w===0||w===6?we:wk)[1]++});
 const wkH=wk[1]||we[1]?'<div class="anfun"><div><b>'+(wk[1]?(wk[0]/wk[1]).toLocaleString('de-DE',{maximumFractionDigits:1}):'–')+'</b><small>Ø Besuche je Werktag</small></div><div><b>'+(we[1]?(we[0]/we[1]).toLocaleString('de-DE',{maximumFractionDigits:1}):'–')+'</b><small>Ø Besuche je Wochenend-Tag</small></div></div>':'';
 /* Marken-Interesse aus den angesehenen Rädern */
 const bO=agg(cur,'b_'),mk={};Object.keys(bO).forEach(k=>{const m=(LG.M||[]).find(x=>rk(x).replace(/[^a-z0-9_]/g,'_')===k);const n=m?m.marke:'nicht mehr im Bestand';mk[n]=(mk[n]||0)+bO[k]});
 /* Kontakt: wann, wo, wie schnell */
 const ch=agg(cur,'ch_'),chE=Object.keys(ch).sort().map(h=>[(+h)+'–'+(+h+1)+' Uhr',ch[h],ch[h]+' Kontakte']);
 const ck=agg(cur,'ck_'),tk=agg(cur,'tk_'),tkT=tot(tk);
 /* Technik */
 const net=agg(cT,'net_'),mem=agg(cT,'mem_'),cpu=agg(cT,'cpu_'),th=agg(cT,'th_'),rf=agg(cur,'rf_'),dl=agg(cur,'dl_'),ud=agg(cur,'ud_');
 const weak=(mem['2']||0)+(cpu['2']||0)?'<p class="admnote" style="margin-top:8px">'+(mem['2']||0)+' Besuche mit schwachem Speicher – die Homepage drosselt Effekte dort automatisch.</p>':'';
 return '<h3 class="anh3" style="margin:28px 0 4px;font-size:18px">Noch genauer hingeschaut</h3><p class="admnote" style="margin:0 0 4px">Formular, Kontakt-Zeitpunkt, Öffnungszeiten, Marken, Technik und Verweis-Seiten. Alles ohne Cookies, nur Tagessummen.</p>'+
  '<section class="acard" style="margin-top:16px">'+'<h4>Termin-Formular: begonnen → abgeschickt</h4>'+form+'</section>'+
  '<div class="agrid2" style="margin-top:16px">'+
  '<section class="acard"><h4>Anliegen im Termin-Formular</h4>'+B3(agg(cur,'fa_'),k=>ANFA[k]||k,8,'#FF5A6E','#C8102E')+'</section>'+
  '<section class="acard"><h4>Welche Marke bringen die Kunden?</h4>'+B3(agg(cur,'fm_'),k=>ANFM[k]||k,12,'#F5B83D','#B87333')+'</section>'+
  '<section class="acard"><h4>Wie viele Räder pro Werkstatt-Anfrage?</h4>'+B3(agg(cur,'fn_'),k=>({1:'1 Rad',2:'2 Räder',3:'3 oder mehr'})[k]||k,3,'#FB923C','#C8102E')+'</section>'+
  '<section class="acard"><h4>Rad-Art im Formular</h4>'+B3(agg(cur,'fr_'),k=>ANFR[k]||k,6,'#22D3EE','#2563EB')+'<h4 style="margin-top:14px">Wunsch-Tageszeit</h4>'+B3(agg(cur,'fz_'),k=>ANFZ[k]||k,4,'#A78BFA','#7C3AED')+'</section>'+
  '<section class="acard"><h4>Interesse je Marke</h4><p class="admnote ansub">aus den geöffneten Rädern im Lager</p>'+(has(mk)?bars(mk,k=>k,12,'#B87333','#C8102E'):'<p class="admnote">Noch keine Daten.</p>')+'</section>'+
  '</div>'+
  '<section class="acard" style="margin-top:16px"><h4>Öffnungszeiten und Besuche</h4>'+oz+wkH+'</section>'+
  '<div class="agrid2" style="margin-top:16px">'+
  anAnfH(agg(cur,'cw_'),agg(cur,'cf_'),noD3)+
  '<section class="acard"><h4>Wann melden sich Kunden?</h4><p class="admnote ansub">Kontakt-Klicks nach Uhrzeit</p>'+(chE.length?anRb(chE,v=>v.toLocaleString('de-DE'),'#34D399','#0D9488',0):noD3)+'</section>'+
  '<section class="acard"><h4>Wo melden sich Kunden?</h4><p class="admnote ansub">Bereich, in dem der Kontakt angetippt wurde</p>'+B3(ck,k=>ANS[k]||k,10,'#34D399','#0D9488')+
   '<h4 style="margin-top:14px">Wie schnell?</h4><p class="admnote ansub">Zeit bis zum ersten Kontakt im Besuch</p>'+(tkT?anRb(['0','1','2','3','4'].map(k=>[ANTK[k],tk[k]||0,pc(tk[k]||0,tkT)]),v=>v.toLocaleString('de-DE'),'#22D3EE','#0D9488',0):noD3)+'</section>'+
  '<section class="acard"><h4>Von welchen Webseiten?</h4><p class="admnote ansub">verweisende Adressen (nur die Domain)</p>'+B3(rf,k=>k.replace(/_/g,'.'),12,'#60A5FA','#2563EB')+'</section>'+
  '<section class="acard"><h4>Direktlinks aus Newsletter & Co.</h4>'+B3(dl,k=>ANDL[k]||k,4,'#FB923C','#C8102E')+'<h4 style="margin-top:14px">Kampagnen-Besuche nach Gerät</h4>'+B3(ud,k=>({handy:'Handy',tablet:'Tablet',pc:'PC / Laptop'})[k]||k,3,'#F472B6','#7C3AED')+'</section>'+
  '<section class="acard"><h4>Internet der Besucher</h4>'+B3(net,k=>ANNET[k]||k,5,'#22D3EE','#2563EB')+'<h4 style="margin-top:14px">Hell- oder Dunkel-Modus</h4>'+B3(th,k=>k==='dunkel'?'Dunkel-Modus':'Hell-Modus',2,'#475569','#0F172A')+'</section>'+
  '<section class="acard"><h4>Wie stark sind die Geräte?</h4><p class="admnote ansub">Arbeitsspeicher</p>'+B3(mem,k=>ANMEM[k]||k,4,'#A78BFA','#7C3AED')+'<h4 style="margin-top:14px">Prozessor</h4>'+B3(cpu,k=>ANCPU[k]||k,5,'#F5B83D','#EA580C')+weak+'</section>'+
  '</div>'}
function anUtmUpd(){const n=$('#anUtmN'),z=$('#anUtmZ'),l=$('#anUtmL');if(!n||!l)return '';const c=n.value.toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,24);const u=c?'https://www.velo-center.de/'+(z?z.value:'')+'?utm_source='+c:'';l.textContent=u||'Erst einen Namen eingeben';return u}
document.addEventListener('input',e=>{if(e.target&&(e.target.id==='anUtmN'))anUtmUpd()});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='anUtmZ')anUtmUpd()});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-anutm]');if(!b)return;const u=anUtmUpd();if(!u){admToast('Bitte zuerst einen Namen eingeben.');return}copy(u,b)});
/* Urteil Ladezeit/Stabilität + Tempo-Wächter-Bericht (Tiry 30.11.2026) */
function anVerdikt(L,C){const ok=o=>o.t>=20&&o.g/o.t>=.75,bad=o=>o.t>=20&&o.g/o.t<.75;
 if(bad(L)||bad(C))return '<div class="anvd no"><b>⚠ Handeln nötig</b><span>'+(bad(L)?'Zu viele Besuche laden langsam. ':'')+(bad(C)?'Beim Laden springt zu oft etwas. ':'')+'Der Tempo-Wächter sucht jede Woche automatisch eine Lösung (siehe unten).</span></div>';
 if(ok(L)&&ok(C))return '<div class="anvd ok"><b>✓ Gut – Google-Prüfung bestanden</b><span>Ladezeit: '+Math.round(L.g/L.t*100)+' % gut, ruhiges Bild: '+Math.round(C.g/C.t*100)+' % gut (nötig sind 75 %).</span></div>';
 return '<div class="anvd w"><b>Noch kein Urteil</b><span>Für ein sicheres Ergebnis braucht es mind. 20 Messungen im Zeitraum.</span></div>'}
async function anTempo(){const el=$('#anTempo');if(!el)return;let j=null;try{const r=await fetch('tempo.json?t='+Date.now(),{cache:'no-store'});if(r.ok)j=await r.json()}catch(_){}
 if(!$('#anTempo'))return;if(!j){el.innerHTML='<p class="admnote"><b>Tempo-Wächter:</b> prüft jeden Montag früh automatisch – noch kein Bericht.</p>';return}
 const d=new Date(j.ts).toLocaleString('de-DE',{timeZone:'Europe/Berlin',dateStyle:'short',timeStyle:'short'});
 el.innerHTML='<p class="admnote"><b>Tempo-Wächter</b> · zuletzt '+esc(d)+': '+esc(j.urteil||'')+'</p>'+(j.massnahme?'<p class="admnote">'+esc(j.massnahme)+'</p>':'')+
  (j.labor?'<p class="admnote">Labortest (strenges Handy-Netz): '+Object.entries(j.labor).map(([k,v])=>esc(ANS[k]||k)+' '+(v.lcp/1000).toLocaleString('de-DE',{maximumFractionDigits:1})+' s').join(' · ')+'</p>':'')}
async function admAnalyse(b){const n=AN.n;b.innerHTML='<div class="anbar">'+[1,7,30,90,365].map(d=>'<button type="button" class="apill'+(d===n?' on':'')+'" data-anr="'+d+'">'+(d===1?'Heute':d===365?'1 Jahr':d+' Tage')+'</button>').join('')+'<span class="sp"></span><button type="button" class="apill" data-ancsv>⤓ Als Tabelle speichern</button><button type="button" class="apill" data-anre>↻ Aktualisieren</button></div><div id="anBody"><p class="admnote">Wird geladen …</p></div>';
 const D=await anLoad(n),B=$('#anBody');if(!B||AN.n!==n)return;AN.last=null;
 if(!D){B.innerHTML='<section class="acard"><div class="anempty"><span class="ic">'+admI('analyse')+'</span><b>Noch keine Besucher-Daten</b><p>Die Zählung läuft auf der echten Homepage (nicht im Prototyp). Die ersten Zahlen erscheinen nach den ersten Besuchen.<br>Gezählt wird ohne Cookies, ohne IP-Adresse und ohne Profile – Admins werden nicht mitgezählt.</p></div></section>'+anGeraet();return}
 const h=heuteK(),cur=Array.from({length:n},(_,i)=>dPlus(h,-(n-1-i))),prv=cur.map(k=>dPlus(k,-n)),sum=(ks,f)=>ks.reduce((s,k)=>s+((D[k]||{})[f]||0),0);
 const agg=(ks,pre)=>{const o={};ks.forEach(k=>{const x=D[k]||{};for(const f in x)if(f.startsWith(pre)&&typeof x[f]==='number')o[f.slice(pre.length)]=(o[f.slice(pre.length)]||0)+x[f]});return o};
 const kon=ks=>sum(ks,'c_wa')+sum(ks,'c_tel')+sum(ks,'c_mail');
 const X=anX(cur,prv,D,sum,agg);
 const bs=sum(cur,'bs'),pv=sum(cur,'pv'),bs0=sum(prv,'bs'),pv0=sum(prv,'pv'),k1=kon(cur),k0=kon(prv),hatV=prv.some(k=>D[k]);
 const tr=(a,c)=>{if(!hatV)return '<em>kein Vergleich</em>';if(!c)return a?'<em class="up">neu</em>':'<em>±0</em>';const p=Math.round((a-c)/c*100);return '<em class="'+(p>0?'up':p<0?'dn':'')+'">'+(p>0?'▲ +':p<0?'▼ ':'± ')+p+' %</em>'};
 const kp=(l,v,t,c1,c2)=>'<div class="ank" style="--c1:'+c1+';--c2:'+c2+'"><small>'+l+'</small><b>'+v+'</b>'+t+'</div>';
 const pct=(a,c)=>c?(a/c*100).toLocaleString('de-DE',{maximumFractionDigits:1})+' %':'–';
 const bars=(o,lab,lim,c1,c2,po)=>{const E=Object.entries(o).filter(e=>e[1]>0).sort((a,c)=>c[1]-a[1]).slice(0,lim||10);if(!E.length)return '<p class="admnote">Noch keine Daten.</p>';const mx=E[0][1],tot=Object.values(o).reduce((s,v)=>s+v,0);
  return '<div class="anbl">'+E.map(([k,v])=>'<div class="anb"><span title="'+esc(lab(k))+'">'+esc(lab(k))+'</span><i style="--c1:'+c1+';--c2:'+c2+'"><s style="--w:'+(v/mx*100).toFixed(1)+'%"></s></i><b>'+v.toLocaleString('de-DE')+'<small>'+Math.round(v/tot*100)+' %'+(po&&hatV?anTr(v,po[k]||0):'')+'</small></b></div>').join('')+'</div>'};
 const bikeLab=k=>{const m=(LG.M||[]).find(x=>{const r=rk(x).replace(/[^a-z0-9_]/g,'_');return r===k||(k.length>=50&&r.slice(0,k.length)===k)});return m?m.marke+' '+m.modell:k.replace(/_/g,' ')};
 const shRad=()=>{const T=agg(cur,'shr_'),W=agg(cur,'shw_'),M=agg(cur,'shm_'),O=agg(cur,'sho_'),E=Object.entries(T).filter(e=>e[1]>0).sort((a,c)=>c[1]-a[1]).slice(0,20);if(!E.length)return '<p class="admnote">Noch kein Rad geteilt (Zählung seit 01.12.2026).</p>';
  return '<div class="antb ansh"><div class="antr anth"><span>Rad</span><span data-k="WA">WhatsApp</span><span data-k="Mail">E-Mail</span><span data-k="Andere">Andere</span><span data-k="Ges.">Gesamt</span></div>'+E.map(([k,v])=>'<div class="antr"><span>'+esc(bikeLab(k))+'</span><span>'+(W[k]||0)+'</span><span>'+(M[k]||0)+'</span><span>'+(O[k]||0)+'</span><span><b>'+v+'</b></span></div>').join('')+'</div>'};
 const dv=agg(cur,'dv_'),hr=agg(cur,'h_'),hmx=Math.max(1,...Object.values(hr));
 const wd=[0,0,0,0,0,0,0];cur.forEach(k=>{wd[new Date(k+'T12:00:00Z').getUTCDay()]+=((D[k]||{}).bs||0)});
 const anf=ks=>sum(ks,'c_anfrage')+sum(ks,'c_probefahrt')+sum(ks,'c_anfragerad')+sum(ks,'c_kontaktform'),bsA=cur.map(k=>(D[k]||{}).bs||0);
 let best=null;bsA.forEach((v,i)=>{if(v&&(!best||v>=bsA[best[0]]))best=[i,cur[i]]});
 const mon={};cur.forEach(k=>{const m=k.slice(0,7);mon[m]=(mon[m]||0)+((D[k]||{}).bs||0)});
 const top=o=>{const e=Object.entries(o).filter(x=>x[1]>0).sort((a,c)=>c[1]-a[1])[0];return e||null},tot=o=>Object.values(o).reduce((s,v)=>s+v,0);
 const I=[],hT=top(hr),wT=top(Object.fromEntries(wd.map((v,i)=>[i,v]))),rO=agg(cur,'r_'),rT=top(rO),bT=top(agg(cur,'b_')),sO=agg(cur,'s_'),sT=top(Object.fromEntries(Object.entries(sO).filter(x=>x[0]!=='start')));
 if(hatV&&bs0)I.push(['#34D399','Besuche '+(bs>=bs0?'<b>gestiegen</b>':'<b>gesunken</b>')+': '+bs.toLocaleString('de-DE')+' statt '+bs0.toLocaleString('de-DE')+(n===1?' gestern.':' im Zeitraum davor.')]);
 if(hT)I.push(['#FF5A6E','Die meisten Besuche kommen <b>zwischen '+(+hT[0])+' und '+(+hT[0]+1)+' Uhr</b>.']);
 if(wT&&n>=7)I.push(['#A78BFA','Stärkster Wochentag: <b>'+DN[wT[0]]+'</b>.']);
 if(rT)I.push(['#22D3EE','Wichtigste Herkunft: <b>'+esc(ANR[rT[0]]||rT[0])+'</b> ('+Math.round(rT[1]/tot(rO)*100)+' % der Besuche).']);
 if(tot(dv))I.push(['#C8102E','<b>'+Math.round((dv.handy||0)/tot(dv)*100)+' %</b> der Besucher sind mit dem Handy unterwegs.']);
 if(sT)I.push(['#F5B83D','Beliebtester Bereich nach der Startseite: <b>'+esc(ANS[sT[0]]||sT[0])+'</b>.']);
 if(bT)I.push(['#B87333','Meistangesehenes Rad: <b>'+esc(bikeLab(bT[0]))+'</b> ('+bT[1]+'×).']);
 if(bs&&k1+anf(cur))I.push(['#0D9488','Auf <b>'+Math.max(1,Math.round(bs/(k1+anf(cur))))+' Besuche</b> kommt ein Kontakt-Klick oder eine Anfrage.']);
 if(X.a1!=null)I.push(['#2563EB','Besucher bleiben im Schnitt <b>'+anDur(X.a1)+'</b>'+(X.a0!=null?' (vorher '+anDur(X.a0)+')':'')+'.']);
 if(X.e1!=null)I.push(['#0D9488','<b>'+Math.round(X.e1*100)+' %</b> der Besuche sind echtes Interesse (über 10 Sekunden, mehrere Bereiche oder ein Klick).']);
 {const st=agg(X.cT,'st_'),sv=agg(X.cT,'s_'),e=Object.keys(st).filter(k=>sv[k]>=3).map(k=>[k,st[k]/sv[k]]).sort((a,c)=>c[1]-a[1])[0];if(e)I.push(['#F5B83D','Am längsten gelesen wird <b>'+esc(ANS[e[0]]||e[0])+'</b> (Ø '+anDur(e[1])+').'])}
 {const r=X.aggF(X.cT,'r_'),c=agg(X.cT,'cr_'),e=Object.keys(r).filter(k=>r[k]>=5).map(k=>[k,(c[k]||0)/r[k]]).sort((a,b)=>b[1]-a[1])[0];if(e&&e[1]>0)I.push(['#34D399','Beste Kunden-Quelle: <b>'+esc(ANR[e[0]]||e[0])+'</b> – '+Math.round(e[1]*100)+' % dieser Besuche melden sich.'])}
 {const g=sum(X.cT,'lcp_g'),t=g+sum(X.cT,'lcp_m')+sum(X.cT,'lcp_s');if(t>=5)I.push([g/t>=.75?'#34D399':'#FB923C','Ladezeit: <b>'+Math.round(g/t*100)+' %</b> der Besuche laden schnell (Google-Wert „gut“).'])}
 const ins=I.length?'<ul class="anins">'+I.map(([c,t])=>'<li style="--c:'+c+'"><i></i><span>'+t+'</span></li>').join('')+'</ul>':'<p class="admnote">Noch zu wenige Daten.</p>';
 AN.last={cur,D,n};
 B.innerHTML='<div class="ankpis">'+kp('Besuche',bs.toLocaleString('de-DE'),tr(bs,bs0),'#FF5A6E','#C8102E')+kp('Seitenaufrufe',pv.toLocaleString('de-DE'),tr(pv,pv0),'#F5B83D','#B87333')+kp('Seiten pro Besuch',bs?(pv/bs).toLocaleString('de-DE',{maximumFractionDigits:1}):'–','<em>Ø im Zeitraum</em>','#A78BFA','#DB2777')+
  kp('Kontakt-Klicks',k1.toLocaleString('de-DE'),tr(k1,k0),'#34D399','#0D9488')+kp('Kontakt-Quote',pct(k1,bs),'<em>Kontakt-Klicks je Besuch</em>','#22D3EE','#2563EB')+
  kp('Anfragen',anf(cur).toLocaleString('de-DE'),tr(anf(cur),anf(prv)),'#FB923C','#C8102E')+kp('Ø Besuche pro Tag',(bs/n).toLocaleString('de-DE',{maximumFractionDigits:1}),'<em>'+(hatV?'vorher Ø '+(bs0/n).toLocaleString('de-DE',{maximumFractionDigits:1}):'im Zeitraum')+'</em>','#F472B6','#7C3AED')+
  kp('Ø Verweildauer',anDur(X.a1),X.a1!=null&&X.a0!=null?tr(X.a1,X.a0):'<em>aktive Zeit je Besuch</em>','#60A5FA','#2563EB')+kp('Interessierte Besuche',X.e1!=null?Math.round(X.e1*100)+' %':'–','<em>'+(X.e1!=null?Math.round((1-X.e1)*100)+' % springen sofort ab':'ab 10 s, 2 Bereiche oder Klick')+'</em>','#2DD4BF','#0D9488')+kp('Lesezeit gesamt',X.tot?(X.tot>=3600?(X.tot/3600).toLocaleString('de-DE',{maximumFractionDigits:1})+' h':Math.round(X.tot/60)+' min'):'–','<em>alle Besucher zusammen</em>','#C084FC','#7C3AED')+kp('Bester Tag',best?bsA[best[0]].toLocaleString('de-DE'):'–',best?'<em>'+dKurz(best[1])+'</em>':'<em>noch keiner</em>','#FACC15','#EA580C')+'</div>'+
  '<section class="acard" style="margin-bottom:16px"><h4>Auf einen Blick</h4>'+ins+'</section>'+
  '<section class="acard"><h4>Besucher im Verlauf</h4><div class="anlg"><span style="--c:#C8102E"><i></i>Besuche</span><span style="--c:#B87333"><i></i>Seitenaufrufe</span></div>'+anChart(cur,D)+'</section>'+
  '<section class="acard" style="margin-top:16px"><h4>Vom Besuch zur Anfrage</h4><div class="anfun"><div><b>'+bs.toLocaleString('de-DE')+'</b><small>Besuche</small></div><div><b>'+sum(cur,'s_lager').toLocaleString('de-DE')+'</b><small>Lager angesehen</small></div><div><b>'+(k1+sum(cur,'c_anfrage')).toLocaleString('de-DE')+'</b><small>Kontakt & Anfragen</small></div></div></section>'+
  '<div class="agrid2" style="margin-top:16px"><section class="acard"><h4>Beliebteste Bereiche</h4>'+bars(agg(cur,'s_'),k=>ANS[k]||k,10,'#FF5A6E','#C8102E',agg(prv,'s_'))+'</section><section class="acard"><h4>Was wurde angeklickt</h4>'+bars(agg(cur,'c_'),k=>ANC[k]||k,15,'#34D399','#0D9488',agg(prv,'c_'))+'</section>'+
  '<section class="acard"><h4>Meistangesehene Räder</h4>'+bars(agg(cur,'b_'),bikeLab,15,'#F5B83D','#B87333',agg(prv,'b_'))+'</section><section class="acard"><h4>Woher kommen die Besucher</h4>'+bars(agg(cur,'r_'),k=>ANR[k]||k,8,'#22D3EE','#2563EB',agg(prv,'r_'))+'</section>'+
  '<section class="acard"><h4>Geräte</h4>'+anDonut(dv)+'</section><section class="acard"><h4>Uhrzeit der Besuche</h4><div class="anhr">'+Array.from({length:24},(_,i)=>{const v=hr[p2(i)]||0;return '<i class="'+(v?'':'z')+'" style="--h:'+(v/hmx*100).toFixed(1)+'%" title="'+i+' Uhr: '+v+' Besuche"></i>'}).join('')+'</div><div class="anhx">'+Array.from({length:24},(_,i)=>'<span>'+(i%3?'':i)+'</span>').join('')+'</div>'+
  '<h4>Wochentage</h4>'+bars(Object.fromEntries([1,2,3,4,5,6,0].map(d=>[d,wd[d]])),k=>DN[k],7,'#A78BFA','#DB2777')+'</section>'+
  '<section class="acard"><h4>Räder geteilt über</h4>'+bars(agg(cur,'sh_'),k=>ANSH[k]||k,8,'#60A5FA','#7C3AED',agg(prv,'sh_'))+'</section>'+
  '<section class="acard"><h4>Welche Räder wurden geteilt</h4>'+shRad()+'</section>'+
  '<section class="acard"><h4>Kontaktwege im Vergleich</h4>'+bars({wa:sum(cur,'c_wa'),tel:sum(cur,'c_tel'),mail:sum(cur,'c_mail'),anfrage:sum(cur,'c_anfrage'),probefahrt:sum(cur,'c_probefahrt'),anfragerad:sum(cur,'c_anfragerad')},k=>ANC[k]||k,6,'#34D399','#2563EB',{wa:sum(prv,'c_wa'),tel:sum(prv,'c_tel'),mail:sum(prv,'c_mail'),anfrage:sum(prv,'c_anfrage'),probefahrt:sum(prv,'c_probefahrt'),anfragerad:sum(prv,'c_anfragerad')})+'</section></div>'+
  anMore(cur,prv,D,sum,agg,bars,X)+
  (n>=90?'<section class="acard" style="margin-top:16px"><h4>Besuche je Monat</h4>'+bars(mon,k=>MN[+k.slice(5,7)-1]+' '+k.slice(0,4),13,'#FF5A6E','#B87333')+'</section>':'')+
  '<section class="acard" style="margin-top:16px"><h4>Tag für Tag'+(n>31?' <small class="admnote">(letzte 31 Tage)</small>':'')+'</h4><div class="antb"><div class="antr anth"><span>Tag</span><span>Besuche</span><span>Seiten</span><span>Kontakt</span><span>Anfragen</span></div>'+
  cur.slice(-31).reverse().map(k=>{const x=D[k]||{};return '<div class="antr'+(x.bs?'':' z')+'"><span>'+dKurz(k)+'</span><span><b>'+(x.bs||0)+'</b></span><span>'+(x.pv||0)+'</span><span>'+kon([k])+'</span><span>'+anf([k])+'</span></div>'}).join('')+'</div></section>'+anGeraet();anTempo()}
function anChart(ks,D){const W=900,Hh=220,pl=34,pb=26,n=ks.length,bsA=ks.map(k=>(D[k]||{}).bs||0),pvA=ks.map(k=>(D[k]||{}).pv||0),mx=Math.max(4,...pvA,...bsA);
 const st=Math.pow(10,Math.floor(Math.log10(mx))),top=Math.ceil(mx/st)*st,x=i=>pl+(n<2?0:i*(W-pl-8)/(n-1)),y=v=>Hh-pb-v/top*(Hh-pb-10);
 const line=A=>A.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join(' ');
 const g=[0,.25,.5,.75,1].map(f=>'<line class="gl" x1="'+pl+'" x2="'+W+'" y1="'+y(top*f)+'" y2="'+y(top*f)+'"/><text x="'+(pl-6)+'" y="'+(y(top*f)+4)+'" text-anchor="end">'+Math.round(top*f)+'</text>').join('');
 const ev=Math.max(1,Math.ceil(n/8)),lb=ks.map((k,i)=>i%ev&&i!==n-1?'':'<text x="'+x(i)+'" y="'+(Hh-6)+'" text-anchor="middle">'+k.slice(8,10)+'.'+k.slice(5,7)+'.</text>').join('');
 const hv=ks.map((k,i)=>'<rect x="'+(x(i)-(W-pl)/n/2)+'" y="0" width="'+((W-pl)/n)+'" height="'+(Hh-pb)+'" fill="transparent"><tit'+'le>'+dKurz(k)+': '+bsA[i]+' Besuche, '+pvA[i]+' Seitenaufrufe</tit'+'le></rect>').join('');
 return '<svg class="anch" viewBox="0 0 '+W+' '+Hh+'" role="img" aria-label="Besuche und Seitenaufrufe je Tag"><defs><linearGradient id="anG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C8102E" stop-opacity=".28"/><stop offset="1" stop-color="#C8102E" stop-opacity="0"/></linearGradient></defs>'+g+
  '<path d="'+line(bsA)+' L'+x(n-1)+' '+y(0)+' L'+x(0)+' '+y(0)+'Z" fill="url(#anG)"/><path d="'+line(pvA)+'" fill="none" stroke="#B87333" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round"/><path d="'+line(bsA)+'" fill="none" stroke="#C8102E" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>'+
  (n<=40?bsA.map((v,i)=>'<circle cx="'+x(i)+'" cy="'+y(v)+'" r="3.5" fill="#fff" stroke="#C8102E" stroke-width="2"/>').join(''):'')+lb+hv+'</svg>'}
function anDonut(o){const L=[['handy','Handy','#C8102E'],['tablet','Tablet','#F5B83D'],['pc','PC / Laptop','#2563EB']],tot=L.reduce((s,[k])=>s+(o[k]||0),0);if(!tot)return '<p class="admnote">Noch keine Daten.</p>';
 let a=0;const arcs=L.map(([k,,c])=>{const v=(o[k]||0)/tot,s=a;a+=v;if(!v)return '';const r=60,C=2*Math.PI*r;return '<circle cx="75" cy="75" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="22" stroke-dasharray="'+(v*C-2).toFixed(1)+' '+C.toFixed(1)+'" stroke-dashoffset="'+(-s*C).toFixed(1)+'" transform="rotate(-90 75 75)"/>'}).join('');
 return '<div class="andn"><svg viewBox="0 0 150 150" role="img" aria-label="Geräte-Anteile">'+arcs+'<text x="75" y="72" text-anchor="middle" style="font:800 22px var(--display);fill:#1B1E25">'+tot+'</text><text x="75" y="92" text-anchor="middle" style="font:600 11px var(--display);fill:#7A7F8A">Besuche</text></svg><ul>'+L.map(([k,l,c])=>'<li style="--c:'+c+'"><i></i>'+l+'<b>'+Math.round((o[k]||0)/tot*100)+' %</b></li>').join('')+'</ul></div>'}
function anGeraet(){const no=!!LS.get('vc_noan',0);return '<section class="acard" style="margin-top:16px"><h4>Datenschutz & dieses Gerät</h4><p class="admnote">Gezählt wird anonym: keine Cookies, nichts im Browser der Besucher gespeichert, keine IP-Adresse, keine Profile. Besucher mit „Do Not Track“ werden nicht gezählt. Ein Besuch = ein Aufruf der Homepage von außen.</p><div class="admrow"><label class="asw"><input type="checkbox" data-noan'+(no?'':' checked')+'><i></i><span>Dieses Gerät mitzählen'+(no?' (aus – gut für Laden-PCs)':'')+'</span></label></div></section>'}

/* ---------- Ansichten anmelden + Ereignisse ---------- */
{const r0=admRender;admRender=function(){if(!ADM.ok)return;const V={analyse:admAnalyse,zeiten:admZeiten,meldung:admMeldung,protokoll:admProtokoll,hilfe:admHilfe}[ADM.tab];
 if(!V)return r0();admNav();const t=ADM_TAB[ADM.tab];$('#admTitle').textContent=t[0];$('#admSub').textContent=t[1];V($('#admBody'))}}
{const i0=admIn;admIn=function(){try{if(FBC)LS.set('vc_noan',1)}catch(_){}AN.on=false;i0()}}
$('#adm').addEventListener('click',async e=>{const t=e.target;
 if(t.closest('[data-txstart]')){txStart();return}
 const r=t.closest('[data-anr]');if(r){AN.n=+r.dataset.anr;LS.set('vc_an',AN.n);admRender();return}
 if(t.closest('[data-anre]')){AN.c={};admRender();return}
 if(t.closest('[data-ancsv]')){anCsv();return}
 const pf=t.closest('[data-pf]');if(pf&&t.closest('#adm .aplf')){ADM.pf=pf.dataset.pf;admRender();return}
 if(t.closest('[data-zreset]')){try{const v=Object.assign({},ADM.set);delete v.zeiten;v.ts=Date.now();await ADM.db.doc('site/einstellungen').set(v);ADM.set=SITE=v;siteApply();admLog('Öffnungszeiten auf Standard zurückgesetzt');admToast('Standard-Zeiten gelten wieder.');admRender()}catch(_){admToast('Ging nicht – bitte nochmal.')}return}
 const ap=t.closest('[data-aup]');if(ap){const F=$('#admAusF'),[tx,md]=ap.dataset.aup.split('|');F.txt.value=tx;if(md){const y=+heuteK().slice(0,4),k=y+'-'+md;F.von.value=k<heuteK()?(y+1)+'-'+md:k;F.bis.value=''}F.von.focus();return}
 const ad=t.closest('[data-ausdel]');if(ad){if(ad.dataset.sure!=='1'){ad.dataset.sure='1';ad.textContent='Wirklich?';return}
  const L=(SITE.ausnahmen||[]).slice().sort((x,y)=>x.von<y.von?-1:1),a=L[+ad.dataset.ausdel];const rest=L.filter(x=>x!==a);
  try{await admSetSave({ausnahmen:rest},'Ausnahme gelöscht: '+(a.txt||'')+' '+dSpan(a));admRender()}catch(_){admToast('Ging nicht – bitte nochmal.')}return}});
$('#adm').addEventListener('change',e=>{const t=e.target;
 if(t.matches('[data-noan]')){LS.set('vc_noan',t.checked?null:1);admToast(t.checked?'Dieses Gerät wird mitgezählt (ab dem nächsten Laden).':'Dieses Gerät wird nicht mitgezählt.');admRender();return}
 const zr=t.closest('[data-zd]');if(zr){ADM.dirty=1;if(t.matches('[data-zon]')){zr.classList.toggle('off',!t.checked);zr.querySelector('.asw span').textContent=t.checked?'geöffnet':'geschlossen'}if(t.matches('[data-z2]'))t.closest('.azt2').classList.toggle('no',!t.checked);return}
 if(t.name==='art'&&t.closest('#admAusF')){$('#admAusZ').hidden=t.value!=='zeit';return}
 if(t.closest('#admMelF')||t.closest('#admAktF'))ADM.dirty=1;if(t.closest('#admMelF'))admNPrev()});
$('#adm').addEventListener('input',e=>{if(e.target.closest('#admMelF')){ADM.dirty=1;admNPrev()}});
$('#adm').addEventListener('submit',async e=>{const F=e.target;
 if(F.id==='admZF'){e.preventDefault();admZSave(F);return}
 if(F.id==='admAusF'){e.preventDefault();const er=$('#admAusE'),von=F.von.value,bis=F.bis.value||'';er.textContent='';if(!von){er.textContent='Bitte ein Von-Datum wählen.';return}if(bis&&bis<von){er.textContent='Bis-Datum liegt vor dem Von-Datum.';return}
  let z='';if(F.art.value==='zeit'){const g=n=>{const [x,y]=F[n].value.split(':');return +x*60+ +y},T=[[g('a1'),g('a2')]];if(F.z2.checked)T.push([g('b1'),g('b2')]);if(T.some(([a,c])=>!(c>a))){er.textContent='Bitte Uhrzeiten prüfen.';return}z=zFmt(T)}
  const a={von,bis:bis&&bis!==von?bis:'',zeiten:z,txt:F.txt.value.trim(),ank:+F.ank.value};const h=heuteK();
  const L=(SITE.ausnahmen||[]).filter(x=>(x.bis||x.von)>=dPlus(h,-30));L.push(a);
  try{await admSetSave({ausnahmen:L},'Ausnahme eingetragen: '+(a.txt?a.txt+' ':'')+dSpan(a)+' · '+ausZeit(a));admRender()}catch(_){admToast('Speichern fehlgeschlagen.')}return}
 if(F.id==='admMelF'){e.preventDefault();const m={on:F.on.checked,txt:F.txt.value.trim(),typ:F.typ.value,link:F.link.value,von:F.von.value,bis:F.bis.value};
  try{await admSetSave({meldung:m},m.on?'Hinweis gesetzt: „'+m.txt+'“':'Hinweis ausgeschaltet');admRender()}catch(_){admToast('Speichern fehlgeschlagen.')}return}
 if(F.id==='admAktF'){e.preventDefault();const A=akCollect(F),o=SITE.aktion||{};
  if(!A.zr.w[0]||!A.zr.w[1]||A.zr.w[1]<A.zr.w[0]){admToast('Winter-Aktion: Ende muss nach dem Start liegen.');return}
  if(['g','f'].some(k=>A.zr[k].some(x=>!/^\d{2}-\d{2}$/.test(x)))){admToast('Bitte alle Zeiträume ausfüllen.');return}
  const bad=A.eigene.find(x=>!x.ti||(x.von&&x.bis&&x.bis<x.von));if(bad){admToast(!bad.ti?'Jede eigene Aktion braucht einen Titel.':'„'+bad.ti+'“: Bis-Datum liegt vor dem Von-Datum.');return}
  const nm={winterAus:'Winter-Aktion',gutAus:'Gutscheine',fjAus:'Frühjahrs-Check'},ch=Object.keys(nm).filter(k=>!!o[k]!==A[k]).map(k=>nm[k]+(A[k]?' aus':' an'));
  if(JSON.stringify(o.zr||{})!==JSON.stringify(A.zr))ch.push('Zeiträume');const n0=(o.eigene||[]).length,n1=A.eigene.length;if(n0!==n1)ch.push('eigene Aktionen '+n0+' → '+n1);else if(JSON.stringify(o.eigene||[])!==JSON.stringify(A.eigene))ch.push('eigene Aktionen geändert');
  try{await admSetSave({aktion:A},'Aktionen: '+(ch.join(', ')||'Text geändert'));ADM.akDraft=null;admRender()}catch(_){admToast('Speichern fehlgeschlagen.')}}});

/* ===================== Claude (KI) im Admin (13.11.2026): Wunsch schreiben → Claude ändert die Homepage → live ===================== */
const CL={L:null,gh:undefined,un:null,err:'',set:false,iv:0,busy:false};
/* ---------- Benutzer (Tiry 29.11.2026): Konten direkt im Admin anlegen, freischalten, sperren, eigenes Passwort ändern.
   Sicherheit: Admin ist nur, wer in „team/<uid>“ steht – das schreibt nur ein Admin (Regel in firebase/firestore.rules).
   Wer sich selbst ein Konto anlegt, hat keine Rechte; er landet höchstens als Anfrage in „antrag/<uid>“. Keine Passwörter im Code oder in der Datenbank. */
AI.team='<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>';ADM_ICO.team=AI.team;
ADM_TAB.team=['Benutzer','Konten anlegen, freischalten und sperren'];
ADM_GRP[3][1].unshift('team');
const TM={L:null,A:[],un:0,busy:0};
const tmName=s=>String(s||'').trim().toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9._-]/g,'');
const tmCap=n=>n?n.charAt(0).toUpperCase()+n.slice(1):'';
/* Anmeldung: erster Start legt Kevins Freischaltung selbst an (Regel erlaubt das nur für kevin@); alle anderen stellen eine Anfrage */
{const ok0=admFbOk;admFbOk=async function(){if(await ok0())return true;const u=FB.auth&&FB.auth.currentUser;if(!u||!FB.db)return false;
 if(u.email==='kevin@'+ADM_DOM){try{await FB.db.doc('team/'+u.uid).set({name:'kevin',rolle:'Admin',ts:Date.now(),von:'Start'});if(await ok0())return true}catch(_){}}
 try{await FB.db.doc('antrag/'+u.uid).set({mail:u.email,ts:Date.now()})}catch(_){}return false}}
function tmWatch(){if(!FBC||!ADM.db||TM.un)return;TM.un=1;
 ADM.db.collection('team').onSnapshot(q=>{TM.L=q.docs.map(d=>Object.assign({uid:d.id},d.data()));if(ADM.tab==='team'&&!ADM.dirty)admRender()},()=>{TM.L=TM.L||[]});
 ADM.db.collection('antrag').onSnapshot(q=>{TM.A=q.docs.map(d=>Object.assign({uid:d.id},d.data()));if(ADM.tab==='team'&&!ADM.dirty)admRender()},()=>{});
 const u=FB.auth&&FB.auth.currentUser;if(u){const dv=/iPad|Tablet/i.test(navigator.userAgent)?'Tablet':/Mobi|Android/i.test(navigator.userAgent)?'Handy':'PC';
  ADM.db.doc('team/'+u.uid).set({seen:Date.now(),dev:dv},{merge:true}).catch(()=>{})}}
{const i0=admIn;admIn=function(){i0();tmWatch()}}
function admTeam(b){
 if(!FBC){b.innerHTML='<section class="acard"><h4>Benutzer</h4><p class="admnote">Die Benutzer-Verwaltung gibt es nur auf der echten Homepage (www.velo-center.de/#admin).</p></section>';return}
 tmWatch();const me=FB.auth&&FB.auth.currentUser,myUid=me&&me.uid,L=(TM.L||[]).slice().sort((a,b)=>(a.uid===myUid?-1:b.uid===myUid?1:String(a.name).localeCompare(String(b.name))));
 const row=x=>{const n=tmCap(x.name||String(x.mail||'').split('@')[0]),self=x.uid===myUid;
  return '<div class="tmrow'+(self?' me':'')+'"><span class="av" style="'+avCol(n)+'">'+esc(n.charAt(0))+'</span><span class="tmn"><b>'+esc(n)+(self?' (du)':'')+'</b><small>'+esc(x.rolle||'Team')+' · Benutzer: <code>'+esc(x.name||'')+'</code>'+(x.von&&x.von!=='Start'?' · angelegt von '+esc(x.von):'')+'</small></span>'+
   '<span class="tms '+(x.seen?'ok':'no')+'">'+(x.seen?'zuletzt da: '+esc(clZeit(x.seen))+(x.dev?' · '+esc(x.dev):''):'noch nie angemeldet')+'</span>'+
   (self?'':'<button type="button" class="tmx" data-tmoff="'+esc(x.uid)+'" title="Zugang sperren">Sperren</button>')+'</div>'};
 const A=TM.A.filter(a=>!L.some(x=>x.uid===a.uid));
 b.innerHTML='<div class="tmgrid">'+
  '<div style="display:flex;flex-direction:column;gap:16px"><section class="acard"><h4>Team mit Admin-Zugang</h4>'+(TM.L===null?'<p class="admnote">Wird geladen …</p>':L.length?L.map(row).join(''):'<p class="admnote">Noch keine Freischaltungen gespeichert. Sobald die neue Sicherheitsregel in Firebase veröffentlicht ist, erscheint hier das Team.</p>')+
  '<p class="admnote" style="margin-top:12px">Anmelden: <b>www.velo-center.de/#admin</b> aufrufen. Bei „Benutzer“ nur den Namen eintippen (z. B. <code>stefan</code>), dazu das Passwort.</p></section>'+
  (A.length?'<section class="acard"><h4>Anfragen</h4><p class="admnote">Diese Konten haben sich angemeldet, sind aber nicht freigeschaltet. Nur freischalten, wen du kennst.</p>'+A.map(a=>'<div class="tmrow"><span class="tmn"><b>'+esc(String(a.mail||'').split('@')[0])+'</b><small>'+esc(a.mail||'')+' · '+esc(clZeit(a.ts))+'</small></span><button type="button" class="tmok" data-tmon="'+esc(a.uid)+'" data-tmm="'+esc(a.mail||'')+'">Freischalten</button><button type="button" class="tmx" data-tmdel="'+esc(a.uid)+'">Ablehnen</button></div>').join('')+'</section>':'')+
  '<section class="acard"><h4>Passwort vergessen?</h4><p class="admnote">Ein fremdes Passwort kann niemand zurücksetzen – auch kein Admin. So geht es: die Person hier <b>sperren</b> und unter einem leicht anderen Namen neu anlegen (z. B. <code>stefan2</code>). Oder in der Firebase-Konsole unter Authentication → Nutzer das alte Konto löschen und hier mit gleichem Namen neu anlegen.</p></section></div>'+
  '<div style="display:flex;flex-direction:column;gap:16px"><section class="acard"><h4>Neues Konto anlegen</h4><form id="tmNeuF" class="admf" autocomplete="off">'+
   '<label>Benutzername (nur Buchstaben, z. B. stefan)<input name="n" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="30" required></label>'+
   '<label>Rolle<select name="r"><option>Inhaber</option><option>Chefin</option><option>Admin</option><option selected>Team</option></select></label>'+
   '<label>Start-Passwort (mind. 8 Zeichen)<input type="password" name="p" autocomplete="new-password" minlength="8" required></label>'+
   '<p class="admnote" id="tmNeuM" role="status" aria-live="polite"></p><button type="submit" class="cta" id="tmNeuB">Konto anlegen</button></form>'+
   '<p class="admnote" style="margin-top:12px">Das Start-Passwort der Person persönlich sagen. Sie ändert es danach hier unter „Mein Passwort ändern“. Neue Konten dürfen alles im Admin, wie du.</p></section>'+
  '<section class="acard"><h4>Mein Passwort ändern</h4><form id="tmPwF" class="admf" autocomplete="off">'+
   '<label>Aktuelles Passwort<input type="password" name="a" autocomplete="current-password" required></label>'+
   '<label>Neues Passwort (mind. 8 Zeichen)<input type="password" name="n1" autocomplete="new-password" minlength="8" required></label>'+
   '<label>Neues Passwort wiederholen<input type="password" name="n2" autocomplete="new-password" minlength="8" required></label>'+
   '<p class="admnote" id="tmPwM" role="status" aria-live="polite"></p><button type="submit" class="cta" id="tmPwB">Passwort ändern</button></form>'+
   '<p class="admnote" style="margin-top:12px">Passwörter kennt nur Google – nicht die Homepage, nicht Claude.</p></section></div></div>'}
{const r1=admRender;admRender=function(){if(ADM.ok&&ADM.tab==='team'){admNav();const t=ADM_TAB.team;$('#admTitle').textContent=t[0];$('#admSub').textContent=t[1];admTeam($('#admBody'));return}r1()}}
$('#adm').addEventListener('input',e=>{if(e.target.closest('#tmPwF,#tmNeuF'))ADM.dirty=1});
$('#adm').addEventListener('click',async e=>{const t=e.target;
 const off=t.closest('[data-tmoff]');if(off){const x=(TM.L||[]).find(y=>y.uid===off.dataset.tmoff);if(!x)return;const n=tmCap(x.name);
  if(!confirm(n+' wirklich sperren? '+n+' kann sich dann nicht mehr im Admin anmelden. Freischalten geht jederzeit wieder.'))return;
  try{await ADM.db.doc('team/'+x.uid).delete();await ADM.db.doc('antrag/'+x.uid).set({mail:x.name+'@'+ADM_DOM,ts:Date.now(),gesperrt:1}).catch(()=>{});admLog('Zugang gesperrt: '+n);admToast(n+' ist gesperrt.')}catch(_){admToast('Sperren hat nicht geklappt.')}return}
 const on=t.closest('[data-tmon]');if(on){if(on.disabled)return;on.disabled=true;const mail=on.dataset.tmm,nm=tmName(mail.split('@')[0]);
  try{await ADM.db.doc('team/'+on.dataset.tmon).set({name:nm,rolle:'Team',ts:Date.now(),von:admWho()});await ADM.db.doc('antrag/'+on.dataset.tmon).delete().catch(()=>{});admLog('Zugang freigeschaltet: '+tmCap(nm));admToast(tmCap(nm)+' ist freigeschaltet.')}catch(_){on.disabled=false;admToast('Freischalten hat nicht geklappt.')}return}
 const del=t.closest('[data-tmdel]');if(del){try{await ADM.db.doc('antrag/'+del.dataset.tmdel).delete();admToast('Anfrage abgelehnt.')}catch(_){admToast('Hat nicht geklappt.')}return}});
$('#adm').addEventListener('submit',async e=>{const f=e.target;
 if(f.id==='tmNeuF'){e.preventDefault();if(TM.busy)return;const m=$('#tmNeuM'),bt=$('#tmNeuB'),say=s=>{m.textContent=s};const n=tmName(f.n.value),pw=f.p.value;
  if(n.length<2)return say('Bitte einen Benutzernamen mit mindestens 2 Buchstaben eingeben.');if(['claude','bewertungen','admin','test'].includes(n))return say('Dieser Name ist reserviert.');
  if(pw.length<8)return say('Das Start-Passwort braucht mindestens 8 Zeichen.');if((TM.L||[]).some(x=>x.name===n))return say(tmCap(n)+' hat schon ein Konto.');
  TM.busy=1;bt.disabled=true;say('Konto wird angelegt …');let app=null;
  try{app=firebase.initializeApp(FBC,'neu'+Date.now());const c=await app.auth().createUserWithEmailAndPassword(n+'@'+ADM_DOM,pw);const uid=c.user.uid;await app.auth().signOut();
   try{await ADM.db.doc('team/'+uid).set({name:n,rolle:f.r.value,ts:Date.now(),von:admWho()})}catch(_){say('Konto angelegt, aber nicht freigeschaltet: die neue Sicherheitsregel ist in Firebase noch nicht veröffentlicht.');throw 0}
   f.reset();ADM.dirty=0;admLog('Konto angelegt: '+tmCap(n));admToast(tmCap(n)+' kann sich jetzt anmelden.');say('✓ Fertig. '+tmCap(n)+' meldet sich mit Benutzer „'+n+'“ und dem Start-Passwort an.')}
  catch(x){if(x!==0){const c=(x&&x.code)||'';say(/email-already-in-use/.test(c)?'Den Namen „'+n+'“ gibt es schon. Die Person meldet sich einmal an, dann steht sie oben unter „Anfragen“ zum Freischalten.':/operation-not-allowed|admin-restricted/.test(c)?'Firebase erlaubt gerade keine neuen Konten (Registrierung ist in der Konsole aus).':/weak-password/.test(c)?'Das Passwort ist zu schwach.':/network/.test(c)?'Keine Verbindung – bitte Internet prüfen.':'Hat nicht geklappt ('+esc(c||'Fehler')+').')}}
  finally{if(app)app.delete().catch(()=>{});TM.busy=0;bt.disabled=false}return}
 if(f.id==='tmPwF'){e.preventDefault();const m=$('#tmPwM'),bt=$('#tmPwB'),a=f.a.value,n1=f.n1.value,n2=f.n2.value,say=s=>{m.textContent=s};
  if(n1.length<8)return say('Das neue Passwort braucht mindestens 8 Zeichen.');if(n1!==n2)return say('Die beiden neuen Passwörter sind nicht gleich.');if(n1===a)return say('Das neue Passwort ist gleich dem alten.');
  const u=FB.auth&&FB.auth.currentUser;if(!u)return say('Nicht angemeldet – bitte neu anmelden.');bt.disabled=true;say('Wird geändert …');
  try{await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,a));await u.updatePassword(n1);f.reset();ADM.dirty=0;say('✓ Passwort geändert. Ab jetzt mit dem neuen Passwort anmelden.');admLog('Eigenes Passwort geändert');admToast('Passwort geändert.')}
  catch(x){const c=(x&&x.code)||'';say(/wrong-password|invalid-credential|invalid-login/.test(c)?'Das aktuelle Passwort stimmt nicht.':/too-many-requests/.test(c)?'Zu viele Versuche – bitte in ein paar Minuten nochmal.':/weak-password/.test(c)?'Das neue Passwort ist zu schwach.':/network/.test(c)?'Keine Verbindung – bitte Internet prüfen.':'Hat nicht geklappt ('+esc(c||'Fehler')+').')}
  bt.disabled=false}},true);
const CL_REPO='Tiry38/Tiry',CL_WF='homepage-claude.yml',CL_MAIL='claude@admin.velo-center.de';
AI.claude='<path d="M12 3.5l1.8 4.9 4.9 1.8-4.9 1.8L12 16.9l-1.8-4.9-4.9-1.8 4.9-1.8z"/><path d="M18.5 14.5l.8 2.1 2.2.9-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.9z"/>';ADM_ICO.claude=AI.claude;
ADM_TAB.claude=['Claude (KI)','Schreib einfach, was sich auf der Homepage ändern soll'];
ADM_GRP[2][1].unshift('claude');
HILFE.splice(1,0,['claude','Größere Änderungen mit Claude','#A78BFA','#2563EB',['Links „Claude (KI)“ öffnen.','Schreiben, was sich ändern soll – wie in einer Nachricht an Tiry.','„Senden“: Claude legt sofort los, nach 2–5 Minuten ist es live.','Gefällt es nicht: „Rückgängig“ an der Antwort tippen.']]);
function clWatch(){if(!ADM.db)return;
 if(!CL.un){try{CL.un=ADM.db.collection('claude').orderBy('ts','desc').limit(40).onSnapshot(q=>{CL.L=q.docs.map(d=>Object.assign({id:d.id},d.data())).reverse();CL.err='';clList()},e=>{CL.err=String((e&&e.code)||e);CL.L=[];clList()})}catch(e){CL.err=String(e);CL.L=[]}}
 if(CL.gh===undefined){CL.gh=null;ADM.db.doc('geheim/github').get().then(x=>{CL.gh=x.exists?x.data():null;if(ADM.tab==='claude')admRender()}).catch(()=>{CL.gh=null})}}
const clZeit=t=>{const d=new Date(t),k=d.toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'}),h=heuteK(),u=d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Berlin'});return (k===h?'heute':k===dPlus(h,-1)?'gestern':d.toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',timeZone:'Europe/Berlin'}))+', '+u+' Uhr'};
const clDauer=ms=>{const s=Math.max(0,Math.round(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const clTxt=s=>esc(String(s||'')).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
function clStufe(x){if(x.status==='fertig'||x.status==='nichts')return 4;if(x.status!=='arbeitet')return 0;const s=x.schritt||'';return s.startsWith('Wird live')?3:s.startsWith('Seite wird geprüft')?2:1}
function clMsg(x){const me=admWho(),ich=x.von===me,zur=x.typ==='zurueck';
 let h='<div class="clm du'+(ich?' ich':'')+'"><div class="clb"><header><b>'+esc(x.von||'Admin')+'</b><time>'+clZeit(x.ts)+'</time></header><p>'+(zur?'<span class="clr">↩ Rückgängig</span> ':'')+clTxt(x.txt)+'</p></div><span class="av" style="'+avCol(x.von||'A')+'">'+esc(String(x.von||'A').charAt(0))+'</span></div>';
 const st=x.status||'neu',run=st==='neu'||st==='gestartet'||st==='arbeitet',alt=Date.now()-(x.start||x.ts);
 const zurueck=(CL.L||[]).some(y=>y.typ==='zurueck'&&y.ziel===x.id&&y.status!=='fehler');
 let b='';
 if(run){const S=['Gestartet','Claude ändert','Prüfen & bauen','Live stellen'],n=clStufe(x);
  const hangt=st!=='arbeitet'&&Date.now()-x.ts>8*60e3;
  b=hangt?'<p class="clw">Der Start kam nicht an. Meist fehlt noch etwas in der Einrichtung – bitte Tiry Bescheid geben.</p><div class="cla"><button type="button" class="apill" data-clretry="'+x.id+'">Nochmal senden</button></div>'
   :'<ol class="clp">'+S.map((l,i)=>'<li class="'+(i<n?'ok':i===n?'on':'')+'">'+l+'</li>').join('')+'</ol><p class="clrun"><i></i><span>'+esc(st==='arbeitet'?(x.schritt||'Claude arbeitet'):'Claude wird gestartet')+' …</span><time class="clt" data-t0="'+(x.start||x.ts)+'">'+clDauer(alt)+'</time></p>'}
 else if(st==='fertig')b='<p>'+clTxt(x.antwort)+'</p><div class="cla">'+(zur?'':'<a class="apill" href="#start" data-aclose>Homepage ansehen →</a>')+(x.commit&&!zur?(zurueck?'<span class="cldone">zurückgenommen</span>':'<button type="button" class="apill" data-clundo="'+x.id+'">↩ Rückgängig</button>'):'')+'</div>'+(x.fertig&&x.start?'<small class="clm2">Fertig nach '+clDauer(x.fertig-x.start)+' Min.</small>':'');
 else if(st==='nichts')b='<p>'+clTxt(x.antwort)+'</p>';
 else b='<p class="clw">'+clTxt(x.antwort||'Das hat nicht geklappt. Die Homepage ist unverändert.')+'</p>'+(zur?'':'<div class="cla"><button type="button" class="apill" data-clretry="'+x.id+'">Nochmal senden</button></div>');
 return h+'<div class="clm ai st-'+st+'"><span class="av ai">'+admI('claude')+'</span><div class="clb"><header><b>Claude</b>'+(run?'<span class="clst">arbeitet</span>':st==='fertig'?'<span class="clst ok">live</span>':st==='fehler'?'<span class="clst no">nicht geklappt</span>':'')+'</header>'+b+'</div></div>'}
function clList(){if(ADM.tab!=='claude')return;const el=$('#clList');if(!el)return;const L=CL.L;
 if(CL.err)el.innerHTML='<div class="anempty"><span class="ic">'+admI('claude')+'</span><b>Chat noch nicht freigeschaltet</b><p>Die Firebase-Regeln für den Claude-Chat sind noch nicht veröffentlicht. Das macht Tiry einmalig in der Firebase-Konsole.</p></div>';
 else if(!L)el.innerHTML='<p class="admnote">Lädt …</p>';
 else if(!L.length)el.innerHTML='<div class="clempty"><b>Was soll sich auf der Homepage ändern?</b><p>Schreib es einfach auf, als würdest du es Tiry erzählen. Claude baut es ein, prüft die Seite und stellt sie live.</p><div class="clx">'+['Schreib bei „Service“ dazu, dass wir auch Lastenräder warten.','Mach die Überschrift bei „Service“ etwas größer.','Der Text bei „Über uns“ soll persönlicher klingen.'].map(t=>'<button type="button" class="apill" data-clex>'+esc(t)+'</button>').join('')+'</div></div>';
 else{const nah=el.scrollHeight-el.scrollTop-el.clientHeight<80;el.innerHTML=L.map(clMsg).join('');const sc=el.closest('.adm-b')||el;if(nah||!CL.seen){CL.seen=1;requestAnimationFrame(()=>{sc.scrollTop=sc.scrollHeight})}}
 clearInterval(CL.iv);if((L||[]).some(x=>['neu','gestartet','arbeitet'].includes(x.status)))CL.iv=setInterval(()=>{if(ADM.tab!=='claude'||$('#adm').hidden){clearInterval(CL.iv);return}document.querySelectorAll('#clList .clt').forEach(t=>{t.textContent=clDauer(Date.now()- +t.dataset.t0)})},1000)}
function clEinr(){const ok=!!(CL.gh&&CL.gh.token);
 return '<section class="acard clset"><h4>'+(ok?'✓ Claude ist eingerichtet':'Einrichtung (einmalig, macht Tiry)')+'</h4>'+
  '<ol class="clsteps"><li><b>Firebase-Regeln</b> aus <code>firebase/firestore.rules</code> in der Firebase-Konsole veröffentlichen.</li>'+
  '<li>Firebase → Authentication → Nutzer hinzufügen: <code>'+CL_MAIL+'</code> mit eigenem Passwort.</li>'+
  '<li>GitHub → <code>'+CL_REPO+'</code> → Settings → Secrets → Actions: <code>CLAUDE_CODE_OAUTH_TOKEN</code> (im Terminal <code>claude setup-token</code>), <code>FB_CLAUDE_PW</code> (Passwort aus Schritt 2), <code>WEB_TOKEN</code> (Fine-grained Token nur für <code>velo-center-web</code>, „Contents: Read and write“).</li>'+
  '<li>Fine-grained Token nur für <code>'+CL_REPO+'</code> mit „Actions: Read and write“ erstellen und hier eintragen:</li></ol>'+
  '<form id="clGhF" class="admrow" autocomplete="off"><input type="password" name="tok" placeholder="'+(ok?'neuen Token eintragen (alter bleibt sonst)':'github_pat_…')+'" autocomplete="new-password" spellcheck="false" style="flex:1 1 260px"><button class="cta" type="submit">Speichern</button>'+(ok?'<button type="button" class="apill" data-cltest>Verbindung testen</button>':'')+'</form><p class="admnote" id="clGhE"></p></section>'}
function admClaude(b){clWatch();const ok=!!(CL.gh&&CL.gh.token);
 b.innerHTML='<div class="clhero"><span class="hi">'+admI('claude')+'</span><div><h3>Sag Claude, was sich ändern soll.</h3><p>Claude baut es ein, prüft die Seite und stellt sie live – meist nach <b>2–5 Minuten</b>. Jede Änderung lässt sich mit einem Tipp zurücknehmen. Kleine Texte und Fotos gehen <b>sofort</b> über „Seite direkt bearbeiten“.</p></div>'+
  (ok?'<button type="button" class="clcog" data-clset title="Einrichtung" aria-label="Einrichtung">⚙</button>':'')+'</div>'+
  (!ok||CL.set?clEinr():'')+
  '<section class="acard clchat"><div id="clList" class="cll" aria-live="polite"></div>'+
  '<form id="clF" class="clf"><textarea name="t" rows="2" maxlength="6000" placeholder="'+(ok?'z. B. „Schreib bei Service dazu, dass wir auch Lastenräder warten.“':'Erst einrichten (oben) – dann hier schreiben.')+'"'+(ok?'':' disabled')+'></textarea><button class="clsend" type="submit" aria-label="Senden"'+(ok?'':' disabled')+'>'+admI('claude')+'<span>Senden</span></button></form>'+
  '<p class="clhint">Enter sendet · Umschalt + Enter = neue Zeile · Rechtstexte und Preise prüft Claude besonders streng · alles steht im Protokoll</p></section>';
 clList()}
async function clDispatch(id){let r;try{r=await fetch('https://api.github.com/repos/'+CL_REPO+'/actions/workflows/'+CL_WF+'/dispatches',{method:'POST',headers:{Authorization:'Bearer '+CL.gh.token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','Content-Type':'application/json'},body:JSON.stringify({ref:'main',inputs:{id}})})}catch(_){const e=new Error('netz');e.status=0;throw e}
 if(r.status!==204){const e=new Error('gh');e.status=r.status;throw e}}
const clErr=e=>({0:'Keine Verbindung zu GitHub – Internet prüfen und nochmal senden.',401:'Der GitHub-Zugang ist abgelaufen oder falsch. Tiry muss ihn unter ⚙ Einrichtung neu eintragen.',403:'Der GitHub-Zugang darf das nicht (Recht „Actions: Read and write“ fehlt). Bitte Tiry Bescheid geben.',404:'Claude-Ablauf nicht gefunden – die Einrichtung ist noch nicht fertig. Bitte Tiry Bescheid geben.',422:'GitHub hat den Start abgelehnt. Bitte Tiry Bescheid geben.'})[e&&e.status]||'Start fehlgeschlagen (GitHub '+(e&&e.status)+'). Bitte nochmal senden.';
async function clSend(txt,extra){txt=String(txt||'').trim();if(!txt||CL.busy)return false;if(!(CL.gh&&CL.gh.token)){admToast('Claude ist noch nicht eingerichtet.');return false}
 CL.busy=true;try{const ref=ADM.db.collection('claude').doc(),d=Object.assign({txt:txt.slice(0,6000),von:admWho(),ts:Date.now(),typ:'auftrag',status:'neu'},extra||{});
  await ref.set(d);admLog((d.typ==='zurueck'?'Claude, rückgängig: ':'Claude-Auftrag: ')+'„'+(txt.length>70?txt.slice(0,68)+' …':txt)+'“');
  try{await clDispatch(ref.id)}catch(e){await ref.update({status:'fehler',antwort:clErr(e)}).catch(()=>{})}return true}
 catch(_){admToast('Konnte nicht senden – bitte nochmal.');return false}finally{CL.busy=false}}
{const r2=admRender;admRender=function(){if(ADM.ok&&ADM.tab==='claude'){admNav();const t=ADM_TAB.claude;$('#admTitle').textContent=t[0];$('#admSub').textContent=t[1];admClaude($('#admBody'));return}r2()}}
$('#adm').addEventListener('click',async e=>{const t=e.target;
 if(t.closest('[data-clset]')){CL.set=!CL.set;admRender();return}
 const ex=t.closest('[data-clex]');if(ex){const a=$('#clF textarea');if(a&&!a.disabled){a.value=ex.textContent;a.focus()}return}
 if(t.closest('[data-cltest]')){const E=$('#clGhE');E.textContent='Teste …';try{const r=await fetch('https://api.github.com/repos/'+CL_REPO+'/actions/workflows/'+CL_WF,{headers:{Authorization:'Bearer '+CL.gh.token,Accept:'application/vnd.github+json'}});
  E.textContent=r.ok?'✓ Verbindung klappt – der Claude-Ablauf ist erreichbar.':r.status===404?'✕ Ablauf nicht gefunden: Datei noch nicht auf „main“ oder Token ohne Zugriff auf '+CL_REPO+'.':r.status===401?'✕ Token ungültig oder abgelaufen.':'✕ GitHub antwortet '+r.status+'.'}catch(_){E.textContent='✕ Keine Verbindung zu GitHub.'}return}
 const u=t.closest('[data-clundo]');if(u){const x=(CL.L||[]).find(y=>y.id===u.dataset.clundo);if(!x)return;if(u.dataset.sure!=='1'){u.dataset.sure='1';u.textContent='Wirklich zurücknehmen?';return}
  u.disabled=true;await clSend('„'+String(x.txt).slice(0,80)+(String(x.txt).length>80?' …':'')+'“',{typ:'zurueck',ziel:x.id});return}
 const rt=t.closest('[data-clretry]');if(rt){const x=(CL.L||[]).find(y=>y.id===rt.dataset.clretry);if(x){rt.disabled=true;await clSend(x.txt)}return}});
$('#adm').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.closest('#clF')){e.preventDefault();$('#clF').requestSubmit()}});
$('#adm').addEventListener('submit',async e=>{const F=e.target;
 if(F.id==='clF'){e.preventDefault();const v=F.t.value;if(!v.trim())return;const btn=F.querySelector('.clsend');btn.disabled=true;if(await clSend(v))F.t.value='';btn.disabled=false;F.t.focus();return}
 if(F.id==='clGhF'){e.preventDefault();const tok=F.tok.value.trim(),E=$('#clGhE');if(!/^(github_pat_|ghp_)[A-Za-z0-9_]{20,}$/.test(tok)){E.textContent='Das sieht nicht wie ein GitHub-Token aus (beginnt mit github_pat_).';return}
  try{const v={token:tok,ts:Date.now(),von:admWho()};await ADM.db.doc('geheim/github').set(v);CL.gh=v;CL.set=false;F.tok.value='';admLog('Claude-Zugang (GitHub) eingetragen');admToast('Gespeichert – Claude ist startklar.');admRender()}catch(_){E.textContent='Speichern ging nicht – sind die Firebase-Regeln veröffentlicht?'}}});

/* ---------- Bilder-Agent (Admin → Fotos): Bericht aus #bilderBericht, Start/Freigabe per GitHub-Lauf homepage-bilder.yml ---------- */
const BA={run:undefined,t:0,warte:{},weg:{},start:(()=>{try{return +sessionStorage.getItem('vc_bast')||0}catch(_){return 0}})()},BA_WF='homepage-bilder.yml';
const BAB=(()=>{try{return JSON.parse(document.getElementById('bilderBericht').textContent)||{}}catch(_){return {}}})();
/* ---------- Velo-TV (Tiry 02.12.2026): Showroom-Video nur noch bei Änderungen statt Dauer-Wächter; Ein/Aus hier im Admin ----------
   Ein/Aus = Workflow velo-tv-showroom.yml bei GitHub an/aus (gleicher Start-Zugang wie Claude/Bilder-Agent, geheim/github).
   Nach „Bestand übernehmen“ und jeder Lager-Änderung wird der Video-Bau 60 s später einmal angestoßen (mehrere Änderungen = ein Start);
   er prüft selbst, ob sich am Showroom etwas geändert hat. Aus = GitHub lehnt den Start ab, der Fernseher zeigt das letzte Video weiter. */
const TV={wf:'velo-tv-showroom.yml',an:undefined,t:0,l:0,n:0};
function tvApi(p,o){return fetch('https://api.github.com/repos/'+CL_REPO+'/actions/workflows/'+TV.wf+p,Object.assign({headers:{Authorization:'Bearer '+CL.gh.token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','Content-Type':'application/json'}},o||{}))}
function tvAnstoss(sofort){clearTimeout(TV.t);TV.t=setTimeout(()=>{if(!baGh()||TV.an===false)return;tvApi('/dispatches',{method:'POST',body:JSON.stringify({ref:'main'})}).then(r=>{if(r.status===204)admLog('Velo-TV: Prüfung auf neues Showroom-Video angestoßen')}).catch(()=>{})},sofort?1500:60000)}
function tvCard(b){const ok=!!baGh();
 if(!ok&&CL.gh!==undefined&&TV.n<4){TV.n++;setTimeout(()=>{if(ADM.tab==='dash'&&!ADM.dirty)admRender()},1500)}
 if(ok&&TV.an===undefined&&!TV.l){TV.l=1;tvApi('').then(r=>r.ok?r.json():null).then(j=>{TV.l=0;if(j)TV.an=j.state==='active';else TV.an=null;if(ADM.tab==='dash'&&!ADM.dirty)admRender()}).catch(()=>{TV.l=0;TV.an=null})}
 const s=document.createElement('section');s.className='acard tvcard';
 const txt=!ok?'Erst unter „Claude (KI)“ den Start-Zugang eintragen – dann lässt sich Velo-TV hier ein- und ausschalten.':TV.an===undefined?'Zustand wird geladen …':TV.an===null?'GitHub nicht erreichbar – später nochmal öffnen.':TV.an?'<b>Ein</b> – nach jeder Änderung am Bestand oder Lager prüft Velo-TV, ob ein neues Showroom-Video nötig ist. Ohne Änderung passiert nichts.':'<b>Aus</b> – es werden keine neuen Showroom-Videos gebaut. Der Fernseher zeigt das letzte Video weiter.';
 s.innerHTML='<h4>Velo-TV · Showroom-Video</h4><p class="admnote">'+txt+'</p>'+(ok&&typeof TV.an==='boolean'?'<button type="button" class="apill" data-tvsw>'+(TV.an?'Ausschalten':'Einschalten')+'</button>':'');
 b.appendChild(s)}
document.addEventListener('click',async e=>{const t=e.target.closest&&e.target.closest('[data-tvsw]');if(!t||!baGh())return;t.disabled=true;const an=!TV.an;
 try{let r;try{r=await tvApi(an?'/enable':'/disable',{method:'PUT'})}catch(_){throw new Error('Keine Verbindung zu GitHub.')}
  if(r.status!==204)throw new Error(r.status===401?'Start-Zugang abgelaufen – in „Claude (KI)“ neu eintragen.':'GitHub meldet Fehler '+r.status+'.');
  TV.an=an;admToast(an?'Velo-TV-Videos: Ein':'Velo-TV-Videos: Aus');admLog('Velo-TV-Videos '+(an?'eingeschaltet':'ausgeschaltet'));if(an)tvAnstoss(1)}
 catch(x){admToast(x.message)}if(ADM.tab==='dash')admRender()});
function baGh(){if(CL.gh===undefined&&ADM.db){CL.gh=null;ADM.db.doc('geheim/github').get().then(x=>{CL.gh=x.exists?x.data():null;if(ADM.tab==='fotos')admRender()}).catch(()=>{})}return CL.gh&&CL.gh.token||''}
async function baRun(force){if(!baGh()||(!force&&Date.now()-BA.t<15000))return;BA.t=Date.now();
 try{const r=await fetch('https://api.github.com/repos/'+CL_REPO+'/actions/workflows/'+BA_WF+'/runs?per_page=1',{headers:{Authorization:'Bearer '+CL.gh.token,Accept:'application/vnd.github+json'}});if(!r.ok)throw 0;BA.run=((await r.json()).workflow_runs||[])[0]||null}catch(_){BA.run=null}
 if(BA.start&&BA.run&&Date.parse(BA.run.created_at)>=BA.start-60000)baStart(0);
 baUi();const z=baZu();if(z!=='aus'&&ADM.tab==='fotos')setTimeout(()=>{if(ADM.tab==='fotos')baRun(true)},z==='start'?6000:20000)}
function baStart(t){BA.start=t;try{t?sessionStorage.setItem('vc_bast',t):sessionStorage.removeItem('vc_bast')}catch(_){}}
function baZu(){if(BA.start&&Date.now()-BA.start<240000)return 'start';if(BA.start)baStart(0);return BA.run&&BA.run.status!=='completed'?'an':'aus'}
function baUi(){const z=baZu(),on=z!=='aus',e=$('#baRun');if(e)e.innerHTML=baRunTxt();const g=$('[data-basuch]');if(g){g.disabled=on;g.innerHTML=on?'<i class="baspin bspw"></i>Sucht gerade …':'Jetzt suchen'}
 const c=$('.bacard');if(c)c.classList.toggle('baon',on);const l=$('#baLive');if(l){l.hidden=!on;l.innerHTML=on?'<i class="badot"></i>'+(z==='start'?'Startet gerade …':'Sucht gerade · seit '+clZeit(Date.parse(BA.run.run_started_at||BA.run.created_at))):''}}
function baRunTxt(){const r=BA.run;if(baZu()==='start')return '<i class="baspin"></i><b>Startet gerade</b> · GitHub bereitet den Lauf vor (dauert 20–90 Minuten)';if(r===undefined)return '';if(!r)return 'Noch kein Lauf.';const on=r.status!=='completed';
 return (on?'<i class="baspin"></i><b>Sucht gerade</b> · seit '+clZeit(Date.parse(r.run_started_at||r.created_at)):'Letzter Lauf: '+clZeit(Date.parse(r.updated_at))+' · '+(r.conclusion==='success'?'✓ fertig':'⚠ '+esc(r.conclusion||'abgebrochen')))+' · <a href="'+esc(r.html_url)+'" target="_blank" rel="noopener">Protokoll</a>'}
async function baDispatch(inputs){let r;try{r=await fetch('https://api.github.com/repos/'+CL_REPO+'/actions/workflows/'+BA_WF+'/dispatches',{method:'POST',headers:{Authorization:'Bearer '+CL.gh.token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','Content-Type':'application/json'},body:JSON.stringify({ref:'main',inputs})})}catch(_){throw new Error('Keine Verbindung zu GitHub.')}
 if(r.status!==204)throw new Error(r.status===401?'Start-Zugang abgelaufen – in „Claude (KI)“ neu eintragen.':r.status===404?'Bilder-Agent ist auf GitHub noch nicht eingerichtet.':'GitHub meldet Fehler '+r.status+'.')}
function baCard(){const B=BAB,V=admAll().filter(x=>!x.o.hidden).flatMap(x=>admEff(x).filter(f=>!f._hid)),g={mit_bild:V.filter(f=>f.bild).length,ohne_bild:V.filter(f=>!f.bild).length},u=B.unsicher||[],nz=(B.neu||[]).concat(B.ersetzt||[]).filter(x=>x.ub&&!BA.weg[x.key]),ok=!!baGh();
 const th=(src,alt,i)=>(i==null?'<span class="bath">':'<button type="button" class="bath bazb" data-bazoom="'+i+'" aria-label="'+esc(alt)+' groß ansehen">')+'<img'+WH(esc(src))+' decoding="async" src="'+esc(src)+'" alt="'+esc(alt)+'" loading="lazy">'+(i==null?'</span>':'<i class="bazi" aria-hidden="true">⤢</i></button>');
 const lk=x=>x.quelle?'<a href="'+esc(x.seite||x.quelle)+'" target="_blank" rel="noopener">Quelle</a>':'';
 return '<section class="bacard"><div class="bahd"><span class="baic">'+admSvg('fotos')+'</span><div><h4>Bilder-Agent <span id="baLive" class="balive" hidden></span></h4><p>Sucht <b>jede Nacht automatisch</b> fehlende Fotos direkt bei den Herstellern (auch über Artikelnummern und andere Shops), prüft vorhandene Fotos auf Modell und Farbe, tauscht falsche aus und räumt alte Bilder weg. <b>Alles, was er findet, ist sofort online</b> – du musst nichts bestätigen. Foto antippen = groß ansehen. Unter „Unsicher“ stehen nur Fotos, bei denen die Farbe nicht 100 % belegt ist: „✓ Richtig“ = passt, verschwindet aus der Liste. „✕ Falsch“ = fliegt raus, er sucht ein anderes.</p></div></div>'+
  '<div class="bakpi"><span><b>'+(g.mit_bild!=null?g.mit_bild:'–')+'</b><small>mit Foto</small></span><span class="'+(g.ohne_bild?'w':'')+'"><b>'+(g.ohne_bild!=null?g.ohne_bild:'–')+'</b><small>ohne Foto</small></span><span><b>'+nz.length+'</b><small>letzter Lauf neu</small></span><span><b>'+Object.values(BMAP).filter(v=>/^img\/bestand\/a-/.test(v||'')).length+'</b><small>Fotos vom Agenten</small></span></div>'+
  '<div class="barow"><p id="baRun" class="barun">'+(ok?baRunTxt():'Start-Knopf braucht den GitHub-Zugang aus „Claude (KI)“ – nachts läuft er trotzdem.')+'</p>'+(ok?'<button type="button" class="cta" data-basuch>Jetzt suchen</button>':'')+'</div>'+
  (B.ts?'<p class="admnote">Stand Bericht: '+clZeit(B.ts)+' · gesucht '+(B.gesucht||0)+', nachgeprüft '+(B.geprueft||0)+'. Neue Fotos sind nach dem Lauf in 1–2 Minuten live (Seite neu laden).</p>':'<p class="admnote">Der erste Lauf kommt heute Nacht (ca. 2–3 Uhr) – oder jetzt per „Jetzt suchen“.</p>')+
  (u.length?'<h5>Zur Freigabe</h5><div class="balist">'+u.map(x=>'<div class="bai">'+th(x.bild,x.label)+'<div class="bat"><b>'+esc(x.label)+'</b><small>'+esc(x.grund||'')+'</small><span class="bal">'+lk(x)+(x.jetzt?' · bisher anderes Foto':'')+'</span><div class="baa">'+(BA.warte[x.key]?'<span class="cldone">'+BA.warte[x.key]+'</span>':ok?'<button type="button" class="cta sm" data-baok="'+esc(x.key)+'">✓ Übernehmen</button><button type="button" class="ghost sm" data-bano="'+esc(x.key)+'">✕ Ablehnen</button>':'')+'</div></div></div>').join('')+'</div>':'')+
  (nz.length?'<h5>Unsicher – bitte kurz ansehen</h5><div class="banew">'+(BA.nz=nz.slice(-24).reverse()).map((x,i)=>'<figure>'+th(x.bild,x.label,i)+'<figcaption>'+esc(x.label)+(x.ub?'<em class="baub">Farbe nicht 100 % belegt</em>':'')+'</figcaption>'+(BA.warte[x.key]?'<span class="cldone">'+BA.warte[x.key]+'</span>':ok?'<span class="bafxs"><button type="button" class="bafx baja" data-bayes="'+esc(x.key)+'">✓ Richtig</button><button type="button" class="bafx" data-bano="'+esc(x.key)+'">✕ Falsch</button></span>':'')+'</figure>').join('')+'</div>':'')+
  ((B.entfernt||[]).length?'<p class="admnote">Entfernt (falsches Foto): '+B.entfernt.map(x=>esc(x.label)).join(' · ')+'</p>':'')+'</section>'}
function baZoom(i){const x=(BA.nz||[])[i];if(!x)return;let o=document.getElementById('baZ');if(o)o.remove();o=document.createElement('div');o.id='baZ';o.className='baz';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',x.label);
 let h='';try{h=new URL(x.seite||x.quelle).hostname.replace(/^www\./,'')}catch(_){}
 o.innerHTML='<div class="bazbox"><button type="button" class="bazx" data-bazclose aria-label="Schließen">✕</button><div class="bazimg"><img'+WH(esc(x.bild))+' loading="lazy" decoding="async" src="'+esc(x.bild)+'" alt="'+esc(x.label)+'"></div><div class="baztx"><b>'+esc(x.label)+'</b>'+(x.ub?'<em class="baub">Farbe nicht 100 % belegt</em>':'<em class="bazok">Modell + Farbe belegt</em>')+(x.grund?'<p>'+esc(x.grund)+'</p>':'')+(h?'<p class="bazq">Quelle: '+(x.seite&&/^https:/.test(x.seite)?'<a href="'+esc(x.seite)+'" target="_blank" rel="noopener">'+esc(h)+'</a>':esc(h))+'</p>':'')+'</div></div>';
 document.body.appendChild(o);o.querySelector('.bazx').focus()}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const z=t.closest('[data-bazoom]');if(z){baZoom(+z.dataset.bazoom);return}const o=document.getElementById('baZ');if(o&&(t===o||t.closest('[data-bazclose]')))o.remove()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=document.getElementById('baZ');if(o)o.remove()}});
document.addEventListener('click',async e=>{const t=e.target;if(!t.closest||!t.closest('.bacard'))return;
 const go=t.closest('[data-basuch]');if(go){go.disabled=true;try{await baDispatch({aktion:'suchen'});baStart(Date.now());baUi();admToast('Bilder-Agent startet – das dauert je nach Anzahl 20–90 Minuten.');admLog('Bilder-Agent gestartet');setTimeout(()=>baRun(true),6000)}catch(x){admToast(x.message);go.disabled=false}return}
 const y=t.closest('[data-bayes]');if(y){const k=y.dataset.bayes;y.disabled=true;try{await baDispatch({aktion:'richtig',key:k});BA.weg[k]=1;admLog('Bilder-Agent: Foto als richtig bestätigt');admToast('Als richtig gespeichert – der Agent lässt dieses Foto ab jetzt in Ruhe.');if(ADM.tab==='fotos')admRender()}catch(x){admToast(x.message);y.disabled=false}return}
 const a=t.closest('[data-baok],[data-bano]');if(a){const ja=!!a.dataset.baok,k=a.dataset.baok||a.dataset.bano;a.disabled=true;
  try{await baDispatch({aktion:ja?'uebernehmen':'ablehnen',key:k});BA.warte[k]=ja?'wird übernommen …':'wird entfernt …';admLog('Bilder-Agent: Foto '+(ja?'übernommen':'als falsch markiert'));admToast(ja?'Wird übernommen – in 2–3 Minuten live.':'Foto fliegt raus (2–3 Minuten), der Agent sucht beim nächsten Lauf ein anderes.');if(ADM.tab==='fotos')admRender()}catch(x){admToast(x.message);a.disabled=false}}});
/* ---------- Rad teilen: Auswahl wie bei Apps ---------- */
const SHI={wa:'<path d="M20.5 3.5A11 11 0 0 0 3.2 16.8L2 22l5.3-1.4A11 11 0 1 0 20.5 3.5zM12 20a8.9 8.9 0 0 1-4.6-1.3l-.3-.2-3.1.8.8-3-.2-.3A9 9 0 1 1 12 20zm4.9-6.7c-.3-.1-1.6-.8-1.8-.9-.3-.1-.4-.1-.6.1l-.8 1c-.2.2-.3.2-.6.1a7.3 7.3 0 0 1-3.6-3.2c-.3-.5.3-.4.8-1.4.1-.2 0-.3 0-.5l-.8-2c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.6-.3z" fill="currentColor" stroke="none"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',sms:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>',
 fb:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5z" fill="currentColor" stroke="none"/>',tg:'<path d="M21.5 4.2 2.9 11.4c-.9.4-.9 1.4 0 1.7l4.6 1.5 1.8 5.6c.2.7 1.1.9 1.6.4l2.6-2.4 4.8 3.5c.6.4 1.4.1 1.6-.6L22.9 5.6c.2-1-.6-1.8-1.4-1.4zM9.6 14.2l8.6-7.1-6.9 8.4-.4 3z" fill="currentColor" stroke="none"/>',
 link:'<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
 x:'<path d="M4 4l16 16M20 4 4 20"/>'};
function shOpen(m,url,t){let el=$('#shs');if(!el){el=document.createElement('div');el.id='shs';el.className='shs';el.hidden=true;document.body.append(el)}
 const v=m.v[LG.vi]||m.v[0]||{},img=fotoSrc(v.bild||'')||'',txt=t+(v.angebot?' – jetzt im Angebot':'')+'\n'+url,E=encodeURIComponent;
 const o=(k,l,c,href,attr)=>'<a href="'+href+'" '+(attr||'target="_blank" rel="noopener"')+' data-noan="1" data-shk="'+k+'"><span class="si" style="--c:'+c+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+SHI[k]+'</svg></span>'+l+'</a>';
 el.innerHTML='<div class="shs-bg" data-shx></div><div class="shs-p" role="dialog" aria-modal="true" aria-labelledby="shsT"><button type="button" class="shs-x" data-shx aria-label="Schließen">×</button>'+
  '<div class="shs-h">'+(img?'<img'+WH(esc(img))+' loading="lazy" decoding="async" src="'+esc(img)+'" alt="">':'')+'<div><small>Rad teilen</small><b id="shsT">'+esc(m.marke+' '+m.modell)+'</b></div></div><div class="shs-g">'+
  o('wa','WhatsApp','#25D366','https://wa.me/?text='+E(txt))+o('mail','E-Mail','#2563EB','mailto:?subject='+E(m.marke+' '+m.modell+' – Velocenter Hessert')+'&body='+mB('Schau mal, dieses Rad gibt es beim Velocenter Hessert in Wörth am Rhein:\n\n'+txt),' ')+
  o('sms','SMS','#10B981','sms:?&body='+E(txt),' ')+o('fb','Facebook','#1877F2','https://www.facebook.com/sharer/sharer.php?u='+E(url))+o('tg','Telegram','#229ED9','https://t.me/share/url?url='+E(url)+'&text='+E(t))+
  o('x','X','#111111','https://twitter.com/intent/tweet?text='+E(t)+'&url='+E(url))+'<button type="button" data-shk="link" data-shc><span class="si" style="--c:#1B1E25"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+SHI.link+'</svg></span>Link kopieren</button>'+
  (navigator.share?'<button type="button" data-shk="mehr" data-shm><span class="si" style="--c:#B87333"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">'+SHI.more+'</svg></span>Weitere Apps</button>':'')+
  '</div><div class="shs-l"><input readonly value="'+esc(url)+'" aria-label="Link zum Rad"><button type="button" data-shc>Kopieren</button></div></div>';
 el._d={t,url,m};el.hidden=false;requestAnimationFrame(()=>el.classList.add('on'));setTimeout(()=>{const x=$('.shs-x',el);if(x)x.focus()},50)}
function shClose(){const el=$('#shs');if(!el||el.hidden)return;el.classList.remove('on');setTimeout(()=>{el.hidden=true},280);const b=$('#lgm [data-share]');if(b)b.focus()}
document.addEventListener('click',async e=>{const el=$('#shs');if(!el||el.hidden||!el.contains(e.target))return;const t=e.target;
 if(t.closest('[data-shx]')){shClose();return}
 const k=t.closest('[data-shk]');if(k){anHit('c_share');anHit('sh_'+k.dataset.shk);/* welches Rad über welchen Weg geteilt (Tiry 01.12.2026) */try{const r=rk(el._d.m),q=k.dataset.shk;anHit('shr_'+r);anHit((q==='wa'?'shw_':q==='mail'?'shm_':'sho_')+r)}catch(_){}}
 if(t.closest('[data-shm]')){try{await navigator.share({title:el._d.t,text:el._d.t,url:el._d.url})}catch(_){}return}
 const c=t.closest('[data-shc]');if(c){let ok=false;try{await navigator.clipboard.writeText(el._d.url);ok=true}catch(_){const i=$('.shs-l input',el);i.select();try{ok=document.execCommand('copy')}catch(__){}}
  const bt=$('.shs-l button',el);bt.textContent=ok?'Kopiert ✓':'Bitte markieren';bt.classList.toggle('ok',ok);setTimeout(()=>{bt.textContent='Kopieren';bt.classList.remove('ok')},2200);return}
 if(k)setTimeout(shClose,300)});
addEventListener('keydown',e=>{const el=$('#shs');if(e.key==='Escape'&&el&&!el.hidden){e.stopImmediatePropagation();shClose()}},true);

function admHook(n){if(!ADM.db){if(n<60&&!FBC)setTimeout(()=>admHook(n+1),500);return}
 ADM.db.doc('site/bewertungen').onSnapshot(x=>{ADM.bew=x.exists?x.data():null;bewRender(ADM.bew)},()=>{});
 ADM.db.doc('site/livegang').onSnapshot(x=>{ADM.live=x.exists?x.data():{};if(!$('#adm').hidden&&ADM.tab==='livegang')admRender()},()=>{});
 ADM.db.doc('site/protokoll').onSnapshot(x=>{ADM.prot=x.exists?x.data():{items:[]};if(!$('#adm').hidden&&ADM.tab==='protokoll')admRender()},()=>{})}
admHook(0);
merkUI();

go(true);
})();


/* Tempo: Dauer-Animationen nur, wenn sichtbar; Hintergrund steht beim Scrollen still */
(function(){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('apz',!e.isIntersecting)),{rootMargin:'120px 0px'});
 const reg=()=>document.querySelectorAll('.view>*,.foot').forEach(el=>{if(!el._apz){el._apz=1;io.observe(el)}});reg();setTimeout(reg,3000);
 /* 16.11.2026: Klasse nur an den 3 Hintergrund-Ebenen statt an <html> (sonst rechnete jeder Scroll-Start/-Stopp alle <i> der Seite neu) */
 const BGE=document.querySelectorAll('.sky,.blobs,.ribbons'),bgS=on=>BGE.forEach(e=>e.classList.toggle('scr',on));
 let st=0;addEventListener('scroll',()=>{if(!st)bgS(true);clearTimeout(st);st=setTimeout(()=>{bgS(false);st=0},180)},{passive:true});
 document.addEventListener('visibilitychange',()=>bgS(document.hidden));})();
/* Menü-Vorschau (15.11.2026, Tiry): Übersicht des Reiters beim Drüberfahren – nur PC mit Maus ab 1181 px */
(function(){
const n=document.getElementById('nav');if(!n)return;
const mq=matchMedia('(min-width:1181px)'),hov=matchMedia('(hover:hover)');
const AR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const cta=(a,b)=>`<div class="lbp-cta"><a href="${a[1]}">${a[0]}${AR}</a>${b?`<a href="${b[1]}">${b[0]}</a>`:''}</div>`;
const ls=(k,it)=>`<ol class="lbp-ls">${it.map((t,i)=>`<li><a href="#${k}" tabindex="-1" data-lbq="${k}|${Q[k]&&Q[k][i]||'^'}"><i aria-hidden="true"></i>${t}</a></li>`).join('')}</ol>`;
/* Sprungziele je Punkt (Tiry 15.11.2026): Klick führt direkt zum Thema im Reiter. '^' = oben, '#id' = Element, sonst Textanfang einer Überschrift/eines Elements */
const Q={start:['^','Hier schraubt','Das sagen unsere Kunden','#besuch'],service:['Beratung & Probefahrt','Inspektion & Reparatur','Termin anfragen','Dein Traumrad'],marken:['Acht Marken','Gutes Zubehör'],lager:['#lgDeals','Rad-Finder','Sofort verfügbar'],isy:['Unsere i:SY','Warum zu uns','Der erste und einzige'],treffen:['Von 100 Fans','Fünf Treffen','i:SY-Treffen wieder'],dreirad:['Welcher Easy Rider','Kompakt, komfortabel','Der Klassiker','Stell dir deinen Easy Rider'],kontakt:['Hartmannstraße 25','Schreib uns direkt']};
const nz=t=>String(t).replace(/[\u00ad\s]+/g,'').toLowerCase();
function lbFind(s,q){if(q.startsWith('#'))return document.getElementById(q.slice(1));if(/^Termin anfragen/i.test(q))return document.getElementById('tf');/* Termin = immer direkt zum Formular (Tiry 15.11.2026) */const z=nz(q);
 const m=[...s.querySelectorAll('h1,h2,h3,h4')].find(e=>nz(e.textContent).startsWith(z))||[...s.querySelectorAll('div,p,span,b,strong,button')].filter(e=>e.offsetParent&&nz(e.textContent).startsWith(z)).pop();
 if(!m)return null;let el=m;const mt=m.getBoundingClientRect().top;
 while(el.parentElement&&el.parentElement!==s&&mt-el.parentElement.getBoundingClientRect().top<110)el=el.parentElement;return el}
function lbJump(v,q,sm){const s=document.querySelector('main > section.view[data-v="'+v+'"]');if(!s)return;
 if(q==='^'){scrollTo({top:0,behavior:sm?'smooth':'auto'});return}
 const t=lbFind(s,q);if(!t)return;let n=0,stop=0;const st=()=>{stop=1};['wheel','touchstart','keydown'].forEach(e=>addEventListener(e,st,{once:true,passive:true}));
 const go=b=>{if(stop)return;const H=((document.querySelector('.hdr')||{}).offsetHeight||80)+18,y=Math.max(0,Math.round(t.getBoundingClientRect().top+scrollY-H));
  if(Math.abs(scrollY-y)>6)scrollTo({top:y,behavior:b?'smooth':'auto'});if(++n<5)setTimeout(()=>go(false),n===1?(b?900:350):400)};go(sm)}
const tx=(ey,hh,p,k,it,c,x)=>`<div class="lbp-tx"><div class="lbp-ey">${ey}</div><h3 class="lbp-h">${hh}</h3>${p?`<p class="lbp-p">${p}</p>`:''}<div class="lbp-on">Auf dieser Seite</div>${ls(k,it)}${x||''}${c}</div>`;
/* Jahrgänge der i:SY-Treffen (Tiry 15.11.2026): Klick = Galerie mit diesem Jahr gefiltert */
const yr=ys=>`<div class="lbp-on">Jahrgänge</div><div class="lbp-yr">${ys.map(y=>`<a href="#treffen" tabindex="-1" data-lbq="treffen|#tgY" data-tgy="${y}"${y==='2024'?' class="rk" title="2024: Weltrekord"':''}>${y==='2024'?'<i aria-hidden="true">★</i>':''}${y}</a>`).join('')}</div>`;
const M=['ktm','isy','gudereit','vdv','qio','vanraam','victoria','stevens'];
const P={
start:tx('Start · Familienbetrieb seit 1995','<span style="white-space:nowrap">E-Bike &amp;</span> <span style="white-space:nowrap">E-Dreirad-Spezialist</span><br><span class="gt it">mit eigener Werkstatt.</span>','E-Bikes zum Probefahren und ein Bosch Service Center in Wörth.','start',['Showroom: E-Bikes zum Probefahren','Hier schraubt der Chef noch selbst','Das sagen unsere Kunden bei Google','Besuch uns: Hartmannstraße 25'],cta(['Zur Startseite','#start'],['Termin','#termin']))+
 `<div class="lbp-vi"><div class="lbp-ph"><img width="1280" height="722" loading="lazy" decoding="async" src="img/laden-innen-640.webp" alt=""></div></div>`,
service:tx('Service · Bosch Service Center','Wir überzeugen<br><span class="gt it">mit Service.</span>','Beratung, Werkstatt und clevere Bezahlung aus einer Hand.','service',['Beratung &amp; Probefahrt','Inspektion &amp; Reparatur','Termin anfragen in 30 Sekunden','0 % Finanzierung, ENRA-Versicherung, Dienstrad-Leasing'],cta(['Zum Service','#service'],['Termin','#termin']))+
 `<div class="lbp-vi"><div class="lbp-blob"></div><img width="894" height="900" loading="lazy" decoding="async" class="lbp-cut" src="img/sattelueberzug-560.webp" alt="" style="width:200px;left:64px;top:22px"><div class="lbp-tag" style="right:-14px;bottom:2px"><b>–20<i>€</i></b><span><em>Winter-Aktion</em>auf jede Inspektion<strong><i>+</i> Sattelüberzug geschenkt</strong><strong><i>✓</i> Checkliste + Bosch Servicebericht</strong><u>Nur Marken-Fahrräder mit Bosch-Antrieb</u></span></div></div>`,
marken:tx('Marken','Top-Marken.<br><span class="gt it">Große Auswahl.</span>','Von KTM bis i:SY: acht Marken, dazu gutes Zubehör.','marken',['Acht Marken. Ein Laden.','Gutes Zubehör macht den Unterschied.'],cta(['Zu den Marken','#marken']))+
 `<div class="lbp-lg">${M.map(m=>`<a href="#marken" tabindex="-1"><img${WH('img/marke-'+m+'.svg')} loading="lazy" decoding="async" src="img/marke-${m}.svg" alt=""></a>`).join('')}</div>`,
lager:tx('Auf Lager · Live','Sofort da.<br><span class="gt it">Sofort Probe fahren.</span>','Diese Räder stehen jetzt bei uns in Wörth: ansehen, reservieren, Probe fahren.','lager',['Sonderangebote: nur solange vorrätig','Rad-Finder: Was passt zu mir?','Bestand mit Suche und Filter'],cta(['Zum Lager','#lager']))+
 `<div class="lbp-vi" data-lgvi><div class="lbp-blob"></div><span class="lbp-live" style="left:14px;top:14px"><i></i>LIVE</span></div>`,
isy:tx('i:SY Experte · seit 2015','i:SY Händler<br><span class="gt it">mit Leib und Seele.</span>','Über 1.000 i:SY haben wir seit 2015 verkauft.','isy',['Unsere i:SY Testflotte','Warum zu uns für dein i:SY?','Der erste und einzige i:SY Werbe-Bus'],cta(['Zum i:SY Experten','#isy']))+
 `<div class="lbp-vi"><div class="lbp-ph"><img width="1600" height="1200" loading="lazy" decoding="async" src="img/isy-ausstellung-640.webp" alt=""></div><img width="360" height="360" loading="lazy" decoding="async" class="lbp-cut" src="img/isy-experte-rund.webp" alt="" style="width:108px;right:-12px;bottom:-14px"></div>`,
treffen:tx('i:SY Treffen · 2017–2024','Wir haben den<br><span class="gt it">Weltrekord.</span>','09.06.2024: die längste statische Fahrrad-Schlange einer Marke, bestätigt vom RID.','treffen',['Von 100 Fans zum Weltrekord','Fünf Treffen. Unzählige Momente.','i:SY-Treffen wieder ein toller Erfolg'],cta(['Zum i:SY Treffen','#treffen']),yr(['2024','2023','2022','2019','2017']))+
 `<div class="lbp-vi"><div class="lbp-ph"><img width="800" height="600" loading="lazy" decoding="async" src="img/treffen-luft-640.webp" alt=""></div><img width="700" height="700" loading="lazy" decoding="async" class="lbp-cut" src="img/weltrekord-button.webp" alt="" style="width:112px;right:-14px;bottom:-12px"></div>`,
dreirad:tx('E-Dreiräder · Van Raam','Sicher auf<br><span class="gt it">drei Rädern.</span>','Easy Rider Compact Plus und Easy Rider 3: bequem wie im Sessel.','dreirad',['Welcher Easy Rider passt zu dir?','Compact Plus: kompakt, komfortabel, voll ausgestattet','Easy Rider 3: der Klassiker','Stell dir deinen Easy Rider zusammen'],cta(['Zu den E-Dreirädern','#dreirad']))+
 `<div class="lbp-vi"><div class="lbp-blob"></div><img width="1600" height="1193" loading="lazy" decoding="async" class="lbp-cut" src="img/p-vanraam-600.webp" alt="" style="width:290px;left:22px;top:20px"></div>`,
kontakt:tx('Kontakt','Fragen?<br><span class="gt it">Wir sind da.</span>','<span class="lbp-hr"><b>Mo, Di, Do, Fr</b><span>9:00–12:00 · 14:30–18:00</span><b>Sa</b><span>9:00–12:00</span><b>Mi, So</b><span>geschlossen</span></span>','kontakt',['Hartmannstraße 25, Nähe TÜV','Schreib uns direkt'],cta(['Zum Kontakt','#kontakt'],['Termin','#termin']))+
 `<div class="lbp-vi"><div class="lbp-ph"><img width="800" height="600" loading="lazy" decoding="async" src="img/fassade.webp" alt=""></div></div>`
};
const ord=[...n.querySelectorAll('a[data-r]')].map(a=>a.dataset.r);
const eur=v=>v.toLocaleString('de-DE')+' €';
let LGB=null,LGK=null,LGF=null,lgI=0,lgT=0;
/* Menü-Vorschau Lager nimmt denselben Bestand wie die Seite (Tiry 19.11.2026): zuletzt hochgeladener Veloport-Bestand
   (Firebase) + Admin-Änderungen; nur ohne Datenbank der Datei-Stand. Baut neu, sobald sich der Bestand ändert. */
function lgPrep(){let q=null;try{q=window.vcLager&&window.vcLager()}catch(_){}
 if(!q){if(!LGF){LGF={}; try{LGF=JSON.parse(document.getElementById('bestandData').textContent)}catch(_){}}q={k:[LGF],d:()=>LGF}}
 if(LGB&&LGK&&q.k.length===LGK.length&&q.k.every((v,i)=>v===LGK[i]))return;LGK=q.k;LGB=[];lgI=0;
 const vi0=pan.querySelector('[data-lgvi]');vi0.querySelectorAll('.lbp-bk,.lbp-cap').forEach(e=>e.remove());
 let D={};try{D=q.d()||{}}catch(_){}
 const R=D.raeder||[],seen=new Set(),pick=[];
 R.forEach(r=>(r.farben||[]).forEach(v=>{if(v.status==='lager'&&v.bild&&!seen.has(r.marke)){seen.add(r.marke);pick.push({m:r.marke,n:r.modell,b:v.bild,p:v.preis,o:v.angebot})}}));
 /* Tiry 03.12.2026: immer zuerst ein KTM */pick.sort((a,b)=>(/^KTM$/i.test(b.m)?1:0)-(/^KTM$/i.test(a.m)?1:0));LGB=pick.slice(0,8);const vi=pan.querySelector('[data-lgvi]');
 LGB.forEach(x=>{const im=document.createElement('img');im.className='lbp-bk';im.alt='';im.decoding='async';im.dataset.src=x.b;vi.appendChild(im);x.el=im});
 const cap=document.createElement('span');cap.className='lbp-cap';vi.appendChild(cap);
 if(D.stand)pan.querySelector('[data-lgvi] .lbp-live').innerHTML='<i></i>LIVE · Stand '+D.stand.slice(0,6)}
function lgShow(i){if(!LGB||!LGB.length)return;lgI=(i+LGB.length)%LGB.length;const x=LGB[lgI],nx=LGB[(lgI+1)%LGB.length];
 [x,nx].forEach(y=>{if(!y.el.src)y.el.src=y.el.dataset.src});
 /* Bild und Text nur gemeinsam wechseln, sobald das Bild geladen ist (Tiry 03.12.2026: Text „Van Raam“ stand unter dem alten Rad) */
 const me=lgI;if(!(x.el.complete&&x.el.naturalWidth)){x.el.decode().then(()=>{if(lgI===me)lgShow(me)},()=>{});return}
 LGB.forEach(y=>y.el.classList.toggle('on',y===x));
 pan.querySelector('.lbp-cap').innerHTML=`<span class="m">${x.m} ${x.n}</span>`+(x.o&&x.p>x.o?`<small class="uvp">UVP</small> <s>${eur(x.p)}</s><em>${eur(x.o)}</em>`:(x.p?`<b>${eur(x.p)}</b>`:''))}
function lgRun(on){clearInterval(lgT);if(!on)return;lgPrep();lgI=0;lgShow(0);lgT=setInterval(()=>lgShow(lgI+1),2800)}
let pan=null;const pg={};
function init(){if(pan)return;pan=document.createElement('div');pan.className='lbp';pan.id='lbp';pan.setAttribute('aria-hidden','true');
pan.innerHTML='<div class="lbp-box"></div>'+Object.keys(P).map(k=>`<div class="lbp-pg" data-k="${k}">${P[k]}</div>`).join('');
document.body.appendChild(pan);pan.querySelectorAll('.lbp-pg').forEach(e=>pg[e.dataset.k]=e);
if(window.ResizeObserver){const ro=new ResizeObserver(fit);Object.values(pg).forEach(e=>ro.observe(e))}
pan.querySelectorAll('img').forEach(i=>i.addEventListener('load',fit));
pan.addEventListener('pointerleave',leave);pan.addEventListener('pointerenter',()=>clearTimeout(tClose));
pan.addEventListener('click',e=>{const L=e.target.closest('[data-lbq]');if(L){e.preventDefault();e.stopPropagation();close();if(L.dataset.tgy&&window.tgYear)tgYear(L.dataset.tgy);const [v,q]=L.dataset.lbq.split('|'),sv=document.querySelector('main > section.view:not([hidden])');
 if(sv&&sv.dataset.v===v)lbJump(v,q,true);else{location.hash=v;setTimeout(()=>lbJump(v,q,false),640)}return}
 if(e.target.closest('a'))close()})}
let cur=null,tOpen=0,tClose=0;
function open(a){if(document.body.classList.contains('menu'))return;init();
 const k=a.dataset.r;if(!pg[k]){close();return}
 const g=pg[k],w=g.offsetWidth,hh=g.offsetHeight;
 const nr=n.getBoundingClientRect(),ar=a.getBoundingClientRect();
 let x=ar.left+ar.width/2-w/2;x=Math.max(16,Math.min(x,innerWidth-w-16));
 pan.style.top=(nr.bottom+14)+'px';
 if(!pan.classList.contains('on')){pan.style.transition='none';pan.style.left=x+'px';pan.style.width=w+'px';pan.style.height=hh+'px';void pan.offsetWidth;pan.style.transition=''}
 else{pan.style.left=x+'px';pan.style.width=w+'px';pan.style.height=hh+'px'}
 const dir=cur?Math.sign(ord.indexOf(k)-ord.indexOf(cur)):0;
 Object.values(pg).forEach(e=>{if(e!==g){e.style.setProperty('--dx',(-dir*24)+'px');e.classList.remove('on');e.querySelectorAll('a').forEach(l=>l.tabIndex=-1)}});
 g.style.setProperty('--dx',(dir*24)+'px');void g.offsetWidth;g.classList.add('on');g.querySelectorAll('.lbp-cta a').forEach(l=>l.tabIndex=0);
 lgRun(k==='lager');pan.classList.add('on');pan.setAttribute('aria-hidden','false');cur=k;
}
function close(){if(!pan)return;lgRun(false);pan.classList.remove('on');Object.values(pg).forEach(e=>e.classList.remove('on'));pan.setAttribute('aria-hidden','true');cur=null}
const fit=()=>{if(!cur||!pan)return;const g=pg[cur];pan.style.width=g.offsetWidth+'px';pan.style.height=g.offsetHeight+'px'};
const ok=()=>mq.matches&&hov.matches;
n.querySelectorAll('a[data-r]').forEach(a=>{
 a.addEventListener('pointerenter',()=>{if(!ok())return;clearTimeout(tClose);clearTimeout(tOpen);tOpen=setTimeout(()=>open(a),cur?0:110)});
 a.addEventListener('focus',()=>{if(mq.matches){open(a)}});
 a.addEventListener('click',()=>{clearTimeout(tOpen);close()});
});
var leave=()=>{clearTimeout(tOpen);clearTimeout(tClose);tClose=setTimeout(close,260)};
n.addEventListener('pointerleave',leave);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur){close();const a=n.querySelector('a:focus');if(a)a.blur()}});
document.addEventListener('focusin',e=>{if(cur&&!n.contains(e.target)&&!pan.contains(e.target))close()});
{let lf=0;addEventListener('scroll',()=>{if(lf)return;lf=1;requestAnimationFrame(()=>{lf=0;if(cur&&Math.abs(scrollY-(window.__lbY||0))>80)close();window.__lbY=scrollY})},{passive:true})}
mq.addEventListener('change',()=>{if(!mq.matches)close()});
})();
