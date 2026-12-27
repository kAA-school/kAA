(()=>{
const {$,M,sh}=Engine,K=window.KAA,app=document.getElementById('app');
const KEY='kaa-learnplay-v1';
let db={cur:null,players:{},sound:true},canSave=true;
try{db={...db,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){canSave=false}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){canSave=false}};
const me=()=>db.players[db.cur];

/* الأصوات */
let ac;const tone=(fs,d=.12,type='sine')=>{if(!db.sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();
 fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*d;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)})}catch(e){}};
const SND={ok:()=>tone([523,659,784]),no:()=>tone([300,250],.15),star:()=>tone([880,1175,1568],.1,'triangle'),win:()=>tone([523,659,784,1047,784,1047],.13,'triangle'),go:()=>tone([440],.06),pop:()=>tone([700],.07)};
const speak=t=>{if(!('speechSynthesis' in window)){toast('الصوت غير متاح على هذا الجهاز: '+t);return}const u=new SpeechSynthesisUtterance(t),en=!/[\u0621-\u064A]/.test(t);u.lang=en?'en-US':'ar-SA';u.rate=.8;
 const v=speechSynthesis.getVoices();const ar=v.find(x=>x.lang.startsWith(en?'en':'ar'));if(ar)u.voice=ar;else if(v.length)toast('لا يوجد صوت مناسب على هذا الجهاز. اطلب من معلمك قراءة: '+t);speechSynthesis.cancel();speechSynthesis.speak(u)};
let tt;function toast(t,c=''){const e=document.getElementById('toast');e.textContent=t;e.className='show '+c;clearTimeout(tt);tt=setTimeout(()=>e.className='',2200)}

/* النقاط والنجوم */
const allGames=(g,s)=>K.games[g][s];
const stats=(p=me())=>{const done=p?Object.keys(p.games):[];let stars=0;done.forEach(id=>stars+=p.games[id].stars+1);
 const full=[];for(const g in K.games)for(const s in K.games[g]){const n=allGames(g,s).filter((_,i)=>p?.games[`${g}-${s}-${i}`]).length;if(n===allGames(g,s).length){full.push(g+s);stars+=5}}
 return {done,stars,full,perfect:done.filter(id=>p.games[id].stars===3).length,subs:new Set(done.map(i=>i.split('-')[1])).size}};
const BADGES=[['🌱','البداية','أكمل أول لعبة',s=>s.done.length>=1],['🚶','المستكشف','أكمل 5 ألعاب',s=>s.done.length>=5],['🏃','المغامر','أكمل 20 لعبة',s=>s.done.length>=20],['🦸','البطل','أكمل 50 لعبة',s=>s.done.length>=50],
 ['🌟','نجم لامع','اجمع 30 نجمة',s=>s.stars>=30],['💫','كنز النجوم','اجمع 100 نجمة',s=>s.stars>=100],['🎯','دقة عالية','10 ألعاب بثلاث نجوم',s=>s.perfect>=10],['🌈','محب التنوع','العب في 7 مواد',s=>s.subs>=7],['🏆','سيد المادة','أكمل كل ألعاب مادة',s=>s.full.length>=1]];
const GIFTS=[[15,'🦋','فراشة ملوّنة'],[35,'🚀','صاروخ البراعم'],[70,'🦄','حصان الأحلام'],[120,'🐬','الدلفين الذكي'],[200,'👑','تاج البطل'],[300,'🏰','قلعة المعرفة']];

/* الصفحات */
let cleaners=[];const leave=()=>{cleaners.forEach(f=>f());cleaners=[];document.querySelectorAll('.ghost,.overlay').forEach(e=>e.remove());window.speechSynthesis?.cancel()};
const top=(back,title)=>{const p=me(),s=p?stats():null;return `<header>${back!=null?`<a class="round" href="#${back}" aria-label="رجوع">➡️</a>`:`<img class="logo" src="assets/logo.jpg" alt="شعار مدارس أكاديمية خليل الرحمن">`}
 <b class="title">${title}</b>${p?`<a class="stars" href="#/me">⭐ ${s.stars}</a>`:''}<button class="round" id="snd" aria-label="تشغيل أو إيقاف الصوت">${db.sound?'🔊':'🔇'}</button></header>`};
