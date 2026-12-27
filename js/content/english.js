/* مادة اللغة الإنجليزية: الصفوف 1-3 */
(()=>{const{G,Q,O,S,R,H,W,K,V}=C;
const P=(t,e,h,r)=>G(t,e,'pick',h,r.map(a=>Q(...a))),
 ORD=(t,e,h,r)=>G(t,e,'order',h,r.map(a=>O(...a))),
 SRT=(t,e,h,r)=>G(t,e,'sort',h,r.map(a=>S(...a))),
 MT=(t,e,h,r,m='match')=>G(t,e,m,h,r.map((p,i)=>R(m==='memory'?'المستوى '+(i+1):'صِل',p))),
 HU=(t,e,h,r)=>G(t,e,'hunt',h,r.map(a=>H(...a))),
 LS=(t,h,r)=>P(t,'👂',h,r.map(([w,o])=>['ماذا سمعت؟',o,'👂',w]));

KAA.games['1'].en=[
HU('صياد الحروف الإنجليزية','🎣','اضغط على الحرف المطلوب.',[['اصطد الحرف A','A A A','B H V'],['اصطد الحرف B','B B B','D P R'],['اصطد الحرف M','M M M','N W H'],['اصطد الحرف S','S S S','Z C G']]),
MT('كبير وصغير','🔠','صِل الحرف الكبير بالصغير.',['A=a|B=b|C=c|D=d','E=e|F=f|G=g|H=h','M=m|N=n|R=r|T=t']),
ORD('قطار ABC','🚂','رتّب الحروف.',[['رتّب','A B C D'],['رتّب','E F G H'],['رتّب','I J K L'],['رتّب','M N O P']]),
P('الحرف الأول','🔤','بأي حرف تبدأ الكلمة؟',[['Apple','A|E|O','🍎'],['Ball','B|D|P','⚽'],['Cat','C|S|O','🐱'],['Dog','D|B|G','🐶'],['Fish','F|V|T','🐟']]),
MT('صِل الكلمة','🔗','صِل الصورة بكلمتها.',['🐱=cat|🐶=dog|🐟=fish','🍎=apple|🍌=banana|🥛=milk','☀️=sun|🌙=moon|⭐=star']),
MT('ذاكرة الصور','🧠','اكشف الصورة وكلمتها.',['🐱=cat|🐶=dog|🐝=bee','📕=book|✏️=pen|👜=bag','🚗=car|🚌=bus|🎈=balloon|⚽=ball'],'memory'),
LS('اسمع واختر','اضغط «اسمع» ثم اختر.',[['red','red|blue|green'],['dog','dog|cat|duck'],['three','three|two|ten'],['book','book|ball|bag'],['sun','sun|bus|cup']]),
P('الألوان','🎨','اختر اسم اللون.',[['ما هذا اللون؟','red|blue|yellow','🔴'],['ما هذا اللون؟','blue|green|red','🔵'],['ما هذا اللون؟','green|black|pink','🟢'],['ما هذا اللون؟','yellow|white|brown','🟡']]),
P('عُدّ معي','🔢','عُدّ واختر العدد.',[['كم عددها؟','one|two|three','🍎'],['كم عددها؟','two|four|one','🐟🐟'],['كم عددها؟','three|five|two','⭐⭐⭐'],['كم عددها؟','five|four|six','🎈🎈🎈🎈🎈']]),
SRT('حيوان أم طعام؟','🧺','ضع كل كلمة في مكانها.',[['صنّف','🐾 Animals:cat,dog,cow;🍽️ Food:rice,bread,egg'],['صنّف','🎨 Colors:red,blue,pink;🔢 Numbers:one,two,six']])];

KAA.games['2'].en=[
ORD('ركّب الكلمة','🧩','رتّب الحروف لتكوّن الكلمة.',[['🐱','c a t','cat'],['🐶','d o g','dog'],['☀️','s u n','sun'],['📕','b o o k','book'],['🐟','f i s h','fish']]),
P('الحرف الناقص','✏️','اختر الحرف الناقص.',[['h _ t','a|e|u','🎩'],['p _ n','e|a|o','🖊️'],['c _ p','u|i|e','🥤'],['b _ d','e|a|o','🛏️'],['p _ g','i|a|e','🐷']]),
MT('عائلتي','👨‍👩‍👧','صِل الكلمة بمعناها.',['father=أب|mother=أم|sister=أخت','brother=أخ|grandfather=جد|grandmother=جدة','baby=طفل رضيع|family=عائلة|friend=صديق']),
MT('ذاكرة جسمي','🧠','اكشف الصورة وكلمتها.',['👁️=eye|👂=ear|👃=nose','👄=mouth|✋=hand|🦶=foot','🦷=tooth|👅=tongue|🦵=leg|💪=arm'],'memory'),
SRT('صنّف الكلمات','🧺','ضع كل كلمة في مكانها.',[['صنّف','🏫 School:pen,desk,ruler;🏠 Home:bed,sofa,door'],['صنّف','🍎 Fruit:apple,banana,orange;🥕 Vegetables:carrot,potato,onion']]),
LS('اسمع واختر','اضغط «اسمع» ثم اختر.',[['teacher','teacher|table|tiger'],['window','window|water|winter'],['chair','chair|cheese|chicken'],['seven','seven|six|eleven'],['mother','mother|brother|father']]),
P('أيام وأعداد','📅','اختر الإجابة الصحيحة.',[['ما اليوم الذي يأتي بعد Sunday؟','Monday|Friday|Tuesday'],['ما اليوم الذي يأتي بعد Thursday؟','Friday|Sunday|Wednesday'],['12','twelve|twenty|two'],['15','fifteen|fifty|five'],['20','twenty|twelve|ten']]),
HU('صائد الكلمات','🎯','اضغط على الكلمات المطلوبة.',[['اصطد الحيوانات','lion duck horse','desk milk'],['اصطد الألوان','red green white','ten cat'],['اصطد الأعداد','four nine ten','book blue']]),
P('This is…','👉','أكمل الجملة.',[['This is a ___','car|cat|cup','🚗'],['This is an ___','egg|pen|bag','🥚'],['I can ___','swim|chair|red','🏊'],['I like ___','apples|run|happy','🍎']]),
ORD('رتّب الجملة','🗺️','رتّب الكلمات.',[['👧','I|am|a|girl.'],['📕','This|is|my|book.'],['🍌','I|like|bananas.'],['🐱','The|cat|is|small.']])];

KAA.games['3'].en=[
ORD('بنّاء الجمل','🏗️','رتّب الكلمات لتكوّن جملة.',[['⚽','He|plays|football.'],['🏫','I|go|to|school.'],['📖','She|is|reading|a|story.'],['❓','What|is|your|name?'],['🌧️','It|is|raining|today.']]),
P('am / is / are','🧩','اختر الكلمة الصحيحة.',[['I ___ a student.','am|is|are'],['She ___ happy.','is|am|are'],['They ___ friends.','are|is|am'],['It ___ a big tree.','is|are|am'],['We ___ at home.','are|am|is']]),
MT('الأضداد','↔️','صِل الكلمة بعكسها.',['big=small|hot=cold|up=down','happy=sad|fast=slow|new=old','open=close|day=night|tall=short']),
P('مفرد وجمع','👥','اختر الجمع الصحيح.',[['one book, two ___','books|bookes|book'],['one box, two ___','boxes|boxs|box'],['one child, two ___','children|childs|childes'],['one baby, two ___','babies|babys|babyes'],['one man, two ___','men|mans|manes']]),
P('أين القطة؟','📦','اختر حرف الجر المناسب.',[['القطة داخل الصندوق','in|on|under','📦🐱'],['الكتاب فوق الطاولة','on|in|under','📕'],['الكرة تحت الكرسي','under|on|in','🪑⚽']]),
MT('ذاكرة المهن','🧠','اكشف الصورة وكلمتها.',['👨‍⚕️=doctor|👩‍🏫=teacher|👨‍🍳=cook','👨‍🌾=farmer|👮=police officer|👩‍🚒=firefighter','👩‍✈️=pilot|👷=builder|👩‍🔬=scientist|👨‍🎨=painter'],'memory'),
SRT('اسم أم فعل؟','🧺','صنّف الكلمات.',[['صنّف','📦 Nouns:school,apple,horse;🏃 Verbs:run,eat,write'],['صنّف','☀️ Summer:hot,beach,swim;❄️ Winter:cold,rain,coat']]),
LS('اسمع الجملة','اضغط «اسمع» ثم اختر.',[['I am hungry','I am hungry|I am angry|I am happy'],['It is half past two','It is half past two|It is half past ten|It is two'],['She has a red bag','She has a red bag|She has a red hat|He has a red bag'],['I get up early','I get up early|I get up late|I go to bed early']]),
G('سلة الكلمات','🍉','catch','التقط الفواكه فقط.',[K('التقط الفواكه','🍎 🍌 🍇','🚗 👟 🔑',6)]),
P('افهم واختر','📚','اقرأ ثم أجب.',[['Sami has a dog. It is black. What colour is the dog?','black|white|brown','🐕'],['Lina is seven. How old is Lina?','seven|six|ten','👧'],['Omar likes milk. What does Omar like?','milk|juice|tea','👦'],['The ball is under the bed. Where is the ball?','under the bed|on the bed|in the box','🛏️']])];
})();
