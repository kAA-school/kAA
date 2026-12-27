/* الصفوف والمواد. لإضافة مادة: أضف سطراً هنا ثم ألعابها بنفس المعرف في ملف كل صف */
window.KAA={games:{},
grades:[
 {id:'1',name:'الصف الأول',world:'حديقة النحلة',mascot:'bee',color:'#ffd9bf',dark:'#ff9f68'},
 {id:'2',name:'الصف الثاني',world:'مدينة الروبوت',mascot:'robot',color:'#cdf3dc',dark:'#56c98a'},
 {id:'3',name:'الصف الثالث',world:'غابة البومة الحكيمة',mascot:'owl',color:'#cfe8ff',dark:'#5aa9e6'}],
subjects:[
 {id:'ar',name:'اللغة العربية',icon:'📖',color:'#ff9f1c',deco:'أ ب ت ✏️ 📚'},
 {id:'en',name:'اللغة الإنجليزية',icon:'🔤',color:'#e63973',deco:'A B C ✏️ 🍎'},
 {id:'math',name:'الرياضيات',icon:'🔢',color:'#4aa8ff',deco:'1 2 3 🔺 🟦'},
 {id:'sci',name:'العلوم',icon:'🔬',color:'#5fc25a',deco:'🌱🐝🌦️🧪🌍'},
 {id:'isl',name:'التربية الإسلامية',icon:'🕌',color:'#2fa7a0',deco:'🌙⭐🕌📿'},
 {id:'comp',name:'الحاسوب',icon:'💻',color:'#9b5de5',deco:'🖥️⌨️🖱️🤖'},
 {id:'soc',name:'الاجتماعيات',icon:'🗺️',color:'#e8722c',deco:'🏠🏫🚌🌳'},
 {id:'fun',name:'الترفيه',icon:'🎨',color:'#ff6b9a',deco:'🎈🎡🧩⭐'}]};

/* أدوات مختصرة لكتابة المحتوى (انظر دليل-التعديل.md) */
window.C=(()=>{const sp=s=>s.split(s.includes('|')?'|':' ');
return {
 G:(t,e,m,h,rounds,x)=>({t,e,m,h,rounds,...x}),
 Q:(q,o,big,say)=>({q,o:o.split('|'),big,say}),
 T:(q,v,big)=>({q,big,o:v?['✅ صح','❌ خطأ']:['❌ خطأ','✅ صح']}),
 O:(q,s,done)=>({q,seq:sp(s),done}),
 S:(q,s)=>({q,bins:s.split(';').map(b=>{const[l,i]=b.split(':');return[l,...i.split(',')]})}),
 R:(q,s)=>({q,pairs:s.split('|').map(p=>p.split('='))}),
 H:(q,y,n)=>({q,yes:sp(y),no:sp(n)}),
 Z:(q,hero,goal,size,x)=>({q,hero,goal,size,...x}),
 D:(q,items,alt,n=3)=>({q,items:sp(items),alt:sp(alt),n}),
 W:(q,pool,len)=>({q,pool:sp(pool),len}),
 K:(q,good,bad,need)=>({q,good:sp(good),bad:sp(bad),need}),
 J:(q,pic,n)=>({q,pic,n}),
 CL:(q,pic,t)=>({q,pic,targets:t&&Object.fromEntries(t.split('|').map(p=>p.split('=')))}),
 TM:(h,m,q,set,step)=>({h,m,q,set,step}),
 $:(q,item,coins)=>({q,item,coins}),
 B:(q,base,parts)=>({q,base,parts}),
 V:(q,big,o)=>({q,big,o:o.split('|')})};
})();