const page=(html,cls='')=>{app.className=cls;app.innerHTML=html;document.getElementById('snd').onclick=e=>{db.sound=!db.sound;save();e.target.textContent=db.sound?'🔊':'🔇';SND.go()};scrollTo(0,0)};
const bar=(n,t)=>`<div class="bar"><i style="width:${t?n/t*100:0}%"></i></div><small>${n} من ${t}</small>`;

function home(){
 const p=me();
 page(`${top(null,'')}
 <section class="hero"><img class="biglogo" src="assets/logo.jpg" alt=""><h1>🌻 براعم خليل الرحمن</h1><h2 dir="ltr">LEARN &amp; PLAY</h2><p class="slogan">نتعلّم، نلعب، ونبدع!</p>
 <div class="welcome"><div class="mascot">${ART.mascot.sun}</div><div class="bubble">${p?`أهلاً يا ${esc(p.name)}! جاهز لمغامرة جديدة؟`:'أهلاً يا بطل! أنا «شمّوسة». اكتب اسماً مستعاراً واختر صفك لنبدأ المغامرة!'}</div></div></section>
 <form id="who"><input id="nick" maxlength="16" placeholder="اسمك المستعار" autocomplete="off" value="${p?esc(p.name):''}"><button class="btn green">حفظ</button></form>
 ${Object.keys(db.players).length>1?`<div class="row">${Object.entries(db.players).map(([k,x])=>`<button class="btn who" data-k="${esc(k)}">${esc(x.name)}</button>`).join('')}</div>`:''}
 <div class="grades">${K.grades.map(g=>`<a class="grade" style="--c:${g.color};--d:${g.dark}" href="#/g/${g.id}"><div>${ART.mascot[g.mascot]}</div><b>${g.name}</b><span>${g.world}</span></a>`).join('')}</div>
 <p class="note">${canSave?'💾 يُحفظ تقدمك على هذا الجهاز وهذا المتصفح فقط.':'⚠️ المتصفح لا يسمح بالحفظ حالياً، لن يبقى تقدمك بعد الإغلاق.'}</p>`);
 document.getElementById('who').onsubmit=e=>{e.preventDefault();const n=document.getElementById('nick').value.trim();if(!n){toast('اكتب اسماً مستعاراً أولاً');return}setPlayer(n);home();toast(`أهلاً يا ${n}! اختر صفك 👇`)};
 app.querySelectorAll('.who').forEach(b=>b.onclick=()=>{db.cur=b.dataset.k;save();home()});
 app.querySelectorAll('.grade').forEach(a=>a.addEventListener('click',()=>{const n=document.getElementById('nick').value.trim();setPlayer(n||me()?.name||'بطل البراعم');SND.go()}));
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function setPlayer(n){const k='p:'+n;if(!db.players[k])db.players[k]={name:n,games:{}};db.cur=k;save()}

function gradePage(gid){
 const g=K.grades.find(x=>x.id===gid);if(!g)return home();const p=me();
 page(`${top('/',g.name)}<div class="world"><div class="mascot">${ART.mascot[g.mascot]}</div><h2>${g.world}</h2><p>اختر مادتك المفضلة!</p></div>
 <div class="subjects">${K.subjects.map(s=>{const l=allGames(gid,s.id),n=l.filter((_,i)=>p?.games[`${gid}-${s.id}-${i}`]).length;return `<a class="subject" style="--c:${s.color}" href="#/g/${gid}/${s.id}"><span class="ic">${s.icon}</span><b>${s.name}</b>${bar(n,l.length)}</a>`}).join('')}</div>`,'g'+gid);
}
function subjectPage(gid,sid){
 const g=K.grades.find(x=>x.id===gid),s=K.subjects.find(x=>x.id===sid);if(!g||!s)return home();const l=allGames(gid,sid),p=me();
 const n=l.filter((_,i)=>p?.games[`${gid}-${sid}-${i}`]).length;
 page(`${top('/g/'+gid,s.name+' - '+g.name)}<div class="banner" style="--c:${s.color}"><div class="deco">${s.deco}</div><h2>${s.icon} ${s.name}</h2>${bar(n,l.length)}</div>
 <div class="games">${l.map((x,i)=>{const r=p?.games[`${gid}-${sid}-${i}`];return `<a class="game" style="--c:${s.color}" href="#/play/${gid}/${sid}/${i}"><span class="ic">${x.e}</span><b>${x.t}</b><span class="st">${r?'⭐'.repeat(r.stars)+'☆'.repeat(3-r.stars):'▶️ العب'}</span></a>`}).join('')}</div>`,'g'+gid);
}
/* المعادلات والأعداد تُعرض من اليسار إلى اليمين */
const isNum=s=>/[0-9]/.test(s)&&!/[\u0621-\u064A]/.test(s)||/^[<>=]$/.test(s.trim());
function ltrFix(el){el.querySelectorAll('.q,.big,.tile,.chip').forEach(x=>{if(isNum(x.textContent)||isLtrItem(x.textContent)||/^[A-Za-z]/.test(x.textContent.trim()))x.dir='ltr'});
 /* اتجاه الخانات يتبع القطع المرتَّبة نفسها، لا أرقام الخانات 1 2 3 */
 el.querySelectorAll('.pool').forEach(x=>{const t=[...x.children].map(c=>c.dataset.v||c.textContent);if(t.length&&t.every(isLtrItem)){x.dir='ltr';if(x.previousElementSibling?.matches('.slots'))x.previousElementSibling.dir='ltr'}})}
const isLtrItem=v=>/^[0-9 ×+−÷]+$/.test(v)||/[A-Za-z]/.test(v)&&!/[\u0621-\u064A]/.test(v);
let mo;function ltrWatch(b){mo?.disconnect();mo=new MutationObserver(()=>ltrFix(b));mo.observe(b,{childList:true,subtree:true})}
const PRAISE=['أحسنت يا بطل!','رائع جداً!','إجابة صحيحة!','ممتاز!'],TRY=['حاول مرة أخرى!','أنت تستطيع!','اقتربت من الحل!'];
function play(gid,sid,i){
 const g=allGames(gid,sid)?.[i],s=K.subjects.find(x=>x.id===sid);if(!g)return home();if(!me())setPlayer('بطل البراعم');
 const rounds=g.shuffle===false?g.rounds:sh(g.rounds);let n=0,score=0,miss=0,roundMiss=0,locked=false,acts=0,alive=true;
 page(`${top(`/g/${gid}/${sid}`,g.e+' '+g.t)}<p class="help"><span class="mini-mascot">${ART.mascot[K.grades.find(x=>x.id===gid).mascot]}</span>${g.h}</p>
 <div class="hud"><span id="stage"></span><span id="score"></span></div><main id="board" style="--c:${s.color}"></main>
 <div class="row foot"><button class="btn" id="again">🔁 إعادة اللعب</button><a class="btn" href="#/g/${gid}/${sid}">📋 قائمة الألعاب</a></div>`,'g'+gid);
 const board=document.getElementById('board');cleaners.push(()=>alive=false);
 document.getElementById('again').onclick=()=>route();
 const hud=()=>{document.getElementById('stage').textContent=`المرحلة ${Math.min(n+1,rounds.length)} من ${rounds.length}`;document.getElementById('score').textContent=`النقاط: ${score}`};
 const rc=[];const clearRound=()=>{rc.splice(0).forEach(f=>f())};cleaners.push(clearRound);
 function round(){clearRound();locked=false;roundMiss=0;hud();board.innerHTML='';const r=rounds[n];
  const q=g.m==='wheel'?'أدر العجلة وخذ تحديك!':r.q;if(q)board.append($(`<h3 class="q">${q}</h3>`));
  const api={fast:!!window.__fast,speak,clean:f=>rc.push(f),lock:()=>{locked=true;board.classList.add('locked')},
   say:t=>toast(t),pop:SND.pop,soft:SND.no,tick:()=>{acts++;SND.pop()},
   miss:t=>{miss++;roundMiss++;SND.no();toast(t||sh(TRY)[0],'bad')},
   win:()=>{score+=Math.max(2,10-2*roundMiss);n++;hud();SND.ok();toast(sh(PRAISE)[0],'good');
    const t=setTimeout(()=>{if(!alive)return;n<rounds.length?round():finish()},api.fast?20:1400);rc.push(()=>clearTimeout(t))}};
  board.classList.remove('locked');ltrWatch(board);M[g.m](board,r,api,g);window.__solve=()=>{if(!locked)api.solve()};
 }
 function finish(){clearRound();
  const ratio=miss/rounds.length,stars=ratio<=.5?3:ratio<=1.5?2:1,id=`${gid}-${sid}-${i}`,p=me();
  const before=stats(),old=p.games[id];p.games[id]={stars:Math.max(stars,old?.stars||0),best:Math.max(score,old?.best||0),plays:(old?.plays||0)+1};save();
  const after=stats(),news=BADGES.filter(b=>b[3](after)&&!b[3](before)),gift=GIFTS.find(x=>before.stars<x[0]&&after.stars>=x[0]);
  SND.win();setTimeout(SND.star,800);
  const nxt=(i+1)%allGames(gid,sid).length;
  document.body.append($(`<div class="overlay"><div class="confetti">${Array.from({length:28},(_,k)=>`<i style="left:${Math.random()*100}%;animation-delay:${Math.random()*1.5}s">${['🎉','⭐','🌸','🎈'][k%4]}</i>`).join('')}</div>
  <div class="win"><div class="mascot">${ART.mascot.sun}</div><h2>أحسنت يا بطل!</h2><div class="bigstars">${[1,2,3].map(k=>`<span class="${k<=stars?'on':''}">★</span>`).join('')}</div>
  <p>نقاطك: <b>${score}</b> — أفضل نتيجة: <b>${p.games[id].best}</b></p>${news.map(b=>`<p class="new">${b[0]} شارة جديدة: ${b[1]}</p>`).join('')}${gift?'<p class="new">🎁 فُتح صندوق مفاجآت! افتح صفحة إنجازاتي</p>':''}
  <div class="row"><button class="btn" id="re">🔁 مرة أخرى</button><a class="btn green" href="#/play/${gid}/${sid}/${nxt}">⏭️ التالية</a><a class="btn orange" href="#/g/${gid}/${sid}">📋 الألعاب</a></div></div></div>`));
  document.getElementById('re').onclick=()=>route();window.__solve=null;
 }
 round();
}
function mePage(){
 const p=me();if(!p)return home();const s=stats();
 page(`${top('/','إنجازاتي')}<div class="world"><div class="mascot">${ART.mascot.sun}</div><h2>${esc(p.name)}</h2><p>⭐ ${s.stars} نجمة — 🎮 ${s.done.length} لعبة مكتملة</p><small>تحصل على نجوم اللعبة، ونجمة لاكتشاف لعبة جديدة، و5 نجوم لإنهاء مادة.</small></div>
 <h3>🎁 صندوق المفاجآت</h3><div class="chests">${GIFTS.map(([n,e,t])=>s.stars>=n?`<div class="chest open"><span>${e}</span><b>${t}</b></div>`:`<div class="chest"><span>🎁</span><b>عند ${n} نجمة</b></div>`).join('')}</div>
 <h3>🏅 الشارات</h3><div class="chests">${BADGES.map(b=>`<div class="chest ${b[3](s)?'open':'off'}"><span>${b[0]}</span><b>${b[1]}</b><small>${b[2]}</small></div>`).join('')}</div>
 <h3>📊 التقدم</h3>${K.grades.map(g=>`<details ${s.done.some(d=>d.startsWith(g.id+'-'))?'open':''}><summary>${g.name}</summary>${K.subjects.map(x=>{const l=allGames(g.id,x.id);return `<div class="prow"><span>${x.icon} ${x.name}</span>${bar(l.filter((_,i)=>p.games[`${g.id}-${x.id}-${i}`]).length,l.length)}</div>`}).join('')}</details>`).join('')}
 <h3>📝 الألعاب المكتملة وأفضل النتائج</h3>${s.done.length?`<table><tr><th>اللعبة</th><th>النجوم</th><th>أفضل نتيجة</th></tr>${s.done.map(id=>{const[g,x,i]=id.split('-'),gm=K.games[g]?.[x]?.[i];return gm?`<tr><td><a href="#/play/${g}/${x}/${i}">${gm.t}</a></td><td>${'⭐'.repeat(p.games[id].stars)}</td><td>${p.games[id].best}</td></tr>`:''}).join('')}</table>`:'<p>لم تُكمل أي لعبة بعد. هيا نبدأ!</p>'}
 <p class="note">💾 البيانات محفوظة على هذا الجهاز والمتصفح فقط، ولا تنتقل بين الأجهزة.</p>`);
}
function route(){leave();const [a,b,c,d]=location.hash.slice(2).split('/');
 if(a==='g'&&c)subjectPage(b,c);else if(a==='g')gradePage(b);else if(a==='play')play(b,c,+d);else if(a==='me')mePage();else home()}
addEventListener('hashchange',route);route();
})();
