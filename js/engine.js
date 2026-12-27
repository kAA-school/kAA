/* محرك الألعاب: المنطق فقط. المحتوى في js/content/ */
window.Engine=(()=>{
const $=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const shDiff=a=>{if(new Set(a).size<2)return a;let b;do b=sh(a);while(b.join('|')===a.join('|'));return b};
const M={};
const btn=(t,c='tile')=>{const b=$(`<button type="button" class="${c}"></button>`);b.innerHTML=t;return b};
const box=(c)=>$(`<div class="${c}"></div>`);
/* سحب وإفلات مع بديل بالنقر */
function draggable(el,onDrop){
 let sx,sy,moved,g;
 el.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;moved=false;el.setPointerCapture(e.pointerId)});
 el.addEventListener('pointermove',e=>{if(sx==null)return;if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)<8)return;
  if(!moved){moved=true;g=el.cloneNode(true);g.className+=' ghost';g.style.width=el.offsetWidth+'px';document.body.append(g)}
  g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});
 const end=e=>{if(sx==null)return;sx=null;if(g){g.remove();g=null;const t=document.elementFromPoint(e.clientX,e.clientY);const d=t&&t.closest('[data-drop]');if(d&&e.type==='pointerup')onDrop(d);el._dragged=true;setTimeout(()=>el._dragged=false,30)}};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
}

