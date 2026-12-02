/* Exam Session module: step 8 (Halls and Seat Plan), version 2.
   Replaces the first seat plan. Halls are entered column by column ("8, 10"),
   the admin sets the usual and the most students per bench, the app works out
   how many benches need the larger number, applies the gender rule and offers
   ready patterns to choose from. One plan for the whole exam. */
window.ESI18N.add({
en:{
 sp_halls:'Halls and benches',sp_halls_h:'For each room give the benches in every column, from the door side, separated by commas. Example: 8, 10 means two columns, 8 benches in the first and 10 in the second.',
 sp_name:'Hall name',sp_cols:'Benches in each column',sp_total:'Benches',sp_add:'Add hall',sp_del:'Delete hall',sp_nohalls:'No halls yet. Add the first hall.',
 sp_rules:'Seating rules',sp_pref:'Usual students per bench',sp_max:'Most students per bench when space is short',sp_pref_h:'College: usually 2. Kindergarten: usually 3.',
 sp_gender:'Boys and girls',sp_g_none:'No rule',sp_g_ends:'A boy and a girl may share a bench only at its two ends (benches with 3 or more students are one gender)',sp_g_hall:'Separate halls for boys and girls',
 sp_mix:'Mix classes on each bench (1st year - 2nd year - 1st year)',
 sp_counts:'Examinees',sp_cnt_line:'{c}: {n} ({m} male, {f} female)',sp_nogender:'{n} examinees have no gender in the student list. They are seated as if there were no rule.',
 sp_patterns:'Ready patterns',sp_patterns_h:'Click a pattern to see it below. The chosen pattern is used for printing.',
 sp_p_auto:'Balanced',sp_p_auto_d:'{p} per bench, {m} only where needed',sp_p_hall:'Girls and boys in separate halls',sp_p_hall_d:'{p} per bench, {m} only where needed',sp_p_pref:'Only {p} per bench',sp_p_pref_d:'Never more than {p}',sp_p_max:'{m} per bench everywhere',sp_p_max_d:'Fewer benches used',
 sp_fits:'All {n} seated',sp_short:'{n} without a seat',sp_use:'{b} benches used, {e} empty',sp_mixline:'{a} benches x {p}, {b} benches x {m}',sp_chosen:'Chosen',
 sp_why_short:'{n} examinees have no seat in this pattern.',sp_why_fix:'For only a few students a new hall is not needed: allow {m} on more benches, or add {b} benches to a hall.',sp_why_fix2:'Add {b} more benches (at {m} per bench) or another hall.',
 sp_view:'Show',sp_v_plan:'Hall plan',sp_v_door:'Door list',sp_v_slip:'Bench slips',sp_allhalls:'All halls',
 sp_front:'FRONT (board side)',sp_col:'Column {n}',sp_bench:'Bench {n}',sp_seats:'{n} seats',sp_hall:'Hall',sp_rolls:'Rolls',sp_total2:'Total',sp_male:'Male',sp_female:'Female',
 sp_plan:'Seat Plan',sp_door:'Hall Door List',sp_slip:'Bench Slips',sp_noex:'No examinees yet. Add students in step 7 and tick who sits.',sp_nohall2:'Add the halls first.',
 sp_left:'L',sp_mid:'M',sp_right:'R',sp_seat:'Seat',sp_legend:'Seat: L = left end, M = middle, R = right end. Shaded seat = female.'
},
bn:{
 sp_halls:'হল ও বেঞ্চ',sp_halls_h:'প্রতিটি কক্ষের প্রতিটি কলামে কয়টা বেঞ্চ, দরজার দিক থেকে কমা দিয়ে লিখুন। যেমন: 8, 10 মানে দুই কলাম, প্রথমটিতে ৮টি আর দ্বিতীয়টিতে ১০টি বেঞ্চ।',
 sp_name:'হলের নাম',sp_cols:'প্রতি কলামে বেঞ্চ',sp_total:'বেঞ্চ',sp_add:'হল যোগ করুন',sp_del:'হল মুছুন',sp_nohalls:'এখনো কোনো হল নেই। প্রথম হলটি যোগ করুন।',
 sp_rules:'বসানোর নিয়ম',sp_pref:'সাধারণত প্রতি বেঞ্চে কয়জন',sp_max:'জায়গা কম হলে প্রতি বেঞ্চে সর্বোচ্চ কয়জন',sp_pref_h:'কলেজে সাধারণত ২ জন। কিন্ডারগার্টেনে সাধারণত ৩ জন।',
 sp_gender:'ছাত্র ও ছাত্রী',sp_g_none:'কোনো নিয়ম নেই',sp_g_ends:'একই বেঞ্চে ছাত্র-ছাত্রী শুধু দুই প্রান্তে বসতে পারবে (৩ বা বেশি জনের বেঞ্চে একই লিঙ্গ)',sp_g_hall:'ছাত্র ও ছাত্রী আলাদা হলে',
 sp_mix:'প্রতি বেঞ্চে ক্লাস মিশিয়ে (১ম বর্ষ - ২য় বর্ষ - ১ম বর্ষ)',
 sp_counts:'পরীক্ষার্থী',sp_cnt_line:'{c}: {n} জন ({m} ছাত্র, {f} ছাত্রী)',sp_nogender:'শিক্ষার্থী তালিকায় {n} জনের লিঙ্গ দেওয়া নেই। তাদের নিয়ম ছাড়াই বসানো হয়েছে।',
 sp_patterns:'রেডি নকশা',sp_patterns_h:'যেকোনো নকশায় ক্লিক করলে নিচে দেখাবে। বাছাই করা নকশাটিই প্রিন্ট হবে।',
 sp_p_auto:'সুষম',sp_p_auto_d:'প্রতি বেঞ্চে {p} জন, দরকার হলে {m} জন',sp_p_hall:'ছাত্রী ও ছাত্র আলাদা হলে',sp_p_hall_d:'প্রতি বেঞ্চে {p} জন, দরকার হলে {m} জন',sp_p_pref:'প্রতি বেঞ্চে শুধু {p} জন',sp_p_pref_d:'কখনো {p} জনের বেশি নয়',sp_p_max:'সব বেঞ্চে {m} জন',sp_p_max_d:'কম বেঞ্চ লাগে',
 sp_fits:'{n} জনই আসন পেয়েছে',sp_short:'{n} জন আসন পায়নি',sp_use:'{b}টি বেঞ্চ ব্যবহৃত, {e}টি খালি',sp_mixline:'{a}টি বেঞ্চে {p} জন, {b}টি বেঞ্চে {m} জন',sp_chosen:'বাছাই করা',
 sp_why_short:'এই নকশায় {n} জন পরীক্ষার্থী আসন পায়নি।',sp_why_fix:'অল্প কয়েকজনের জন্য নতুন হল লাগবে না: আরও কিছু বেঞ্চে {m} জন বসান, অথবা কোনো হলে {b}টি বেঞ্চ বাড়ান।',sp_why_fix2:'আরও {b}টি বেঞ্চ ({m} জন করে) বা আরেকটি হল যোগ করুন।',
 sp_view:'দেখান',sp_v_plan:'হলের নকশা',sp_v_door:'দরজার তালিকা',sp_v_slip:'বেঞ্চ স্লিপ',sp_allhalls:'সব হল',
 sp_front:'সামনে (বোর্ডের দিক)',sp_col:'কলাম {n}',sp_bench:'বেঞ্চ {n}',sp_seats:'{n} আসন',sp_hall:'হল',sp_rolls:'রোল',sp_total2:'মোট',sp_male:'ছাত্র',sp_female:'ছাত্রী',
 sp_plan:'আসন বিন্যাস',sp_door:'হলের দরজার তালিকা',sp_slip:'বেঞ্চ স্লিপ',sp_noex:'এখনো কোনো পরীক্ষার্থী নেই। ধাপ ৭-এ শিক্ষার্থী যোগ করুন ও টিক দিন।',sp_nohall2:'আগে হল যোগ করুন।',
 sp_left:'বাঁ',sp_mid:'মাঝ',sp_right:'ডান',sp_seat:'আসন',sp_legend:'আসন: বাঁ = বাঁ প্রান্ত, মাঝ = মাঝখানে, ডান = ডান প্রান্ত। ছায়া দেওয়া আসন = ছাত্রী।'
}});
(function(){
const U=window.ESUI,St=window.ESStore,D=window.ESDoc,t=U.t,esc=U.esc;
const uid=()=>'h'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const dg=v=>String(v==null?'':v).replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
let view={doc:'plan',hall:''};

/* ---------- halls ---------- */
function colsOf(h){
 let c=dg(h.colBenches||'').split(/[^0-9]+/).map(v=>parseInt(v,10)).filter(n=>n>0);
 if(!c.length){const b=Math.floor(+h.benches)||0,k=Math.max(1,Math.floor(+h.cols)||1);let left=b;for(let i=0;i<k&&left>0;i++){const n=Math.ceil(left/(k-i));c.push(n);left-=n}}
 return c;
}
/* benches in order: column 1 front to back, then column 2 ... */
function benchesOf(h){const out=[];let no=0;colsOf(h).forEach((n,ci)=>{for(let r=0;r<n;r++)out.push({hall:h,col:ci,row:r,no:++no})});return out}
function settings(x){
 const o=x.seat||{},kg=x.institution.type==='kg';
 const pref=clamp(+o.pref||(kg?3:2),1,4),max=clamp(Math.max(+o.max||(kg?3:3),pref),1,4);
 return {pref,max,gender:o.gender||'ends',mix:o.mix!==false,pattern:o.pattern||'auto'};
}
/* ---------- planning ---------- */
const gOf=s=>s.gender==='F'?'F':s.gender==='M'?'M':'';
function sizesFor(n,list,p,m){
 const B=list.length,size=new Array(B).fill(0);
 if(n<=B*p){let left=n;for(let i=0;i<B&&left>0;i++){size[i]=Math.min(p,left);left-=size[i]}return {size,short:0}}
 if(m<=p){size.fill(p);return {size,short:n-B*p}}
 const k=Math.min(B,Math.ceil((n-B*p)/(m-p)));size.fill(p);
 for(let i=B-k;i<B;i++)size[i]=m;
 let over=size.reduce((a,v)=>a+v,0)-n;for(let i=B-1;i>=0&&over>0;i--){const d=Math.min(over,size[i]-p);size[i]-=d;over-=d}
 return {size,short:Math.max(0,n-B*m)};
}
/* fill a set of benches with a set of students, roll serial down the benches seat by seat */
function fill(benches,size,students,st,genderRule){
 const cls=[...new Set(students.map(s=>D.normCls(s.cls)))].map(c=>({c,n:students.filter(s=>D.normCls(s.cls)===c).length})).sort((a,b)=>b.n-a.n).map(v=>v.c);
 const plan=benches.map((b,i)=>({hall:b.hall,col:b.col,row:b.row,no:b.no,size:size[i],gender:'',seats:new Array(size[i]).fill(null)}));
 /* benches with 3 or more students are one gender */
 if(genderRule){
  const big=plan.filter(b=>b.size>=3);let F=students.filter(s=>gOf(s)==='F').length,M=students.filter(s=>gOf(s)==='M').length;
  const cap=big.reduce((a,b)=>a+b.size,0);let fCap=Math.round(cap*F/Math.max(1,F+M));
  let used=0;big.forEach(b=>{if(used+b.size<=fCap||(used<fCap&&F-used>=b.size)){b.gender='F';used+=b.size}else b.gender='M'});
  big.filter(b=>b.gender==='F').forEach(b=>{if(F<b.size){b.gender='M'}});
  const fSeats=big.filter(b=>b.gender==='F').reduce((a,b)=>a+b.size,0),mSeats=big.filter(b=>b.gender==='M').reduce((a,b)=>a+b.size,0);
  /* a group too small for its big benches: make those benches 2 */
  if(fSeats>F)big.filter(b=>b.gender==='F').reverse().forEach(b=>{if(big.filter(v=>v.gender==='F').reduce((a,v)=>a+v.size,0)>F&&b.size>2){b.size=2;b.seats.length=2;b.gender=''}});
  if(mSeats>M)big.filter(b=>b.gender==='M').reverse().forEach(b=>{if(big.filter(v=>v.gender==='M').reduce((a,v)=>a+v.size,0)>M&&b.size>2){b.size=2;b.seats.length=2;b.gender=''}});
 }
 const want=(b,j)=>st.mix&&cls.length>1?cls[j%cls.length]:null;
 const left=students.slice(),res={F:0,M:0},resC={};plan.forEach(b=>{if(b.gender)res[b.gender]+=b.size;if(b.size>=3)for(let j=0;j<b.size;j++){const c=want(b,j);if(c){const k=c+'|'+(b.gender||'*');resC[k]=(resC[k]||0)+1}}});
 const spareC=s=>{const g=gOf(s),c=D.normCls(s.cls),a=resC[c+'|'+g]||0,b=resC[c+'|*']||0;if(!a&&!b)return true;
  return left.filter(v=>gOf(v)===g&&D.normCls(v.cls)===c).length-1>=a&&left.filter(v=>D.normCls(v.cls)===c).length-1>=a+b};
 /* a mixed bench must not use up the students kept back for the one-gender benches */
 const spare=gg=>!gg||left.filter(v=>gOf(v)===gg).length-1>=res[gg];
 const take=(c,g,avoid,big)=>{
  const ok=s=>(!g||gOf(s)===g)&&(!c||D.normCls(s.cls)===c)&&(g||(spare(gOf(s))&&spareC(s)));
  let i=left.findIndex(ok);
  if(i<0&&c){const pool=left.filter(s=>(!g||gOf(s)===g)&&(g||(spare(gOf(s))&&spareC(s))));const counts={};pool.forEach(s=>{const k=D.normCls(s.cls);counts[k]=(counts[k]||0)+1});
   const alt=Object.keys(counts).sort((a,b)=>(avoid.includes(a)-avoid.includes(b))||(counts[b]-counts[a]))[0];if(alt!==undefined)i=left.findIndex(s=>(!g||gOf(s)===g)&&D.normCls(s.cls)===alt&&(g||(spare(gOf(s))&&spareC(s))))}
  if(i<0&&!g)i=left.findIndex(s=>spare(gOf(s)));
  if(i<0&&!g)i=left.findIndex(()=>true);
  if(i<0)return null;const got=left.splice(i,1)[0];if(g)res[g]--;if(big&&c){const k=c+'|'+(g||'*');if(resC[k])resC[k]--}return got;
 };
 const order=n=>n<=2?[0,1].slice(0,n):n===3?[0,2,1]:[0,3,1,2];   /* ends first, middle last */
 for(let pass=0;pass<4;pass++)plan.forEach(b=>{const ord=order(b.size);if(pass>=ord.length)return;const j=ord[pass];
  const nb=[b.seats[j-1],b.seats[j+1]].filter(Boolean).map(s=>D.normCls(s.cls));
  let c=want(b,j);if(c&&nb.includes(c)&&cls.length>1)c=cls.find(v=>!nb.includes(v))||c;
  b.seats[j]=take(want(b,j),b.gender,nb,b.size>=3&&c===want(b,j))});
 /* anyone still left goes to any empty seat the rule allows */
 plan.forEach(b=>b.seats.forEach((v,j)=>{if(v)return;const i=left.findIndex(s=>!b.gender||gOf(s)===b.gender);if(i>=0)b.seats[j]=left.splice(i,1)[0]}));
 return {plan,left};
}
/* students still without a seat: add them to a free or partly free bench, keeping the gender rule */
function topUp(plan,left,m,rule){
 left.slice().forEach(s=>{const g=gOf(s);
  const fits=b=>{const on=b.seats.filter(Boolean);if(on.length>=m)return false;if(!rule||on.length+1<=2)return true;return !!g&&on.every(v=>gOf(v)===g)};
  const b=plan.find(v=>!v.seats.some(Boolean)&&fits(v))||plan.find(fits);if(!b)return;
  b.seats=b.seats.filter(Boolean);b.seats.push(s);b.size=b.seats.length;if(rule&&b.size>=3)b.gender=g;left.splice(left.indexOf(s),1)});
 return left;
}
function makePattern(x,id,ex,st){
 const halls=(x.halls||[]).filter(h=>benchesOf(h).length),p=st.pref,m=st.max,gr=st.gender!=='none';
 let plan=[],left=[];
 if(id==='hall'){
  const F=ex.filter(s=>gOf(s)==='F'),M=ex.filter(s=>gOf(s)!=='F'),groups=[F,M].sort((a,b)=>b.length-a.length);
  /* the bigger group gets the bigger halls until it fits at the usual number per bench; the rest go to the other group */
  const hs=halls.slice().sort((a,b)=>benchesOf(b).length-benchesOf(a).length),share=[[],[]];let cap0=0;
  hs.forEach(h=>{if(cap0<groups[0].length&&share[0].length<hs.length-1){share[0].push(h);cap0+=benchesOf(h).length*p}else share[1].push(h)});
  [0,1].forEach(g=>{const bs=halls.filter(h=>share[g].includes(h)).flatMap(benchesOf),sz=sizesFor(groups[g].length,bs,p,m),r=fill(bs,sz.size,groups[g],st,false);plan.push(...r.plan);left.push(...r.left);
   left.push(...groups[g].filter(s=>!r.plan.some(b=>b.seats.includes(s))&&!r.left.includes(s)))});
  plan.sort((a,b)=>halls.indexOf(a.hall)-halls.indexOf(b.hall)||a.no-b.no);
 }else{
  const bs=halls.flatMap(benchesOf),pp=id==='max'?m:p,mm=id==='pref'?p:m;
  /* spread the larger benches over the halls, at the back of each hall */
  let size;
  if(id==='auto'&&ex.length>bs.length*p&&m>p){
   const k=Math.min(bs.length,Math.ceil((ex.length-bs.length*p)/(m-p)));size=bs.map(()=>p);let done=0;
   halls.forEach((h,hi)=>{const own=bs.map((b,i)=>b.hall===h?i:-1).filter(i=>i>=0),kh=hi===halls.length-1?k-done:Math.round(k*own.length/bs.length);own.slice(own.length-Math.min(kh,own.length)).forEach(i=>{size[i]=m});done+=Math.min(kh,own.length)});
   let over=size.reduce((a,v)=>a+v,0)-ex.length;for(let i=size.length-1;i>=0&&over>0;i--){const d=Math.min(over,size[i]-p);size[i]-=d;over-=d}
   let under=ex.length-size.reduce((a,v)=>a+v,0);for(let i=size.length-1;i>=0&&under>0;i--){const d=Math.min(under,m-size[i]);size[i]+=d;under-=d}
  }else size=sizesFor(ex.length,bs,pp,mm).size;
  const rule=gr&&st.gender==='ends',r=fill(bs,size,ex,st,rule);plan=r.plan;left=topUp(plan,r.left,mm,rule);
  const placed=new Set(plan.flatMap(b=>b.seats).filter(Boolean).map(s=>s.id));left=ex.filter(s=>!placed.has(s.id));
 }
 const used=plan.filter(b=>b.seats.some(Boolean)),cnt={};used.forEach(b=>{const n=b.seats.filter(Boolean).length;cnt[n]=(cnt[n]||0)+1});
 return {id,plan,left,used:used.length,empty:plan.length-used.length,cnt};
}
function patterns(x){
 const st=settings(x),ex=D.examinees(x),ids=['auto'];
 const hasG=ex.some(s=>gOf(s)==='F')&&ex.some(s=>gOf(s)==='M');
 if(hasG&&(x.halls||[]).filter(h=>benchesOf(h).length).length>1)ids.push('hall');
 if(st.max>st.pref){ids.push('pref','max')}
 return {st,ex,list:ids.map(id=>makePattern(x,id,ex,st))};
}
/* the seat plan used everywhere else (duty, attendance, paper count) */
D.seating=function(x){
 const P=patterns(x),st=P.st,pick=P.list.find(v=>v.id===st.pattern)||P.list[0],seats=[];
 (pick?pick.plan:[]).forEach(b=>b.seats.forEach((s,j)=>{if(s)seats.push({hall:b.hall,bench:b.no,seat:j+1,s,b})}));
 const byHall=new Map();seats.forEach(v=>{if(!byHall.has(v.hall.id))byHall.set(v.hall.id,[]);byHall.get(v.hall.id).push(v)});
 const hallOf=new Map();seats.forEach(v=>hallOf.set(v.s.id,v.hall));
 const halls=(x.halls||[]).filter(h=>byHall.has(h.id));
 return {seats,left:pick?pick.left:P.ex,byHall,hallOf,ex:P.ex,halls,capacity:(x.halls||[]).reduce((a,h)=>a+benchesOf(h).length*st.max,0),pattern:pick,st};
};
/* ---------- documents ---------- */
const seatName=(n,j)=>n===1?'':n===2?(j===0?t('sp_left'):t('sp_right')):j===0?t('sp_left'):j===n-1?t('sp_right'):t('sp_mid');
const short=c=>{const m=String(c||'').match(/\d+/);return m?m[0]:String(c||'').slice(0,4)};
function hallPlanDoc(x,h,plan){
 const mine=plan.filter(b=>b.hall===h),cols=colsOf(h),list=mine.flatMap(b=>b.seats.filter(Boolean));
 return `<div class="es-paper es-sp">${D.docHead(x,t('sp_plan')+' - '+h.name)}<div class="es-front">${t('sp_front')}</div>
  <div class="es-coach" style="grid-template-columns:repeat(${cols.length},1fr)">${cols.map((n,ci)=>`<div class="es-ccol"><div class="es-chd">${t('sp_col',{n:ci+1})}</div>${mine.filter(b=>b.col===ci).map(b=>`<div class="es-kb ${b.seats.some(Boolean)?'':'es-kempty'}"><span>${t('sp_bench',{n:b.no})}</span><div>${b.seats.length?b.seats.map((s,j)=>s?`<div class="es-ks ${gOf(s)==='F'?'es-f':''}"><b>${esc(s.roll||'—')}</b><small>${esc(short(s.cls))}${gOf(s)?' · '+gOf(s):''}</small></div>`:'<div class="es-ks es-knone"></div>').join(''):'<div class="es-ks es-knone"></div>'}</div></div>`).join('')}</div>`).join('')}</div>
  <div class="es-legend"><span><b>${t('sp_total2')}: ${list.length}</b></span>${[...new Set(list.map(s=>s.cls||''))].map(c=>`<span>${esc(D.clsLabel(c))}: ${list.filter(s=>(s.cls||'')===c).length}</span>`).join('')}<span>${t('sp_male')}: ${list.filter(s=>gOf(s)==='M').length}</span><span>${t('sp_female')}: ${list.filter(s=>gOf(s)==='F').length}</span><br><span>${t('sp_legend')}</span></div></div>`;
}
function ranges(list){
 const nums=list.map(s=>String(s.roll)).filter(Boolean),out=[];let a=null,b=null;const flush=()=>{if(a!==null)out.push(a===b?String(a):a+' - '+b)};
 nums.forEach(r=>{const n=/^\d+$/.test(r)?+r:null;if(n!==null&&typeof b==='number'&&n===b+1)b=n;else{flush();a=b=n===null?r:n}});flush();return out.join(', ');
}
function doorDoc(x,h,plan){
 const list=plan.filter(b=>b.hall===h).flatMap(b=>b.seats.filter(Boolean)),cl=[...new Set(list.map(s=>s.cls||''))];
 return `<div class="es-paper es-sp">${D.docHead(x,t('sp_door')+' - '+h.name)}<div class="es-doorbig">${esc(h.name)}</div>
  <table class="es-dtab es-doort"><thead><tr><th style="width:30mm">${t('ad_class')}</th><th>${t('sp_rolls')}</th><th style="width:22mm">${t('sp_total2')}</th></tr></thead><tbody>
  ${cl.map(c=>{const sub=list.filter(s=>(s.cls||'')===c).sort((a,b)=>(parseFloat(a.roll)||0)-(parseFloat(b.roll)||0));return `<tr><td class="es-dc"><b>${esc(D.clsLabel(c))}</b></td><td>${esc(ranges(sub))}</td><td class="es-dc"><b>${sub.length}</b></td></tr>`}).join('')}
  <tr><td class="es-dc" colspan="2" style="text-align:right"><b>${t('sp_total2')}</b></td><td class="es-dc"><b>${list.length}</b></td></tr></tbody></table>${D.signs(x)}</div>`;
}
function slipsDoc(x,plan,hall){
 const items=[];plan.filter(b=>!hall||b.hall===hall).forEach(b=>b.seats.forEach((s,j)=>{if(s)items.push({s,b,j})}));
 const pages=[];for(let i=0;i<items.length;i+=24)pages.push(items.slice(i,i+24));
 return pages.map(pg=>`<div class="es-paper es-slips">${pg.map(({s,b,j})=>{const ph=window.ESPhotos?window.ESPhotos.get(s.roll):'';
  return `<div class="es-slip">${ph?`<img src="${ph}" alt="">`:''}<div class="es-slt"><div class="es-sln">${esc(x.institution.name||'')}</div><div class="es-slr">${esc(s.roll||'—')}</div><div class="es-slname">${esc(s.name)}</div><div class="es-slm">${esc(D.clsLabel(s.cls||''))}${s.group?' · '+esc(s.group):''}</div><div class="es-slm"><b>${esc(b.hall.name)}</b> · ${t('sp_bench',{n:b.no})}${b.size>1?' · '+t('sp_seat')+' '+seatName(b.size,j):''}</div></div></div>`}).join('')}</div>`).join('');
}
/* ---------- screen ---------- */
function cardHtml(pt,st,chosen){
 const p=st.pref,m=st.max,a=pt.cnt[p]||0,b=Object.keys(pt.cnt).filter(k=>+k>p).reduce((s,k)=>s+pt.cnt[k],0);
 const name={auto:t('sp_p_auto'),hall:t('sp_p_hall'),pref:t('sp_p_pref',{p}),max:t('sp_p_max',{m})}[pt.id],desc={auto:t('sp_p_auto_d',{p,m}),hall:t('sp_p_hall_d',{p,m}),pref:t('sp_p_pref_d',{p}),max:t('sp_p_max_d')}[pt.id];
 const placed=pt.plan.reduce((s,v)=>s+v.seats.filter(Boolean).length,0);
 return `<button type="button" class="es-pcard ${chosen?'on':''}" data-es="sp-pick" data-es-v="${pt.id}" aria-pressed="${chosen}">
  <div class="es-pch"><b>${esc(name)}</b>${chosen?`<em>${t('sp_chosen')}</em>`:''}</div><small>${esc(desc)}</small>
  <div class="es-pmini">${miniHtml(pt)}</div>
  <div class="es-pst ${pt.left.length?'bad':'ok'}">${pt.left.length?t('sp_short',{n:pt.left.length}):t('sp_fits',{n:placed})}</div>
  <small>${t('sp_use',{b:pt.used,e:pt.empty})}${b?' · '+t('sp_mixline',{a,p,b,m}):''}</small></button>`;
}
function miniHtml(pt){
 const halls=[...new Set(pt.plan.map(b=>b.hall))];
 return halls.map(h=>{const mine=pt.plan.filter(b=>b.hall===h),cols=colsOf(h);return `<div class="es-mh"><i>${esc(h.name)}</i><div class="es-mcols">${cols.map((n,ci)=>`<div>${mine.filter(b=>b.col===ci).map(b=>`<span class="es-mb">${b.seats.map(s=>`<u class="${!s?'':gOf(s)==='F'?'f':'m'}"></u>`).join('')}</span>`).join('')}</div>`).join('')}</div></div>`}).join('');
}
function outHtml(x){
 const halls=(x.halls||[]).filter(h=>benchesOf(h).length),ex=D.examinees(x);
 if(!halls.length)return `<div class="es-card"><div class="es-empty"><p>${t('sp_nohall2')}</p></div></div>`;
 if(!ex.length)return `<div class="es-card"><div class="es-empty"><p>${t('sp_noex')}</p></div></div>`;
 const P=patterns(x),st=P.st,pick=P.list.find(v=>v.id===st.pattern)||P.list[0];
 const byC=[...new Set(ex.map(s=>s.cls||''))].map(c=>{const l=ex.filter(s=>(s.cls||'')===c);return t('sp_cnt_line',{c:esc(D.clsLabel(c)),n:l.length,m:l.filter(s=>gOf(s)==='M').length,f:l.filter(s=>gOf(s)==='F').length})});
 const noG=ex.filter(s=>!gOf(s)).length;
 let why='';if(pick.left.length){const n=pick.left.length,B=Math.ceil(n/st.max);why=`<div class="es-warn"><b>${t('sp_why_short',{n})}</b><br>${n<=12?t('sp_why_fix',{m:st.max,b:B}):t('sp_why_fix2',{b:B,m:st.max})}</div>`}
 const hsel=view.hall&&halls.some(h=>h.id===view.hall)?halls.filter(h=>h.id===view.hall):halls;
 const docs=view.doc==='door'?hsel.map(h=>doorDoc(x,h,pick.plan)).join(''):view.doc==='slip'?slipsDoc(x,pick.plan,view.hall?hsel[0]:null):hsel.map(h=>hallPlanDoc(x,h,pick.plan)).join('');
 return `<div class="es-card es-noprint"><h3>${t('sp_counts')}: ${ex.length}</h3><p class="es-mute" style="margin:0">${byC.join(' · ')}</p>${noG&&st.gender!=='none'?`<p class="es-note bad" style="margin-top:10px">${t('sp_nogender',{n:noG})}</p>`:''}</div>
  <div class="es-card es-noprint"><h3>${t('sp_patterns')}</h3><p class="es-mute">${t('sp_patterns_h')}</p><div class="es-pcards">${P.list.map(pt=>cardHtml(pt,st,pt===pick)).join('')}</div></div>
  <div class="es-noprint">${why}</div>
  <div class="es-card es-noprint"><label class="es-l" style="margin-top:0">${t('sp_view')}</label><div class="es-seg">${[['plan','sp_v_plan'],['door','sp_v_door'],['slip','sp_v_slip']].map(([k,l])=>`<button type="button" class="${view.doc===k?'on':''}" data-es="sp-doc" data-es-v="${k}" aria-pressed="${view.doc===k}">${t(l)}</button>`).join('')}</div>
   <div class="es-seg" style="margin-left:10px">${[['',t('sp_allhalls')],...halls.map(h=>[h.id,h.name])].map(([k,l])=>`<button type="button" class="${(view.hall||'')===k?'on':''}" data-es="sp-hall" data-es-v="${esc(k)}" aria-pressed="${(view.hall||'')===k}">${esc(l)}</button>`).join('')}</div>
   <div class="es-row"><button type="button" class="es-btn es-navy es-xl" data-es="hl-print">🖨 ${t('rt_print')}</button></div></div>
  <div class="es-paperwrap es-pages">${docs}</div>`;
}
function seatplan(){
 const x=St.exam(),hs=x.halls||[],st=settings(x);
 const opt=(k,list,cur)=>list.map(([v,l])=>`<label class="es-check"><input type="radio" name="es-sp-${k}" data-es-sp="${k}" value="${v}" ${String(cur)===String(v)?'checked':''}><span>${l}</span></label>`).join('');
 return `<div class="es-card es-noprint"><h3>${t('sp_halls')}</h3><p class="es-mute">${t('sp_halls_h')}</p>
   ${hs.length?`<div class="es-tw"><table class="es-t"><thead><tr><th class="es-n">#</th><th style="min-width:200px">${t('sp_name')}</th><th style="min-width:220px">${t('sp_cols')}</th><th>${t('sp_total')}</th><th></th></tr></thead><tbody>
    ${hs.map((h,i)=>`<tr><td class="es-n">${i+1}</td><td><input class="es-c" data-es-spf="${h.id}:name" value="${esc(h.name||'')}" aria-label="${esc(t('sp_name'))} ${i+1}" autocomplete="off"></td><td><input class="es-c" data-es-spf="${h.id}:colBenches" value="${esc(h.colBenches!=null?h.colBenches:colsOf(h).join(', '))}" placeholder="8, 10" aria-label="${esc(t('sp_cols'))} ${i+1}" autocomplete="off"></td><td class="es-pad es-dc" data-es-spc="${h.id}">${benchesOf(h).length}</td><td><button type="button" class="es-x" data-es="sp-del" data-es-v="${h.id}" aria-label="${esc(t('sp_del'))} ${i+1}" title="${esc(t('sp_del'))}">✕</button></td></tr>`).join('')}</tbody></table></div>`:`<div class="es-empty"><p>${t('sp_nohalls')}</p></div>`}
   <div class="es-row"><button type="button" class="es-btn es-green" data-es="sp-add">+ ${t('sp_add')}</button></div></div>
  <div class="es-card es-noprint"><h3>${t('sp_rules')}</h3>
   <fieldset class="es-fs"><legend class="es-l">${t('sp_pref')}</legend><div class="es-checks">${opt('pref',[[1,'1'],[2,'2'],[3,'3'],[4,'4']],st.pref)}</div></fieldset><p class="es-mute es-small">${t('sp_pref_h')}</p>
   <fieldset class="es-fs"><legend class="es-l">${t('sp_max')}</legend><div class="es-checks">${opt('max',[1,2,3,4].filter(n=>n>=st.pref).map(n=>[n,String(n)]),st.max)}</div></fieldset>
   <fieldset class="es-fs"><legend class="es-l">${t('sp_gender')}</legend><div class="es-checks es-vchecks">${opt('gender',[['none',t('sp_g_none')],['ends',t('sp_g_ends')]],st.gender==='hall'?'ends':st.gender)}</div></fieldset>
   <div class="es-checks" style="margin-top:14px"><label class="es-check"><input type="checkbox" data-es-spmix="1" ${st.mix?'checked':''}><span>${t('sp_mix')}</span></label></div></div>
  <div id="es-sp-out">${outHtml(x)}</div>`;
}
const re=()=>U.afterPointer(()=>{const o=U.root().querySelector('#es-sp-out');if(o)o.innerHTML=outHtml(St.exam())});
const H={
 click(act,b){
  const v=b.dataset.esV||'';
  if(act==='hl-print')return window.print();
  if(act==='sp-add'){St.update(x=>{x.halls=x.halls||[];x.halls.push({id:uid(),name:'Hall '+(x.halls.length+1),colBenches:'8, 10'})});const r=U.root().querySelectorAll('[data-es-spf$=":name"]');if(r.length)r[r.length-1].select();return}
  if(act==='sp-del'){St.update(x=>{x.halls=x.halls.filter(h=>h.id!==v);x.duties=(x.duties||[]).filter(d=>d.hall!==v)});return}
  if(act==='sp-pick'){U.silent(x=>{x.seat=x.seat||{};x.seat.pattern=v});re();return}
  if(act==='sp-doc'){view.doc=v;re();return}
  if(act==='sp-hall'){view.hall=v;re();return}
 },
 input(el){
  const d=el.dataset||{};
  if(d.esSpf){const [id,k]=d.esSpf.split(':');U.silent(x=>{const h=x.halls.find(v=>v.id===id);if(h){h[k]=el.value;if(k==='colBenches'){const c=colsOf(h);h.benches=String(c.reduce((a,n)=>a+n,0));h.cols=String(c.length)}}});
   const h=St.exam().halls.find(v=>v.id===id),c=U.root().querySelector('[data-es-spc="'+id+'"]');if(c&&h)c.textContent=benchesOf(h).length;re();return}
 },
 change(el){
  const d=el.dataset||{};
  if(d.esSp){const k=d.esSp,val=k==='gender'?el.value:+el.value;St.update(x=>{x.seat=x.seat||{};x.seat[k]=val;if(k==='pref'&&(+x.seat.max||0)<val)x.seat.max=val});return}
  if(d.esSpmix){const on=el.checked;U.silent(x=>{x.seat=x.seat||{};x.seat.mix=on});re();return}
 }
};
window.ESSteps.seatplan=Object.assign({render:seatplan},H);
})();
