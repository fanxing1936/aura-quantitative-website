{
const A=window.AURA,root=document.body.dataset.root||'',$=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
const link=p=>A.link?A.link(p):root+p;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=(v,d)=>(v<0?'−':'+')+(d===undefined?Math.abs(v):Math.abs(v).toFixed(d));
const STATUS={passed:'Passed',marginal:'Marginal',failed:'Not passed',progress:'In progress'};
/* one ink per study, from the palette in studies/list.js */
const inks=s=>{const k=A.inks[s.ink];return k?`--hue:${k[0]};--hue-text:${k[1]};--hue-sea:${k[2]}`:''};
const stamp=s=>`<div class="stamp ${s}" role="img" aria-label="Status: ${STATUS[s]}"><span>${STATUS[s]}</span></div>`;
/* draw now, and again whenever the element changes width */
const fit=(el,draw)=>{let w=0;const go=()=>{if(el.clientWidth&&el.clientWidth!==w){w=el.clientWidth;draw(el)}};go();new ResizeObserver(go).observe(el)};

/* torn edges */
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647-.5;
function fractal(a,b,amp,depth){if(!depth)return[a];const m=(a+b)/2+rnd()*amp;return[...fractal(a,m,amp*.56,depth-1),...fractal(m,b,amp*.56,depth-1)]}
const poly=(p,side,h,unit)=>'polygon('+[[side,0],...p,[side,h]].map(q=>q[0].toFixed(2)+unit+' '+q[1].toFixed(2)+unit).join(',')+')';
/* cut an element in two along a line at `at` percent of its width */
function cut(el,at,rough,depth){
  const e=fractal(at,at,rough,depth);e.push(at);const p=e.map((x,i)=>[x,i/(e.length-1)*100]);
  el.style.setProperty('--cl',poly(p,0,100,'%'));el.style.setProperty('--cr',poly(p,100,100,'%'));
}

/* ---------- study 01: the plate that opens and closes ---------- */
const hero=$('.hero');
if(hero&&A.gap){
  const G=A.gap.weekly,range=$('#week'),line=$('#line'),play=$('#play'),n=G.length,start=Date.parse(A.gap.start+'T00:00:00Z');
  const fmt=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
  const dayOf=i=>i===n-1?fmt.format(new Date(A.gap.last+'T00:00:00Z')):'week to '+fmt.format(new Date(start+i*6048e5));
  range.max=n-1;
  const tear=()=>{ /* one edge shared by both halves, so they fit when the gap is zero */
    const w=hero.clientWidth+52,h=hero.clientHeight+52,c=w/2;seed=11;
    const e=fractal(0,0,Math.min(46,w*.05),8);e.push(0);
    const pt=e.map((x,i)=>[c+x,i/(e.length-1)*h]),rim=s=>pt.map(([x,y])=>[x+s*(2.2+Math.abs(rnd())*7),y]),back=rim(-1),fore=rim(1);
    const set=(k,p,side)=>hero.style.setProperty(k,poly(p,side,h,'px'));
    set('--ls',back,0);set('--lr',pt,0);set('--rs',fore,w);set('--rr',pt,w);
  };
  /* gap in percent -> width of the tear */
  const open=g=>{const w=hero.clientWidth,k=w<700?w*.028:w*.0145;hero.style.setProperty('--open',(Math.abs(g)*k).toFixed(1)+'px');hero.style.setProperty('--drop',(g*w*.0016).toFixed(1)+'px')};
  let px,py;
  const drawLine=()=>{
    const w=line.clientWidth,h=line.clientHeight,m=5.6;px=i=>i/(n-1)*w;py=g=>h/2-g/m*(h/2-2);line.setAttribute('viewBox',`0 0 ${w} ${h}`);
    line.innerHTML=`<line x1="0" x2="${w}" y1="${h/2}" y2="${h/2}" stroke="#f1eee6" stroke-opacity=".35"/><polyline fill="none" stroke="#f1eee6" stroke-width="1.3" stroke-linejoin="round" points="${G.map((g,i)=>px(i).toFixed(1)+','+py(g).toFixed(1)).join(' ')}"/><line id="here" style="stroke:var(--hue-sea)" stroke-width="5"/><circle id="dot" r="6" fill="#f1eee6"/>`;
  };
  const show=i=>{
    const g=G[i],a=Math.abs(g).toFixed(2)+'%',t=$('#here'),x=px(i);
    $('#gap').textContent=Math.abs(g)<.05?'The two classes cost the same':`Class A cost ${a} ${g>0?'more':'less'} than class C`;
    $('#day').textContent=dayOf(i);range.value=i;range.setAttribute('aria-valuetext',$('#gap').textContent+', '+dayOf(i));
    t.setAttribute('x1',x);t.setAttribute('x2',x);t.setAttribute('y1',py(0));t.setAttribute('y2',py(g));$('#dot').setAttribute('cx',x);$('#dot').setAttribute('cy',py(g));open(g);
  };
  let now=n-1,raf=0;
  const stop=()=>{cancelAnimationFrame(raf);raf=0;play.textContent='Play from 2015'};
  const run=ms=>{stop();play.textContent='Pause';const t0=performance.now(),step=t=>{const p=Math.max(0,Math.min(1,(t-t0)/ms));now=Math.round(p*(n-1));show(now);if(p<1)raf=requestAnimationFrame(step);else stop()};raf=requestAnimationFrame(step)};
  play.addEventListener('click',()=>raf?stop():run(16000));
  range.addEventListener('input',()=>{stop();now=+range.value;show(now)});
  /* play it once, the first time the plate is on screen */
  let size='',ran=still;const auto=()=>{if(ran)return;ran=true;setTimeout(()=>{if(now===n-1&&!raf&&hero.clientWidth&&!range.matches(':focus'))run(7000)},900)};
  const layout=()=>{const s=hero.clientWidth+'x'+hero.clientHeight;if(hero.clientWidth&&s!==size){size=s;tear();drawLine();show(now);auto()}};
  layout();new ResizeObserver(layout).observe(hero);
}

/* ---------- figures, shared by every study ---------- */
/* a lake town: a gauge from 50% up, and water that stands at --lv points above it */
const swell=(k,h)=>{let d='M0 20';for(let x=0;x<=2400;x+=20)d+=`L${x} ${(7+h*(Math.sin(x/1200*2*Math.PI*k)+.45*Math.sin(x/1200*2*Math.PI*(k*2+3)+1))).toFixed(1)}`;return d+'L2400 20Z'};
const tideParts=()=>`<img class="hall" src="${root}img/town.webp" alt=""><div class="sea"><svg class="swell far" viewBox="0 0 2400 20" width="2400" height="20" aria-hidden="true"><path d="${swell(5,3.6)}"/></svg><div class="under"><img src="${root}img/town-below.webp" alt=""></div><svg class="swell" viewBox="0 0 2400 20" width="2400" height="20" aria-hidden="true"><path d="${swell(4,3.2)}"/></svg></div>`;
/* Stuart's skater on bare ice. He stands --at percent of the way across, --zero is where the push ended */
const ice=(()=>{let d='',s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<150;i++){const y=6+Math.pow(r(),1.5)*330,l=(14+r()*70)*(.5+y/300),x=r()*2000-30;d+=`M${x.toFixed(0)} ${y.toFixed(0)}q${(l/2).toFixed(0)} ${(-1-r()*2).toFixed(1)} ${l.toFixed(0)} 0`}return d})();
const glideParts=()=>`<svg class="ice" viewBox="0 0 1900 340" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="${ice}"/></svg><i class="trail"></i><i class="from"></i><img class="him" src="${root}img/skater.webp" alt="">`;
/* La Tour's candle: the room in the dark, and over it the part the light reaches, --reach percent of the width */
const candleParts=()=>`<div class="room"><img src="${root}img/candle-dim.webp" alt=""><div class="lit"><img src="${root}img/candle-lit.webp" alt=""></div></div>`;
/* Degas's race meeting printed twice: ink on paper, and over it cream on the study's colour, --back percent of the way across */
const raceParts=()=>`<img src="${root}img/races-ink.webp" alt=""><div class="won"><img src="${root}img/races-light.webp" alt=""></div>`;
/* Bellows's two men, cut into one strip for every trade. The ones that came back together stay in line and in the study's ink */
const hash=i=>{const x=Math.sin(i*127.1+3)*43758.5453;return x-Math.floor(x)};
function clinch(el,home,all_){
  const src=new URL(root+'img/club.webp',document.baseURI).href;el.innerHTML=Array.from({length:all_},()=>'<i></i>').join('');const c=[...el.children];
  return fit(el,()=>{
    const W=el.clientWidth,H=el.clientHeight,iw=Math.max(W,H*1900/1074),ox=Math.max(0,Math.min(iw-W,iw*.415-W/2)),mid=(iw*.362-ox)/W*all_,from=Math.round(mid-home/2),k=Math.max(.4,W/1440);
    c.forEach((s,i)=>{const back=i>=from&&i<from+home,far=Math.abs(i-mid);s.className=back?'back':'';s.style.cssText=`left:${(i/all_*W).toFixed(2)}px;width:${(W/all_+.7).toFixed(2)}px;background-image:url("${src}");background-size:${iw.toFixed(1)}px auto;background-position:${(-ox-i/all_*W).toFixed(2)}px 0;--slip:${back?0:((hash(i)<.5?-1:1)*(6+hash(i+500)*24)*k).toFixed(1)}px;--wait:${(far*5).toFixed(0)}ms`});
  });
}
/* do something the first time an element is on screen */
const seen=(el,run)=>{if(still||!window.IntersectionObserver)return run();const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){o.disconnect();setTimeout(run,500)}},{threshold:.45});o.observe(el)};
const credit=a=>a.ai?'<p class="credit">Picture made with AI.</p>':`<p class="credit">Picture after <a target="_blank" rel="noopener" href="${esc(a.url)}"><cite>${esc(a.title)}</cite></a> by ${esc(a.by)}, ${esc(a.year)}. National Gallery of Art, Washington.</p>`;
const stacked=()=>innerWidth<=820;
const zero=(x,h)=>`<line x1="${x}" x2="${x}" y1="${stacked()?0:-20}" y2="${h+(stacked()?0:20)}" stroke="#1c1b1a" stroke-opacity=".5"/>`;
const row=(r,k,label)=>`<div class="run ${k}"><div class="say"><h3>${esc(r.title)}</h3>${r.text?`<p>${esc(r.text)}</p>`:''}</div><svg role="img" aria-label="${esc(label)}"></svg></div>`;
const box=s=>{const w=s.clientWidth,h=s.clientHeight;s.setAttribute('viewBox',`0 0 ${w} ${h}`);return[w,h]};
const FIG={
  /* one result a row against its pass mark */
  bars(el,f){
    el.className='runs';el.innerHTML=f.rows.map(r=>row(r,'bar',`${num(r.value)}% a year. The pass mark was ${r.mark}%.`)).join('')+`<p class="note">${esc(f.note)}</p>`;
    all('svg',el).forEach((svg,i)=>fit(svg,s=>{
      const {value:v,mark}=f.rows[i],[w,h]=box(s),x=q=>(q-f.from)/(f.to-f.from)*w,neg=v<0,y=h*.42;
      s.innerHTML=zero(x(0),h)+`<rect x="${Math.min(x(0),x(v))}" y="${y}" width="${Math.max(3,Math.abs(x(v)-x(0)))}" height="${h*.36}" fill="${neg?'none':'#1c1b1a'}" stroke="#1c1b1a" stroke-width="${neg?1.5:0}"/>`+
        `<line x1="${x(mark)}" x2="${x(mark)}" y1="${y-8}" y2="${y+h*.36+8}" style="stroke:var(--hue)" stroke-width="4"/>`+
        `<text x="${neg?x(v):x(0)-12}" y="${neg?y-10:y+h*.18+8}" text-anchor="${neg?'start':'end'}" style="font-size:24px;font-weight:600;fill:#1c1b1a">${num(v)}%</text>`+
        `<text x="${x(mark)}" y="${y-14}" text-anchor="middle" style="fill:var(--hue-text);font-weight:600">${mark}%</text>`;
    }));
  },
  /* every version of a rule as one mark */
  strips(el,f){
    const mid=v=>{const a=[...v].sort((p,q)=>p-q),k=a.length>>1;return a.length%2?a[k]:(a[k-1]+a[k])/2};
    el.className='runs';el.innerHTML=f.rows.map(r=>row(r,'strip',`${r.values.length} ${r.what||'versions'}, ${r.values.filter(v=>v>0).length} above zero, middle one ${num(mid(r.values),f.digits||1)}${f.unit}`)).join('')+`<div class="run axis"><div class="say"><p>${esc(f.note)}</p></div><svg aria-hidden="true"></svg></div>`;
    all('svg',el).forEach((svg,i)=>fit(svg,s=>{
      const [w,h]=box(s),x=v=>(v-f.from)/(f.to-f.from)*w,r=f.rows[i];
      if(!r){s.innerHTML=f.ticks.map(v=>`<text x="${x(v)}" y="16" text-anchor="middle">${v<0?'−'+-v:v}${f.unit}</text>`).join('');return}
      const m=mid(r.values);
      s.innerHTML=zero(x(0),h)+r.values.map(q=>`<line x1="${x(q)}" x2="${x(q)}" y1="${h*.36}" y2="${h}" style="stroke:${q<0?'#1c1b1a':'var(--hue)'}" stroke-width="${w<420?2.5:3.5}" stroke-opacity="${q<0?.3:.95}"/>`).join('')+
        `<text x="${x(m)}" y="${h*.36-11}" text-anchor="middle" style="font-size:${w<420?17:20}px;font-weight:600;fill:#1c1b1a">${num(m,f.digits||1)}${f.unit}</text>`;
    }));
  },
  /* where each pair stands between the two lines that would trigger a trade */
  scan(el,f){
    el.className='scan';el.innerHTML=f.rows.map(([n,v])=>{const at=50+v/f.limit*50;return`<div><span>${esc(n)}</span><i style="--at:${at.toFixed(2)}%;--from:${Math.min(50,at).toFixed(2)}%;--len:${Math.abs(at-50).toFixed(2)}%"><u></u></i><b>${Math.abs(v)<.05?'0.0':num(v,1)}</b></div>`}).join('')+`<p class="note">${esc(f.note)}</p>`;
  },
  /* the shorter the wait, the higher the water. The gauge starts at 50% */
  tide(el,f){
    const marks=[53,52,51,50].map(v=>`<b style="--v:${v-50}">${v}%</b>`).join('');
    el.className='tide-fig';
    el.innerHTML=`<div class="tide" role="img">${tideParts()}<div class="gauge" aria-hidden="true"><i class="wet"></i>${marks}</div><p class="flip" aria-hidden="true">a coin flip</p></div><p class="turn" aria-live="polite"><b></b> <span></span></p><div class="dial"><p class="lead">${esc(f.text)}</p><div class="scrub"><div class="steps" role="group" aria-label="Length of the move">${f.data.map(([m])=>`<button type="button">${m<60?m+' min':'1 hour'}</button>`).join('')}</div></div></div>`;
    const pic=$('.tide',el),go=i=>{const [m,v]=f.data[i],p=v.toFixed(m===60?2:1)+'%';pic.style.setProperty('--lv',(v-50).toFixed(2));pic.setAttribute('aria-label',`A lake town with the water risen to ${p} on a gauge that starts at 50%`);$('.turn b',el).textContent=p;$('.turn span',el).textContent=`of the time, a ${m<60?m+'-minute':'one-hour'} move was followed by a move the other way`;all('button',el).forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
    let touched=false;all('button',el).forEach((b,i)=>b.addEventListener('click',()=>{touched=true;go(i)}));go(still?f.start:0);if(!still)seen(pic,()=>touched||go(f.start));
  },
  /* one strip a trade: what the rule counts on, and what happened */
  clinch(el,f){
    el.className='clinch-fig';
    el.innerHTML=`<div class="clinch whole" role="img"></div><p class="turn" aria-live="polite"><b></b> <span></span></p><div class="dial"><p class="lead">${esc(f.text)}</p><div class="scrub"><div class="steps" role="group" aria-label="What to show"><button type="button">What the rule counts on</button><button type="button">What happened</button></div></div></div>`;
    const pic=$('.clinch',el);clinch(pic,f.back,f.of);
    const go=i=>{const n=i?f.back:f.of;pic.classList.toggle('whole',!i);pic.setAttribute('aria-label',`Two boxers locked together, cut into ${f.of} strips. ${n} of them line up.`);$('.turn b',el).textContent=`${n} of ${f.of}`;$('.turn span',el).textContent=f.say[i];all('button',el).forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
    let touched=false;all('button',el).forEach((b,i)=>b.addEventListener('click',()=>{touched=true;go(i)}));go(still?1:0);if(!still)seen(pic,()=>touched||go(1));
  },
  /* one painting, coloured as far across as the share of the money that came back */
  race(el,f){
    el.className='race-fig';
    el.innerHTML=`<div class="race" role="img">${raceParts()}</div><div class="dial"><div><p class="turn" aria-live="polite"><b></b> <span></span></p></div><div><p class="lead">${esc(f.text)}</p><div class="steps" role="group" aria-label="Price band">${f.data.map(([n])=>`<button type="button">${esc(n)}</button>`).join('')}</div></div></div>`;
    const pic=$('.race',el),go=i=>{const [,v,say]=f.data[i];pic.style.setProperty('--back',v+'%');pic.setAttribute('aria-label',`Jockeys waiting before a race, with one rider off to the right. ${v}% of the picture is coloured in.`);$('.turn b',el).textContent=v+'%';$('.turn span',el).textContent=`of the price came back on outcomes sold for ${say}`;all('button',el).forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
    let touched=false;all('button',el).forEach((b,i)=>b.addEventListener('click',()=>{touched=true;go(i)}));go(f.start);if(!still){pic.style.setProperty('--back','100%');seen(pic,()=>touched||go(f.start))}
  },
  /* a skater who glides as far as the average trade went */
  glide(el,f){
    const X=v=>((v-f.from)/(f.to-f.from)*100).toFixed(2);el.className='glide-fig';
    el.innerHTML=`<div class="glide" role="img" style="--zero:${X(0)};--at:${X(0)}">${glideParts()}<div class="rule" aria-hidden="true">${f.ticks.map(t=>`<b style="left:${X(t)}%">${t<0?'−'+-t:t}%</b>`).join('')}</div></div><div class="dial"><div><p class="turn" aria-live="polite"><b></b> <span></span></p></div><div><p class="lead">${esc(f.text)}</p><div class="steps" role="group" aria-label="Which stocks">${f.data.map(([n])=>`<button type="button">${esc(n)}</button>`).join('')}</div></div></div>`;
    const pic=$('.glide',el),go=i=>{const [,v,say]=f.data[i];pic.style.setProperty('--at',X(v));pic.classList.toggle('back',v<0);pic.setAttribute('aria-label',`A man in a dark coat skates with folded arms. He has come to a stop at ${num(v,2)}%.`);$('.turn b',el).textContent=num(v,2)+'%';$('.turn span',el).textContent=say;all('button',el).forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
    let touched=false;all('button',el).forEach((b,i)=>b.addEventListener('click',()=>{touched=true;go(i)}));go(f.start);if(!still){pic.style.setProperty('--at',X(0));seen(pic,()=>touched||go(f.start))}
  },
  /* the wider the forecast, the further the candle lights the room */
  candle(el,f){
    el.className='candle-fig';const far=Math.max(...f.data.map(d=>d[1]));
    el.innerHTML=`<div class="candle" role="img">${candleParts()}</div><div class="dial"><div><p class="turn" aria-live="polite"><b></b> <span></span></p></div><div><p class="lead">${esc(f.text)}</p><div class="steps" role="group" aria-label="From calm to wild">${f.data.map(([n])=>`<button type="button">${esc(n)}</button>`).join('')}</div></div></div>`;
    const pic=$('.candle',el),go=i=>{const [,v,inside,who]=f.data[i];pic.style.setProperty('--reach',(v/far*62).toFixed(1));pic.setAttribute('aria-label',`A woman sits by a candle in the dark. Its light reaches ${v===far?'across the whole room':'only part of the room'}.`);$('.turn b',el).textContent='±'+v.toFixed(1)+'%';$('.turn span',el).textContent=`was the forecast for ${who}. ${inside}% of days ended inside it`;all('button',el).forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
    let touched=false;all('button',el).forEach((b,i)=>b.addEventListener('click',()=>{touched=true;go(i)}));go(f.start);if(!still){pic.style.setProperty('--reach','4');seen(pic,()=>touched||go(f.start))}
  },
  /* an average and its range on every line, in groups */
  ranges(el,f){
    const X=v=>((v-f.from)/(f.to-f.from)*100).toFixed(2)+'%',W=(a,b)=>((b-a)/(f.to-f.from)*100).toFixed(2)+'%';
    el.className='ranges';el.style.setProperty('--zero',X(0));
    el.innerHTML=f.groups.map(g=>`<h3>${esc(g.title)}</h3>`+g.rows.map(([n,k,v,lo,hi])=>`<div class="${lo>0?'up':hi<0?'down':''}"><span>${esc(n)} <small>${k.toLocaleString('en-US')} bets</small></span><i style="--from:${X(lo)};--len:${W(lo,hi)};--at:${X(v)}"><u></u></i><b>${num(v,1)}${f.unit}</b></div>`).join('')).join('')+`<div class="ticks"><span></span><i>${f.ticks.map(t=>`<em style="left:${X(t)}">${t<0?'−'+-t:t}${f.unit}</em>`).join('')}</i><b></b></div><p class="note">${esc(f.note)}</p>`;
  },
  /* a picture on its own, the full width of the page */
  print(el,f){el.className='print-fig';el.innerHTML=`<img src="${root+f.src}" alt="${esc(f.alt)}">`},
  /* the five marks, one by one */
  marks(el,f){el.className='held';el.innerHTML=f.rows.map(([a,b,c])=>`<div class="${c==='No'?'no':c==='Yes'?'yes':'none'}"><h3>${esc(a)}</h3><p>${esc(b)}</p><b>${esc(c)}</b></div>`).join('')},
  /* parts of a hundred, with a line at the middle */
  shares(el,f){el.className='shares';el.innerHTML=f.rows.map(([n,v])=>`<div class="${v<f.mid-1?'down':''}"><span>${esc(n)}</span><i><u style="width:${v}%"></u></i><b>${v}%</b></div>`).join('')+`<p class="note">${esc(f.note)}</p>`},
  /* one engraving in as many strips as there are years, each torn by that year's gap */
  years(el,f){
    const n=f.data.length;el.className='years-fig';el.style.setProperty('--n',n);
    el.innerHTML='<div class="strip-row">'+f.data.map(([y,v],i)=>`<div class="yr"><div class="pic" style="--x:${(i/(n-1)*100).toFixed(3)}%;--gap:${(Math.abs(v)*4.6).toFixed(2)}%"><div class="cut l"></div><div class="cut r"></div></div><b>${num(v,1)}%</b><span>${y}</span></div>`).join('')+`</div><p class="note">${esc(f.note)}</p>`;
    all('.pic',el).forEach(p=>{p.style.setProperty('--art',`url("${new URL(root+f.art,document.baseURI).href}")`);cut(p,50,13,6)});
  }
};

/* ---------- a study's small world, a page of its own set into this one ---------- */
const world=w=>`<section class="world"><div class="frame"><iframe src="${root+w.src}" title="${esc(w.title)}" loading="lazy"></iframe></div><p class="credit">${w.after?`The scene is after <a target="_blank" rel="noopener" href="${esc(w.after.url)}"><cite>${esc(w.after.title)}</cite></a> by ${esc(w.after.by)}, ${esc(w.after.year)}. ${esc(w.after.where)}. `:''}Drawn in code, made with AI.</p></section>`;

/* ---------- the study page, drawn from its data file ---------- */
all('[data-study]').forEach(page=>{
  const S=A.data[page.dataset.study],c=A.studies.find(s=>s.id===page.dataset.study);page.closest('main').style.cssText+=inks(c);
  page.innerHTML=`<section class="band title"><div class="top"><div><p class="plate">Study ${c.id}</p>${S.ask?`<h2>${esc(S.ask)}</h2>`:`<h1>${esc(c.title)}</h1>`}<p class="answer">${esc(S.answer)}</p></div>${stamp(c.status)}</div><dl>${S.facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>${S.world?world(S.world):''}`+
    S.sections.map((s,i)=>(s.type==='tide'||s.type==='clinch'||s.type==='race'||s.type==='candle'||s.type==='glide'||s.type==='print')?`<section class="wide"><div data-section="${i}"></div>${c.art?credit(c.art):''}</section>`:`<section class="band sec s-${s.type}"><div class="cols"><h2>${esc(s.title)}</h2><div>${(s.body||[]).map(p=>`<p>${esc(p)}</p>`).join('')}${s.type==='list'?`<ul>${s.items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}</div></div>${FIG[s.type]?`<div data-section="${i}"></div>`:''}</section>`).join('')+
    `<section class="band ask"><p>Want the results or the code behind this study? <a href="${link('contact.html')}">Write to me</a>.</p><p><a href="${link('folio.html')}">Back to the folio</a></p></section>`;
  all('[data-section]',page).forEach(el=>{const s=S.sections[el.dataset.section];FIG[s.type](el,s)});
});
/* a figure borrowed from the study, on the home page */
all('[data-figure]').forEach(el=>{const [id,type]=el.dataset.figure.split(' '),s=A.data[id].sections.find(q=>q.type===type);FIG[s.type](el,s)});

/* ---------- the folio ---------- */
const print=(s,big)=>{
  const pic=s.plate==='torn'?`<div class="pic" data-torn style="--art:url('${new URL(root+s.print,document.baseURI).href}')"><div class="cut l"></div><div class="cut r"></div></div>`:
    s.plate==='tide'?`<div class="pic tide" style="--lv:${(s.level-50).toFixed(2)}">${tideParts()}</div>`:s.plate==='clinch'?'<div class="pic clinch" data-clinch></div>':s.plate==='race'?`<div class="pic race" style="--back:${s.back}%">${raceParts()}</div>`:s.plate==='candle'?`<div class="pic candle" style="--reach:${s.reach}">${candleParts()}</div>`:s.plate==='glide'?`<div class="pic glide" style="--zero:44;--at:${s.at}">${glideParts()}</div>`:s.plate==='print'?`<div class="pic"><img class="whole" src="${root+s.print}" alt=""></div>`:'<div class="pic"><p>Nothing printed yet</p></div>';
  const cap=big?`<div class="cap"><p class="plate">Study ${s.id}</p><h2>${esc(s.title)}</h2><p>${esc(s.line)}</p>${stamp(s.status)}<p class="date">${s.updated?'Updated '+esc(s.updated):'No numbers until it\'s done'}</p></div>`:`<div class="cap"><p class="plate">Study ${s.id}</p><h3>${esc(s.title)}</h3><p>${STATUS[s.status]}. ${esc(s.line)}</p></div>`;
  return s.page?`<a class="print" style="${inks(s)}" href="${link(s.page)}">${pic}${cap}</a>`:`<div class="print${s.plate?'':' empty'}" style="${inks(s)}">${pic}${cap}</div>`;
};
all('[data-folio]').forEach(el=>{const shown=A.studies.slice(0,+el.dataset.folio).sort((a,b)=>!!b.page-!!a.page);el.innerHTML=shown.map(s=>print(s)).join('')});
all('[data-list]').forEach(el=>el.innerHTML=A.studies.map(s=>print(s,true)).join(''));
all('[data-tally]').forEach(el=>{const k=s=>A.studies.filter(q=>q.status===s).length,done=k('passed')+k('marginal')+k('failed');el.textContent=`${done} tested, ${k('passed')} passed${k('progress')?`, ${k('progress')} in progress`:''}`});
all('.pic[data-torn]').forEach(p=>cut(p,50.4,4.5,7));all('.pic[data-clinch]').forEach(p=>clinch(p,22,214));
/* ---------- method: twenty guesses on charts made by coin flips ---------- */
const game=$('#guess');
if(game){
  const N=20,svg=$('svg',game),msg=$('.say',game),btns=all('[data-guess]',game),again=$('[data-again]',game);let bars,right,done;
  /* the chance of getting k or more out of N by guessing */
  const luck=k=>{let c=1,t=0;for(let i=0;i<=N;i++){if(i>=k)t+=c;c=c*(N-i)/(i+1)}return t/2**N};
  const gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());
  const bar=o=>{let p=o,hi=o,lo=o;for(let i=0;i<12;i++){p+=gauss()*.3;hi=Math.max(hi,p);lo=Math.min(lo,p)}return{o,c:p,hi,lo}};
  const add=()=>bars.push(bar(bars.length?bars[bars.length-1].c:0));
  const draw=()=>{
    const w=svg.clientWidth,h=svg.clientHeight,v=bars.slice(-(w<500?28:44)),slot=w/(v.length+1.5),hi=Math.max(...v.map(b=>b.hi)),lo=Math.min(...v.map(b=>b.lo)),y=p=>10+(hi-p)/(hi-lo||1)*(h-20);
    svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    svg.innerHTML=v.map((b,i)=>{const x=(i+.5)*slot,up=b.c>=b.o,t=Math.min(y(b.o),y(b.c)),z=Math.max(1.5,Math.abs(y(b.o)-y(b.c))),q=slot*.62;return`<line x1="${x}" x2="${x}" y1="${y(b.hi)}" y2="${y(b.lo)}" stroke="#1c1b1a"/><rect x="${x-q/2}" y="${t}" width="${q}" height="${z}" fill="${up?'#efece3':'#1c1b1a'}" stroke="#1c1b1a"/>`}).join('')+
      (done<N?`<rect x="${(v.length+.5)*slot-slot*.36}" y="10" width="${slot*.72}" height="${h-20}" fill="none" stroke="#1a44be" stroke-width="1.5" stroke-dasharray="4 4"/>`:'');
  };
  const start=()=>{bars=[];right=done=0;for(let i=0;i<44;i++)add();btns.forEach(b=>b.hidden=false);again.hidden=true;msg.textContent='Will the next bar close higher or lower?';if(svg.clientWidth)draw()};
  btns.forEach(b=>b.addEventListener('click',()=>{
    add();const last=bars[bars.length-1],up=last.c>last.o,ok=(b.dataset.guess==='up')===up;done++;right+=ok;
    if(done<N)msg.textContent=`${ok?'Right':'Wrong'}, it closed ${up?'higher':'lower'}. ${right} of ${done} so far.`;
    else{const p=luck(right)*100;msg.textContent=`You got ${right} of ${N}. ${p>99?'Nearly everyone':p<1?'Fewer than 1 in 100 people':'About '+Math.round(p)+' in 100 people'} who only guess would do that well or better. These charts are made of random steps, so there was nothing to read.`;btns.forEach(x=>x.hidden=true);again.hidden=false;again.focus({preventScroll:true})}
    draw();
  }));
  again.addEventListener('click',()=>{start();btns[0].focus({preventScroll:true})});start();fit(svg,draw);
}
all('[data-stamp]').forEach(el=>el.outerHTML=stamp(el.dataset.stamp));
}