/* 1) اختر الإجابة (ومنه: صح/خطأ، أكمل الفراغ، اسمع واختر، تحدي الوقت) */
M.pick=(el,r,api,g)=>{
 if(r.say){const b=btn('🔊 اسمع','btn blue');b.onclick=()=>api.speak(r.say);el.append(b)}
 if(r.big)el.append($(`<div class="big">${r.big}</div>`));
 const w=box('opts'+(r.o.some(o=>o.length>14)?' long':''));
 const tf=r.o.length===2&&r.o.some(o=>o.includes('صح'))&&r.o.some(o=>o.includes('خطأ'));
 (tf?[...r.o].sort((a,b)=>b.includes('صح')-a.includes('صح')):sh(r.o)).forEach(o=>{const b=btn(o);if(o===r.o[0])b.dataset.ok=1;
  b.onclick=()=>{if(b.dataset.ok){b.classList.add('good');api.lock();api.win()}else{b.classList.add('bad');b.disabled=true;api.miss()}};w.append(b)});
 el.append(w);
 if(g.timer){const bar=$('<div class="timer"><i></i></div>');el.prepend(bar);const i=bar.firstChild;i.style.animationDuration=g.timer+'s';
  i.onanimationend=()=>{api.say('انتهى الوقت، أنت تستطيع! لنحاول من جديد');i.style.animation='none';void i.offsetWidth;i.style.animation='';i.style.animationDuration=g.timer+'s'}}
 api.solve=()=>w.querySelector('[data-ok]').click();
};
/* 2) التقط العناصر المطلوبة */
M.hunt=(el,r,api,g)=>{
 const st=g.style||'float',w=box('sky '+st);
 let left=r.yes.length;
 sh([...r.yes.map(t=>[t,1]),...r.no.map(t=>[t,0])]).forEach(([t,ok],i)=>{const b=btn(`<span>${t}</span>`,'floaty c'+(i%6));b.style.animationDelay=(-Math.random()*4)+'s';if(ok)b.dataset.ok=1;
  b.onclick=()=>{if(ok){b.disabled=true;b.classList.add('pop');delete b.dataset.ok;api.tick();if(--left===0){api.lock();api.win()}}else{b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),500);api.miss()}};w.append(b)});
 el.append(w);api.solve=()=>w.querySelector('[data-ok]')?.click();
};
/* 3) رتّب العناصر */
M.order=(el,r,api,g)=>{
 const v=g.vertical||r.seq.some(s=>s.length>16),slots=box('slots'+(v?' col':'')),pool=box('pool'+(v?' col':''));let n=0;
 r.seq.forEach((_,i)=>{const s=$(`<div class="slot" data-drop="${i}">${i+1}</div>`);slots.append(s)});
 const place=b=>{if(b.disabled)return;const s=slots.children[n];
  if(b.dataset.v===r.seq[n]){s.innerHTML=b.innerHTML;s.classList.add('full');b.disabled=true;b.classList.add('gone');n++;api.tick();
   if(n===r.seq.length){if(r.done)el.append($(`<div class="word">${r.done}</div>`));api.lock();api.win()}}
  else{b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),500);api.miss()}};
 shDiff(r.seq).forEach(t=>{const b=btn(t);b.dataset.v=t;b.onclick=()=>{if(!b._dragged)place(b)};draggable(b,d=>{if(slots.contains(d))place(b)});pool.append(b)});
 el.append(slots,pool);api.solve=()=>[...pool.children].find(b=>!b.disabled&&b.dataset.v===r.seq[n])?.click();
};
/* 4) صنّف إلى مجموعات */
M.sort=(el,r,api)=>{
 const pool=box('pool'),bins=box('bins');let sel=null,left=0;
 const put=(b,bin)=>{if(b.dataset.bin===bin.dataset.drop){bin.lastElementChild.append($(`<span class="chip">${b.innerHTML}</span>`));b.remove();sel=null;api.tick();if(--left===0){api.lock();api.win()}}
  else{b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),500);api.miss()}};
 r.bins.forEach(([label,...items],i)=>{const bin=$(`<button type="button" class="bin c${i}" data-drop="${i}"><b>${label}</b><span class="in"></span></button>`);
  bin.onclick=()=>{if(sel)put(sel,bin);else api.say('اختر عنصراً أولاً ثم اضغط على المجموعة')};bins.append(bin);
  items.forEach(t=>{const b=btn(t);b.dataset.bin=i;left++;const choose=()=>{sel?.classList.remove('sel');sel=b;b.classList.add('sel')};
   b.onclick=()=>{if(!b._dragged)choose()};draggable(b,d=>{if(bins.contains(d))put(b,d)});pool.append(b)})});
 sh([...pool.children]).forEach(c=>pool.append(c));el.append(pool,bins);
 api.solve=()=>{const b=pool.firstElementChild;if(b){b.click();bins.children[b.dataset.bin].click()}};
};
/* 5) صِل بين العناصر */
M.match=(el,r,api)=>{
 const w=box('match'),a=box('side'),b=box('side'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');let sel=null,left=r.pairs.length;
 const mk=(t,k,side)=>{const x=btn(t);x.dataset.k=k;x.dataset.s=side;x.onclick=()=>{
  if(!sel||sel.dataset.s===x.dataset.s){sel?.classList.remove('sel');sel=x;x.classList.add('sel');return}
  if(sel.dataset.k===x.dataset.k){const R=w.getBoundingClientRect(),[p,q]=sel.dataset.s==='a'?[sel,x]:[x,sel],P=p.getBoundingClientRect(),Q=q.getBoundingClientRect();
   const l=document.createElementNS(svg.namespaceURI,'line');l.setAttribute('x1',P.left-R.left);l.setAttribute('y1',P.top+P.height/2-R.top);l.setAttribute('x2',Q.right-R.left);l.setAttribute('y2',Q.top+Q.height/2-R.top);svg.append(l);
   [p,q].forEach(e=>{e.disabled=true;e.classList.remove('sel');e.classList.add('good')});sel=null;api.tick();if(--left===0){api.lock();api.win()}}
  else{x.classList.add('bad');setTimeout(()=>x.classList.remove('bad'),500);api.miss();sel.classList.remove('sel');sel=null}};return x};
 sh(r.pairs.map((p,i)=>mk(p[0],i,'a'))).forEach(e=>a.append(e));sh(r.pairs.map((p,i)=>mk(p[1],i,'b'))).forEach(e=>b.append(e));
 w.append(svg,a,b);el.append(w);
 api.solve=()=>{const x=a.querySelector('button:not(:disabled)');if(x){x.click();b.querySelector(`[data-k="${x.dataset.k}"]`).click()}};
};
/* 6) بطاقات الذاكرة */
M.memory=(el,r,api)=>{
 const w=box('cards');let open=[],left=r.pairs.length,busy=false;
 sh(r.pairs.flatMap(([a,b],i)=>[[a,i],[b,i]])).forEach(([t,k])=>{const c=btn(`<span class="back">🌻</span><span class="face">${t}</span>`,'card');c.dataset.k=k;
  c.onclick=()=>{if(busy||c.classList.contains('up'))return;c.classList.add('up');open.push(c);if(open.length<2)return;const[x,y]=open;open=[];
   if(x.dataset.k===y.dataset.k){x.classList.add('good');y.classList.add('good');api.tick();if(--left===0){api.lock();api.win()}}
   else{busy=true;api.soft();setTimeout(()=>{x.classList.remove('up');y.classList.remove('up');busy=false},api.fast?10:900)}};w.append(c)});
 el.append(w);api.solve=()=>{const x=w.querySelector('.card:not(.up)');if(x){x.click();w.querySelector(`.card:not(.up)[data-k="${x.dataset.k}"]`).click()}};
};
/* 7) المتاهة والروبوت */
function makeMaze(n){const wall=Array.from({length:n*n},()=>({U:1,D:1,L:1,R:1})),seen=new Set([0]),st=[0];
 const D={U:[0,-1,'D'],D:[0,1,'U'],L:[-1,0,'R'],R:[1,0,'L']};
 while(st.length){const c=st[st.length-1],x=c%n,y=c/n|0;const nb=sh(Object.keys(D)).find(k=>{const X=x+D[k][0],Y=y+D[k][1];return X>=0&&Y>=0&&X<n&&Y<n&&!seen.has(Y*n+X)});
  if(!nb){st.pop();continue}const t=(y+D[nb][1])*n+x+D[nb][0];wall[c][nb]=0;wall[t][D[nb][2]]=0;seen.add(t);st.push(t)}return wall}
const STEP=n=>({U:-n,D:n,L:-1,R:1});
function path(w,n,from,to){const q=[[from,[]]],seen=new Set([from]);while(q.length){const[c,p]=q.shift();if(c===to)return p;for(const k of'UDLR'){if(w[c][k])continue;const t=c+STEP(n)[k];if(!seen.has(t)){seen.add(t);q.push([t,[...p,k]])}}}return[]}
M.maze=(el,r,api)=>{
 const n=r.size||5,w=makeMaze(n),goal=n*n-1;let pos=0,queue=[],running=false;
 const way=path(w,n,0,goal),cells=way.reduce((a,k)=>(a.push(a[a.length-1]+STEP(n)[k]),a),[0]);
 const need=new Map(),bad=new Map();
 (r.collect||[]).forEach((t,i,a)=>{let c=cells[Math.round((i+1)*(cells.length-1)/(a.length+1))];if(c&&c!==goal)need.set(c,t)});
 if(r.avoid){const off=sh([...Array(n*n).keys()].filter(c=>!cells.includes(c)));r.avoid.forEach((t,i)=>{if(off[i]!=null)bad.set(off[i],t)})}
 const grid=box('maze');grid.style.gridTemplateColumns=`repeat(${n},1fr)`;grid.dir='ltr';
 const draw=()=>{grid.innerHTML='';w.forEach((c,i)=>{const d=box('mc');for(const[k,s]of[['U','Top'],['D','Bottom'],['L','Left'],['R','Right']])if(c[k])d.style['border'+s+'Color']='#2b8a5b';
   d.textContent=i===pos?r.hero:i===goal?r.goal:need.get(i)||bad.get(i)||'';grid.append(d)})};
 const move=k=>{if(w[pos][k])return false;const t=pos+STEP(n)[k];if(bad.has(t)){api.miss('هذا ليس طريق الخير، جرّب طريقاً آخر!');return false}
  pos=t;if(need.has(t)){need.delete(t);api.tick()}draw();if(pos===goal){if(need.size){api.say('اجمع كل ما في الطريق أولاً!')}else{api.lock();api.win()}}return true};
 const pad=box('pad'),qv=box('queue');qv.dir='ltr';const IC={U:'⬆️',D:'⬇️',L:'⬅️',R:'➡️'};
 const press=k=>{if(!r.program){if(!move(k))api.soft();return}if(running)return;queue.push(k);qv.textContent=queue.map(k=>IC[k]).join(' ')};
 for(const k of'ULDR'){const b=btn(IC[k],'arrow a'+k);b.dataset.k=k;b.onclick=()=>press(k);pad.append(b)}
 el.append(grid);
 if(r.program){const run=btn('▶️ نفّذ الأوامر','btn green'),clr=btn('🧽 امسح','btn');
  run.onclick=async()=>{if(running||!queue.length)return;running=true;for(const k of queue){if(pos===goal)break;if(!move(k)){api.miss('اقتربت من الحل! عدّل الأوامر');break}await new Promise(z=>setTimeout(z,api.fast?5:300))}queue=[];qv.textContent='';running=false};
  clr.onclick=()=>{queue=[];qv.textContent=''};const bar=box('row');bar.append(run,clr);el.append(qv,pad,bar);
  api.solve=()=>{if(running)return;queue=path(w,n,pos,goal);run.click()};
 }else{el.append(pad);api.solve=()=>{const k=path(w,n,pos,goal)[0];if(k)pad.querySelector(`[data-k=${k}]`).click()}}
 const key=e=>{const k={ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R'}[e.key];if(k){e.preventDefault();press(k)}};
 document.addEventListener('keydown',key);api.clean(()=>document.removeEventListener('keydown',key));draw();
};
/* 8) البازل: بدّل القطع */
M.jigsaw=(el,r,api)=>{
 const n=r.n||3,pic=ART.scene[r.pic],w=box('jig');w.dir='ltr';w.style.gridTemplateColumns=`repeat(${n},1fr)`;
 if(r.pic==='flag')w.style.aspectRatio='3/2';
 let order=shDiff([...Array(n*n).keys()].map(String)).map(Number),sel=null;
 const draw=()=>{w.innerHTML='';order.forEach((p,i)=>{const b=btn('','piece');b.style.backgroundImage=ART.url(pic);b.style.backgroundSize=`${n*100}% ${n*100}%`;
   b.style.backgroundPosition=`${(p%n)*100/(n-1)}% ${(p/n|0)*100/(n-1)}%`;b.dataset.i=i;if(p===i)b.classList.add('ok');if(sel===i)b.classList.add('sel');
   b.onclick=()=>{if(sel==null){sel=i;draw();return}const before=order.filter((p,i)=>p===i).length;[order[sel],order[i]]=[order[i],order[sel]];sel=null;draw();
    if(order.filter((p,i)=>p===i).length>before)api.tick();if(order.every((p,i)=>p===i)){w.classList.add('done');api.lock();api.win()}};w.append(b)})};
 const mini=box('mini');mini.innerHTML=pic;el.append($('<p class="hint">الصورة المطلوبة (اضغط قطعتين لتبديلهما)</p>'),mini,w);draw();
 api.solve=()=>{const i=order.findIndex((p,i)=>p!==i);if(i<0)return;const j=order.indexOf(i);w.children[i].click();w.children[j].click()};
};
/* 9) اكتشف الاختلاف */
M.diff=(el,r,api)=>{
 const k=r.items.length,idx=sh([...Array(k).keys()]).slice(0,r.n);let left=r.n;
 const jit=r.items.map(()=>[Math.random()*30-15,Math.random()*30-15]);
 const mk=second=>{const s=box('scene');r.items.forEach((t,i)=>{const d=second&&idx.includes(i);const b=btn(d?r.alt[idx.indexOf(i)%r.alt.length]:t,'thing');b.style.transform=`translate(${jit[i][0]}%,${jit[i][1]}%)`;
   if(second){if(d)b.dataset.ok=1;b.onclick=()=>{if(b.dataset.ok){delete b.dataset.ok;b.classList.add('good');api.tick();if(--left===0){api.lock();api.win()}}else if(!b.classList.contains('good'))api.miss()}}else b.tabIndex=-1;s.append(b)});return s};
 const a=mk(false),b=mk(true);el.append($('<p class="hint">الصورة الأولى</p>'),a,$(`<p class="hint">اضغط على ${r.n} أشياء تغيّرت هنا 👇</p>`),b);
 api.solve=()=>b.querySelector('[data-ok]')?.click();
};
/* 10) التلوين */
const COL={أحمر:'#ff595e',برتقالي:'#ff9f1c',أصفر:'#ffd32e',أخضر:'#5fc25a',أزرق:'#4aa8ff',بنفسجي:'#9b5de5',وردي:'#ff85b3',بني:'#a9714b',رمادي:'#b8c0cc',أبيض:'#ffffff',أسود:'#333344'};
M.color=(el,r,api)=>{
 const w=box('paint');w.innerHTML=ART.color[r.pic];const parts=[...w.querySelectorAll('[data-part]')];let cur=null,done=new Set();
 const pal=box('palette');Object.entries(COL).forEach(([n,c])=>{const b=btn(`<i style="background:${c}"></i>${n}`,'swatch');b.dataset.c=n;b.onclick=()=>{cur=n;[...pal.children].forEach(x=>x.classList.toggle('sel',x===b))};pal.append(b)});
 const T=r.targets;if(T){const ul=box('tasks');Object.entries(T).forEach(([p,c])=>ul.append($(`<span class="chip" data-t="${p}">${p}: <b>${c}</b></span>`)));el.append(ul)}
 const goal=T?Object.keys(T).length:parts.length;
 parts.forEach(p=>p.onclick=()=>{const n=p.dataset.part;if(!cur){api.say('اختر لوناً أولاً 🎨');return}
  if(T&&T[n]&&T[n]!==cur){api.miss(`${n} نريده بلون ${T[n]}`);return}
  p.setAttribute('fill',COL[cur]);if(T&&!T[n])return;if(!done.has(n)){done.add(n);api.tick();el.querySelector(`[data-t="${n}"]`)?.classList.add('ok');if(done.size===goal){api.lock();api.win()}}});
 el.append(w,pal);
 api.solve=()=>{const p=parts.find(p=>!done.has(p.dataset.part)&&(!T||T[p.dataset.part]));if(!p)return;pal.querySelector(`[data-c="${T?T[p.dataset.part]:'أزرق'}"]`).click();p.dispatchEvent(new MouseEvent('click'))};
};
/* 11) ركّب الأجزاء */
M.build=(el,r,api)=>{
 const stage=box('stage');stage.innerHTML=ART.figure[r.base];const pool=box('pool');let sel=null,left=r.parts.length;
 const put=(b,s)=>{if(b.dataset.n===s.dataset.drop){s.innerHTML=b.innerHTML;s.classList.add('full');s.disabled=true;b.remove();sel=null;api.tick();if(--left===0){api.lock();api.win()}}else{api.miss();b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),500)}};
 r.parts.forEach(([ic,name,x,y])=>{const s=$(`<button type="button" class="spot" data-drop="${name}" style="left:${x}%;top:${y}%"><small>${name}</small></button>`);s.onclick=()=>{if(sel)put(sel,s);else api.say('اختر قطعة أولاً')};stage.append(s);
  const b=btn(`<span class="ic">${ic}</span><small>${name}</small>`);b.dataset.n=name;b.onclick=()=>{if(b._dragged)return;sel?.classList.remove('sel');sel=b;b.classList.add('sel')};draggable(b,d=>{if(stage.contains(d))put(b,d)});pool.append(b)});
 sh([...pool.children]).forEach(c=>pool.append(c));el.append(stage,pool);
 api.solve=()=>{const b=pool.firstElementChild;if(b){b.click();stage.querySelector(`[data-drop="${b.dataset.n}"]`).click()}};
};
/* 12) عجلة الحظ */
M.wheel=(el,r,api,g)=>{
 const w=$(`<div class="wheelbox"><span class="pin">🔻</span><div class="wheel">${'⭐🎈🌻🚀🍎🐝'.match(/./gu).map((e,i)=>`<span style="transform:rotate(${i*60+30}deg) translateY(-76px)">${e}</span>`).join('')}</div></div>`);
 const b=btn('🎡 أدر العجلة','btn orange');const q=box('after');el.append(w,b,q);
 b.onclick=()=>{b.disabled=true;w.lastElementChild.style.transform=`rotate(${1440+Math.random()*360}deg)`;setTimeout(()=>{b.remove();w.classList.add('small');q.append($(`<h3 class="q">${r.q}</h3>`));const solveSpin=api.solve;M.pick(q,{o:r.o,big:r.big},api,{})},api.fast?10:2200)};
 api.solve=()=>{if(!b.disabled)b.click()};
};
/* 13) المتجر: ادفع المبلغ */
M.shop=(el,r,api,g)=>{
 let sum=0;const unit=g.unit||'قرش';
 el.append($(`<div class="shelf">${r.item.map(([i,n,p])=>`<div class="goods"><span>${i}</span><b>${n}</b><em>${p} ${unit}</em></div>`).join('')}</div>`));
 const total=r.pay??r.item.reduce((s,x)=>s+x[2],0);
 const tray=box('tray'),lab=box('sum'),coins=box('row');const upd=()=>lab.textContent=`في الصندوق: ${sum} ${unit}`;upd();
 (r.coins||[10,5,1]).forEach(c=>{const b=btn(`${c}`,'coin');b.dataset.c=c;b.onclick=()=>{sum+=c;const x=btn(c,'coin small');x.onclick=()=>{sum-=c;x.remove();upd()};tray.append(x);upd();api.pop()};coins.append(b)});
 const ok=btn('✅ ادفع','btn green');ok.onclick=()=>{if(sum===total){api.lock();api.win()}else api.miss(sum<total?'المبلغ قليل، أضف نقوداً':'المبلغ كثير، اضغط على قطعة لإرجاعها')};
 el.append(coins,tray,lab,ok);
 api.solve=()=>{if(sum<total){const c=(r.coins||[10,5,1]).find(c=>c<=total-sum);coins.querySelector(`[data-c="${c}"]`).click()}else ok.click()};
};
/* 14) الساعة */
const clockSvg=(h,m)=>{let n='';for(let i=1;i<=12;i++){const a=i*Math.PI/6;n+=`<text x="${100+72*Math.sin(a)}" y="${106-72*Math.cos(a)}" text-anchor="middle" font-size="17" font-weight="800">${i}</text>`}
 const hand=(deg,len,wd,c)=>`<line x1="100" y1="100" x2="${100+len*Math.sin(deg*Math.PI/180)}" y2="${100-len*Math.cos(deg*Math.PI/180)}" stroke="${c}" stroke-width="${wd}" stroke-linecap="round"/>`;
 return `<svg class="clock" viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" fill="#fff" stroke="#ff9f1c" stroke-width="9"/>${n}${hand((h%12)*30+m/2,44,8,'#3b3054')}${hand(m*6,62,5,'#e8604c')}<circle cx="100" cy="100" r="6" fill="#3b3054"/></svg>`};
const tm=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;
M.clock=(el,r,api)=>{
 if(!r.set){el.append($(`<div>${clockSvg(r.h,r.m)}</div>`));const o=[tm(r.h,r.m),tm(r.h%12+1,r.m),tm((r.h+10)%12+1,r.m),tm(r.h,(r.m+30)%60)];M.pick(el,{o},api,{});return}
 let h=12,m=0;const face=box('face'),lab=box('sum'),row=box('row');const step=r.step||30;
 const upd=()=>{face.innerHTML=clockSvg(h,m);lab.textContent=tm(h,m)};upd();
 const hb=btn('➕ ساعة','btn blue'),mb=btn(`➕ ${step} دقيقة`,'btn orange'),ok=btn('✅ تم','btn green');
 hb.onclick=()=>{h=h%12+1;upd();api.pop()};mb.onclick=()=>{m=(m+step)%60;upd();api.pop()};ok.onclick=()=>{if(h===r.h&&m===r.m){api.lock();api.win()}else api.miss()};
 row.append(hb,mb,ok);el.append(face,row);api.solve=()=>(h!==r.h?hb:m!==r.m?mb:ok).click();
};
/* 15) التقط المتساقط بالسلة */
M.catch=(el,r,api)=>{
 const sky=box('catch');sky.dir='ltr';let lane=1,got=0,items=[],t=0,timer;const need=r.need||6;
 const basket=$('<div class="basket">🧺</div>'),lab=box('sum');const upd=()=>lab.textContent=`جمعت ${got} من ${need}`;upd();
 const go=l=>{lane=Math.max(0,Math.min(2,l));basket.style.left=(lane*33.33+16.66)+'%'};go(1);
 for(let i=0;i<3;i++){const z=btn('','lane');z.style.left=i*33.33+'%';z.onclick=()=>go(i);sky.append(z)}
 sky.append(basket);
 const spawn=()=>{const good=Math.random()<.65;const d=$('<div class="fall"></div>');d.textContent=sh(good?r.good:r.bad)[0];const it={d,good,l:Math.random()*3|0,y:0};d.style.left=(it.l*33.33+16.66)+'%';sky.append(d);items.push(it)};
 timer=setInterval(()=>{if(t++%14===0)spawn();items=items.filter(it=>{it.y+=api.fast?20:3;it.d.style.top=it.y+'%';
   if(it.y<82)return true;it.d.remove();if(it.l===lane){if(it.good){got++;upd();api.tick();if(got>=need){clearInterval(timer);api.lock();api.win()}}else api.miss('انتبه للعوائق!')}return false})},api.fast?5:90);
 api.clean(()=>clearInterval(timer));
 const row=box('row');const L=btn('⬅️','arrow'),R=btn('➡️','arrow');L.onclick=()=>go(lane-1);R.onclick=()=>go(lane+1);row.append(L,R);el.append(lab,sky,row);
 api.solve=()=>{const it=items.filter(i=>i.good).sort((a,b)=>b.y-a.y)[0];const low=items.slice().sort((a,b)=>b.y-a.y)[0];if(it)go(it.l);else if(low)go((low.l+1)%3)};
};
/* 16) تذكّر الترتيب */
M.seq=(el,r,api)=>{
 const seq=sh(r.pool).slice(0,r.len);const show=box('slots'),pool=box('pool'),again=btn('👀 أرني مرة أخرى','btn blue');let n=0,shown=false,to;
 const reveal=()=>{shown=false;show.innerHTML=seq.map(s=>`<div class="slot full">${s}</div>`).join('');pool.classList.add('wait');clearTimeout(to);
  to=setTimeout(()=>{shown=true;show.innerHTML=seq.map((s,i)=>`<div class="slot${i<n?' full':''}">${i<n?s:'❓'}</div>`).join('');pool.classList.remove('wait')},api.fast?10:1200+r.len*600)};
 sh(r.pool).forEach(t=>{const b=btn(t);b.dataset.v=t;b.onclick=()=>{if(!shown)return;if(t===seq[n]){show.children[n].innerHTML=t;show.children[n].classList.add('full');n++;api.tick();if(n===seq.length){api.lock();api.win()}}else{b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),500);api.miss()}};pool.append(b)});
 again.onclick=reveal;el.append(show,again,pool);reveal();api.clean(()=>clearTimeout(to));
 api.solve=()=>{if(shown)pool.querySelector(`[data-v="${seq[n]}"]`)?.click()};
};
/* 17) الصورة المخفية */
M.reveal=(el,r,api)=>{
 const w=$(`<div class="hidden"><span>${r.big}</span><div class="cover">${'<i></i>'.repeat(16)}</div></div>`);const more=btn('🔍 اكشف قطعة','btn blue');
 let tiles=sh([...w.querySelectorAll('i')]);const open=()=>{tiles.pop()?.classList.add('off')};open();open();more.onclick=()=>{open();api.pop()};
 el.append(w,more);M.pick(el,{o:r.o},api,{});const s=api.solve;api.solve=()=>{w.querySelectorAll('i').forEach(i=>i.classList.add('off'));s()};
};
return {M,sh,$};
})();
