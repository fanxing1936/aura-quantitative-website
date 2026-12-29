/* The opening of the home page. Every study is a ship: in progress it is still being rigged on the left,
   marginal it floats with a lean, passed it nears the far shore, failed it lies on the seabed.
   Nothing here is about one study. It all comes from studies/list.js, and the sea gets deeper with each failure. */
(()=>{
const A=window.AURA,sea=document.querySelector('.fleet');if(!sea)return;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,link=p=>A.link?A.link(p):p;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* cut out of one painting: the whole ship, the same ship wrecked, the same ship still without sails, and two of the small boats around it.
   k makes the wide ones smaller so that they all look the same size */
const SHIP={galleon:{ratio:1325/1100,k:.76},wreck:{ratio:1604/1100,k:.72},bare:{ratio:1661/1100,k:.68},boat:{ratio:746/900,k:.9},hulk:{ratio:884/900,k:.98}};
const WORD=['no','one','two','three','four','five','six','seven','eight','nine','ten'],word=n=>WORD[n]||String(n);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* where everything goes, for a window w wide and h high */
function plan(w,h,list){
  const phone=w<=820,line=Math.round(phone?Math.max(520,Math.min(h*.67,600)):Math.max(430,Math.min(h*.66,w*.48))),U=phone?Math.min(h*.4,w*.84):Math.min(line*.98,w*.42);
  const old=[...list].reverse(),of=s=>old.filter(q=>q.status===s),failed=[...of('failed')].reverse();
  const zone=(set,a,b,size,ship,f,turn)=>set.map((s,i)=>({s,ship,x:w*(a+(b-a)*(i+.5)/set.length),y:line,hh:U*size*SHIP[ship].k/Math.pow(set.length,.62),f,turn:turn*(i%2?-1:1),room:w*(b-a)/set.length}));
  const up=phone?[...zone(of('progress'),.02,.3,.4,'bare',.93,-2),...zone(of('marginal'),.68,1,.54,'boat',.9,-5),...zone(of('passed'),.6,1,.42,'galleon',.93,2)]
                :[...zone(of('progress'),.02,.38,.37,'bare',.93,-2),...zone(of('marginal'),.7,of('passed').length?.88:.96,.7,'boat',.9,-5),...zone(of('passed'),.87,1,.42,'galleon',.93,2)];
  if(!phone){const head=Math.max(84,Math.min(line*.17,112))+Math.min(w*.124,line*.36,230)*.86+12+(w<1240?4:3)*27+14;for(const q of up)if(q.s.status==='progress')q.hh=Math.min(q.hh,(line-head)/.9)}
  const m=phone||failed.length<4?1:failed.length<9?2:3,rows=Math.ceil(failed.length/m),tall=U*(phone?1.06:m>2?.92:1.02),step=tall+(phone?250:210),top=line+(phone?430:m===1?200:460);
  const wrecks=failed.map((s,i)=>{const r=Math.floor(i/m),c=[[0],[1,0],[1,0,2]][m-1][i%m],last=r===rows-1;
    const x=m===1?(phone?.5:r%2?.3:.68):(c+.5)/m+(r%2?-.015:.015);
    const ship=i%2?'hulk':'wreck';return{s,ship:i%2?'hulk':'wreck',x:w*x,y:top+tall+r*step,hh:tall*SHIP[ship].k*(m===1?.96:.84)*(i?.86:1),f:.95,turn:[-13,17,-20,11][i%4],last}});
  const floor=wrecks.length?wrecks[wrecks.length-1].y:line+h*.5;
  return{w,h,phone,line,U,m,up,wrecks,floor,height:floor+(phone?190:200),start:{x:w*(phone?.34:.475),hh:wrecks[0]?wrecks[0].hh*(phone?.62:1):0,turn:19}};
}
/* short tapered strokes, the way an engraver cuts water */
const cut=(x,y,l,t)=>`M${x.toFixed(1)} ${y.toFixed(1)}q${(l/2).toFixed(1)} ${(-t).toFixed(1)} ${l.toFixed(1)} 0q${(-l/2).toFixed(1)} ${(t*.7).toFixed(1)} ${(-l).toFixed(1)} 0`;
function strokes(p,keep){
  seed=7;let near='',far='';const deep=p.floor-p.line,n=Math.round(p.w*.42);
  const free=(x,y,l)=>!keep.some(k=>x+l>k[0]&&x<k[1]&&y>k[2]&&y<k[3]);
  for(let i=0;i<n;i++){const y=8+Math.pow(rnd(),1.9)*300,l=(26+rnd()*70)*(1.15-y/420),x=rnd()*(p.w+80)-60;if(free(x,y,l))near+=cut(x,y,l,1.2+2.6*(1-y/320))}
  for(let i=0;i<deep/9;i++){const y=280+rnd()*(deep-280),l=16+rnd()*40,x=rnd()*p.w;if(free(x,y,l))far+=cut(x,y,l,1.3)}
  return[near,far];
}
const crest=w=>{let d='M0 14';for(let x=0;x<=w+12;x+=12)d+=`L${x} ${(6+2.6*Math.sin(x/37)+1.9*Math.sin(x/17+1)+1.3*Math.sin(x/61+2)).toFixed(1)}`;return d+`L${w+12} 14Z`};
/* the torn top edge of the paper the wrecks lie on */
const ground=(w,rough,h)=>{const e=[];let y=0;for(let x=0;x<=w+9;x+=9){y+=(rnd()-.5)*rough-y*.06;e.push(`${x} ${(12+y+Math.sin(x/170)*5).toFixed(1)}`)}return`M0 ${h}L${e.join('L')}L${w} ${h}Z`};
const hue=s=>A.inks[s.ink]||['#1a44be','#1a44be','#8fa9ff'];
const ink=(q,k,extra='')=>{const r=SHIP[q.ship].ratio,ww=q.hh*r,t=q.s.page?'a':'div';return`<${t}${q.s.page?` href="${link(q.s.page)}" tabindex="-1" aria-hidden="true"`:''} class="ship${extra}" style="left:${(q.x-ww/2).toFixed(1)}px;top:${(q.y-q.hh*q.f).toFixed(1)}px;width:${ww.toFixed(1)}px;height:${q.hh.toFixed(1)}px;--o:50% ${q.f*100}%;--t:${q.turn}deg;--wait:${(-(q.x%7)).toFixed(2)}s"><img src="img/${q.ship}-${k}.webp" alt=""><canvas class="sail" data-ship="${q.ship}" data-hue="${hue(q.s)[k==='ink'?0:2]}"></canvas></${t}>`};
const name=s=>s.page?`<a href="${link(s.page)}">${esc(s.title)}</a>`:esc(s.title);
const TXT={passed:'Passed',marginal:'Marginal',failed:'Not passed',progress:'In progress'};

/* dye the cloth: the sail is stored as a grey shape and filled with the study's ink here, so one file serves every study */
const cloth={};
function dye(){sea.querySelectorAll('canvas.sail').forEach(c=>{
  const im=cloth[c.dataset.ship]||(cloth[c.dataset.ship]=Object.assign(new Image,{src:`img/${c.dataset.ship}-sail.webp`}));
  const go=()=>{const g=c.getContext('2d');if(!g)return;c.width=im.naturalWidth;c.height=im.naturalHeight;g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle=c.dataset.hue;g.fillRect(0,0,c.width,c.height)};
  im.complete&&im.naturalWidth?go():im.addEventListener('load',go,{once:true});
})}

function draw(w,h){
  const p=plan(w,h,A.studies),n=p.wrecks.length,passed=A.studies.filter(s=>s.status==='passed').length,first=p.wrecks[0];
  sea.style.height=p.height+'px';sea.style.setProperty('--line',p.line+'px');sea.style.setProperty('--u',p.U+'px');sea.style.setProperty('--floor',p.height-p.floor-26+'px');
  const go={...first,x:p.start.x,y:p.line,f:.62,turn:p.start.turn},rest=still?p.wrecks:p.wrecks.slice(1);
  const air=p.up.map(q=>ink(q,'ink',' bob')).join('')+(n?ink(go,'ink',' go'):'');
  const caps=p.up.map(q=>{const cw=Math.min(p.phone?150:230,Math.max(96,q.room-12)),x=Math.max(14,Math.min(p.w-cw-14,q.x-cw/2));return{q,x,cw,y:Math.max(p.phone?46:40,q.hh*(1-q.f)+(p.phone?16:26))}}),brief=p.up.length>4;
  const say=p.phone||p.m>1?{y:p.phone?250:190}:{y:first?first.y-p.line-p.U*.62:200};
  /* the newest failure is still at the surface: its label sits under the stern and fades as the ship goes down */
  const gw=n?go.hh*SHIP[go.ship].ratio:0,tag=n?{cw:p.phone?150:230,x:Math.max(14,go.x-gw*.43-(p.phone?75:115)),y:go.hh*(p.phone?.62:.36)}:null;
  const keep=[...(tag?[[tag.x-14,tag.x+tag.cw+14,tag.y-8,tag.y+(p.phone?104:92)]]:[]),...caps.map(c=>[c.x-14,c.x+c.cw+14,c.y-8,c.y+(p.phone?104:92)]),[0,p.phone?p.w:p.w*.46,say.y-20,say.y+230]],[near,far]=strokes(p,keep);
  /* Florence on the horizon. The picture is 1857 units wide and 215 high, with the dome 1095 from its left edge.
     The dome stands in the open water between the sinking ship and the ones still afloat */
  const head=p.phone?0:Math.max(84,Math.min(p.line*.17,112))+Math.min(w*.124,p.line*.36,230)*.86+12+(w<1240?4:3)*27+14,unit=p.phone?p.U*.0021:Math.min(w*.00077,(p.line-head)/214),city=sea.querySelector('.shore');
  city.style.width=(1857*unit).toFixed(1)+'px';city.style.left=(w*(p.phone?.6:.655)-1095*unit).toFixed(1)+'px';
  sea.querySelector('.air').innerHTML=air;
  sea.querySelector('.crest').innerHTML=`<svg viewBox="0 0 ${w} 14" preserveAspectRatio="none"><path fill="#1a44be" d="${crest(w)}"/></svg>`;
  const slab=q=>{const sw=Math.min(p.w*(p.phone?.94:p.m===1?.47:p.m===2?.40:.29),660);return`<svg class="slab" style="left:${(q.x-sw/2).toFixed(1)}px;top:${q.y-p.line-14}px" width="${sw}" height="170" viewBox="0 0 ${sw} 170"><path fill="#e9e5db" d="${ground(sw,5,90)}"/><path fill="#e9e5db" transform="translate(${sw} ${p.phone?170:140}) scale(-1)" d="${ground(sw,5,p.phone?110:80)}"/></svg>`};
  const label=q=>{const lw=Math.min(p.w*(p.phone?.86:p.m===1?.42:p.m===2?.36:.27),580);return`<div class="wreck${p.m>1&&!p.phone?' small':''}" style="--hue-text:${hue(q.s)[1]};left:${(q.x-lw/2).toFixed(1)}px;top:${q.y-p.line+18}px;width:${lw}px"><div><p class="plate">Study ${q.s.id}</p><h3>${name(q.s)}</h3></div><div class="stamp failed"><span>Not passed</span></div></div>`};
  sea.querySelector('.deep').innerHTML=`<svg class="cuts" aria-hidden="true" width="${w}" height="${p.height-p.line}"><path class="near" fill="#f3efe4" fill-opacity=".78" d="${near}"/><path class="far" fill="#f3efe4" fill-opacity=".3" d="${far}"/></svg>`+
    `<div class="down">${p.up.map(q=>ink({...q,y:0},'deep',' bob')).join('')}${rest.map(q=>ink({...q,y:q.y-p.line},'deep')).join('')}${n?ink({...go,y:0},'deep',' go'):''}</div>`+
    p.wrecks.filter(q=>!q.last).map(slab).join('')+
    `<svg class="slab" style="left:0;top:${p.floor-p.line-14}px" width="${w}" height="42" viewBox="0 0 ${w} 42"><path fill="#e9e5db" d="${ground(w,6,42)}"/></svg>`+
    caps.map(c=>`<div class="afloat" style="--hue-sea:${hue(c.q.s)[2]};left:${c.x.toFixed(1)}px;top:${c.y}px;width:${c.cw}px"><p class="plate">Study ${c.q.s.id}</p>${brief?'':`<h3>${name(c.q.s)}</h3>`}<p>${brief&&c.q.s.page?`<a href="${link(c.q.s.page)}">${TXT[c.q.s.status]}</a>`:TXT[c.q.s.status]}</p></div>`).join('')+
    (tag?`<div class="afloat going" style="--hue-sea:${hue(first.s)[2]};left:${tag.x.toFixed(1)}px;top:${tag.y.toFixed(1)}px;width:${tag.cw}px"><p class="plate">Study ${first.s.id}</p><h3>${name(first.s)}</h3><p>${TXT[first.s.status]}</p></div>`:'')+
    `<div class="say" style="top:${say.y}px"><h2>${n===1?'This sea is one idea deep.':n?`This sea is ${word(n)} ideas deep.`:'Nothing has sunk yet.'}</h2><p>An idea sinks when it can't beat its costs, or can't be told apart from luck. It goes to the bottom with its whole story, and each one makes the sea deeper.</p></div>`+
    p.wrecks.map(label).join('');
  dye();
  sea.querySelector('.far').textContent=passed?`${passed===1?'One idea has':word(passed)[0].toUpperCase()+word(passed).slice(1)+' ideas have'} reached the far shore`:'No idea has reached the far shore yet';
  /* scrolling takes the newest failure down with you */
  if(n&&!still){const dx=first.x-go.x,dy=first.y-first.hh*.33-p.line,grow=first.hh/go.hh-1,end=Math.max(200,first.y-h*.74);
    sink=()=>{const k=Math.max(0,Math.min(1,scrollY/end)),e=k*k*(3-2*k);sea.style.setProperty('--gone',Math.max(0,1-k*4).toFixed(2));sea.style.setProperty('--sink',`translate3d(${(dx*e).toFixed(1)}px,${(dy*k).toFixed(1)}px,0) rotate(${(go.turn+(first.turn-go.turn)*e+Math.sin(k*9)*5*(1-k)).toFixed(2)}deg) scale(${(1+grow*e).toFixed(3)})`)};sink()}
  else sea.style.setProperty('--sink',`rotate(${p.start.turn}deg)`);
  A.homePlan={...p,go,rest,near,far,still};
}
let sink=()=>{},tick=0,size='';
const layout=()=>{const w=sea.clientWidth,h=innerHeight;if(!w)return;const s=w<=820?w+'':w+'x'+h;if(s!==size){size=s;draw(w,h)}};
A.homeDraw=draw;layout();new ResizeObserver(layout).observe(sea);addEventListener('resize',layout);
addEventListener('scroll',()=>{if(!tick&&sea.clientWidth)tick=requestAnimationFrame(()=>{tick=0;sink()})},{passive:true});
})();
