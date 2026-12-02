/* Exam Session module, piece 6: step 8 (Halls and Seat Plan), step 9 (Duty Roster),
   step 11 (Attendance Sheets), step 12 (Paper Count). */
window.ESI18N.add({
en:{
 h_halls:'Halls',h_halls_h:'Add every room used for the exam, with its benches and seats per bench.',h_name:'Hall name',h_benches:'Benches',h_per:'Seats per bench',h_cols:'Bench columns',h_cap:'Seats',h_add:'Add hall',h_del:'Delete hall',h_nohalls:'No halls yet. Add the first hall.',
 h_rules:'Seating rules',h_mode:'Order',h_serial:'Class after class, by roll',h_mix:'Mix classes on each bench',h_gender:'Male and female',h_together:'Seated together',h_separate:'Female students first, male students start in a new hall',
 h_sum:'{s} examinees, {c} seats in {h} halls.',h_short:'{n} examinees have no seat. Add benches or another hall.',h_noex:'No examinees yet. Add students in step 7.',
 h_plan:'Seat Plan',h_door:'Hall List',h_front:'FRONT',h_bench:'Bench',h_hall:'Hall',h_rolls:'Rolls',h_total:'Total',h_count:'Students',
 du_set:'Duty rules',du_per:'Invigilators in each hall',du_avoid:'Keep a teacher off duty on the day of his or her own subject',du_propose:'Make duty roster automatically',du_clear:'Clear roster',
 du_need:'To make a duty roster you need a routine with dates (step 6), halls (step 8) and teachers with hall duty (step 4).',du_edit:'Roster',du_edit_h:'Change any name by hand. The printable sheet below updates by itself.',du_none:'— none —',
 du_counts:'Duties per teacher',du_doc:'Hall Duty',du_ask_b:'The names you set by hand will be replaced.',du_w_twice:'{d}: {t} is in two halls at the same time.',du_w_own:'{d}: {t} is on duty on the day of his or her own subject.',du_w_empty:'{n} duty places are empty.',du_made:'Duty roster made for {d} exam days.',du_legend:'Short names',
 at_group:'One sheet for each',at_byhall:'Hall',at_bycls:'Class',at_doc:'Attendance Sheet',at_sl:'SL',at_sign:'Signature of examinee on each exam day',at_inv:'Invigilator',at_need:'Attendance sheets need examinees (step 7) and a routine with dates (step 6).',
 pc_extra:'Extra copies of each paper',pc_doc:'Question Paper Count',pc_print:'To print',pc_need:'The paper count needs examinees (step 7) and a routine with dates (step 6).',pc_nohall:'No hall'
},
bn:{
 h_halls:'হল',h_halls_h:'পরীক্ষায় ব্যবহৃত প্রতিটি কক্ষ যোগ করুন, বেঞ্চের সংখ্যা ও প্রতি বেঞ্চে আসনসহ।',h_name:'হলের নাম',h_benches:'বেঞ্চ',h_per:'প্রতি বেঞ্চে আসন',h_cols:'বেঞ্চের সারি',h_cap:'আসন',h_add:'হল যোগ করুন',h_del:'হল মুছুন',h_nohalls:'এখনো কোনো হল নেই। প্রথম হলটি যোগ করুন।',
 h_rules:'আসন বিন্যাসের নিয়ম',h_mode:'ক্রম',h_serial:'ক্লাস অনুযায়ী পরপর, রোল ক্রমে',h_mix:'প্রতি বেঞ্চে ভিন্ন ক্লাস মিশিয়ে',h_gender:'ছাত্র ও ছাত্রী',h_together:'একসাথে বসবে',h_separate:'আগে ছাত্রীরা, ছাত্ররা নতুন হল থেকে শুরু',
 h_sum:'{s} জন পরীক্ষার্থী, {h}টি হলে {c}টি আসন।',h_short:'{n} জন পরীক্ষার্থীর আসন হয়নি। বেঞ্চ বা আরেকটি হল যোগ করুন।',h_noex:'এখনো কোনো পরীক্ষার্থী নেই। ধাপ ৭-এ শিক্ষার্থী যোগ করুন।',
 h_plan:'আসন বিন্যাস',h_door:'হলের তালিকা',h_front:'সামনে',h_bench:'বেঞ্চ',h_hall:'হল',h_rolls:'রোল',h_total:'মোট',h_count:'শিক্ষার্থী',
 du_set:'ডিউটির নিয়ম',du_per:'প্রতি হলে কক্ষ পরিদর্শক',du_avoid:'নিজের বিষয়ের দিনে শিক্ষককে ডিউটির বাইরে রাখুন',du_propose:'স্বয়ংক্রিয়ভাবে ডিউটি রোস্টার তৈরি করুন',du_clear:'রোস্টার মুছুন',
 du_need:'ডিউটি রোস্টার তৈরি করতে তারিখসহ রুটিন (ধাপ ৬), হল (ধাপ ৮) এবং হল ডিউটির শিক্ষক (ধাপ ৪) লাগবে।',du_edit:'রোস্টার',du_edit_h:'যেকোনো নাম হাতে বদলাতে পারেন। নিচের প্রিন্ট শিট নিজে থেকেই বদলে যাবে।',du_none:'— কেউ না —',
 du_counts:'শিক্ষকপ্রতি ডিউটি',du_doc:'হল ডিউটি',du_ask_b:'হাতে বসানো নামগুলো বদলে যাবে।',du_w_twice:'{d}: {t} একই সময়ে দুটি হলে আছেন।',du_w_own:'{d}: {t} নিজের বিষয়ের দিনে ডিউটিতে আছেন।',du_w_empty:'{n}টি ডিউটির জায়গা খালি।',du_made:'{d} দিনের পরীক্ষার ডিউটি রোস্টার তৈরি হয়েছে।',du_legend:'সংক্ষিপ্ত নাম',
 at_group:'প্রতিটির জন্য আলাদা শিট',at_byhall:'হল',at_bycls:'ক্লাস',at_doc:'হাজিরা শিট',at_sl:'ক্রম',at_sign:'প্রতি পরীক্ষার দিনে পরীক্ষার্থীর স্বাক্ষর',at_inv:'কক্ষ পরিদর্শক',at_need:'হাজিরা শিটের জন্য পরীক্ষার্থী (ধাপ ৭) এবং তারিখসহ রুটিন (ধাপ ৬) লাগবে।',
 pc_extra:'প্রতি পত্রের অতিরিক্ত কপি',pc_doc:'প্রশ্নপত্রের হিসাব',pc_print:'ছাপতে হবে',pc_need:'প্রশ্নপত্রের হিসাবের জন্য পরীক্ষার্থী (ধাপ ৭) এবং তারিখসহ রুটিন (ধাপ ৬) লাগবে।',pc_nohall:'হল নেই'
}});
(function(){
const U=window.ESUI,St=window.ESStore,D=window.ESDoc,t=U.t,esc=U.esc;
const uid=()=>'h'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const cap=h=>Math.max(0,Math.floor(+h.benches||0))*Math.max(0,Math.floor(+h.perBench||0));
const printBtn=on=>`<button type="button" class="es-btn es-navy es-xl" data-es="hl-print" ${on?'':'disabled'}>🖨 ${t('rt_print')}</button>`;

/* ---------- seating (computed, never stored) ---------- */
function mixOrder(list,per){
 const q=new Map();list.forEach(s=>{const c=D.normCls(s.cls);if(!q.has(c))q.set(c,[]);q.get(c).push(s)});
 const out=[];let left=list.length;
 while(left>0){let prev=null;const on=new Set();
  for(let k=0;k<per&&left>0;k++){let best=null;
   for(const pass of [c=>c!==prev&&!on.has(c),c=>c!==prev,()=>true]){q.forEach((arr,c)=>{if(arr.length&&pass(c)&&(!best||arr.length>q.get(best).length))best=c});if(best)break}
   out.push(q.get(best).shift());prev=best;on.add(best);left--}}
 return out;
}
function seating(x){
 const o=x.seat||{},ex=D.examinees(x),halls=(x.halls||[]).filter(h=>cap(h)>0);
 const parts=o.gender==='separate'?[ex.filter(s=>s.gender==='F'),ex.filter(s=>s.gender!=='F')].filter(a=>a.length):[ex];
 const seats=[],left=[];let hi=0,bench=1;
 parts.forEach(part=>{
  if(bench>1){hi++;bench=1}
  let rem=part.slice();
  while(rem.length){const h=halls[hi];if(!h){left.push(...rem);break}
   const per=Math.floor(+h.perBench),take=o.mode==='mix'?mixOrder(rem,per).slice(0,per):rem.slice(0,per),ids=new Set(take.map(v=>v.id));
   rem=rem.filter(v=>!ids.has(v.id));take.forEach((v,k)=>seats.push({hall:h,bench,seat:k+1,s:v}));
   bench++;if(bench>Math.floor(+h.benches)){hi++;bench=1}}
 });
 const byHall=new Map();seats.forEach(v=>{if(!byHall.has(v.hall.id))byHall.set(v.hall.id,[]);byHall.get(v.hall.id).push(v)});
 const hallOf=new Map();seats.forEach(v=>hallOf.set(v.s.id,v.hall));
 return {seats,left,byHall,hallOf,ex,halls:halls.filter(h=>byHall.has(h.id)),capacity:halls.reduce((a,h)=>a+cap(h),0)};
}
D.seating=seating;
function ranges(list){
 const nums=list.map(s=>String(s.roll)).filter(Boolean),out=[];let a=null,b=null;
 const flush=()=>{if(a!==null)out.push(a===b?String(a):a+' - '+b)};
 nums.forEach(r=>{const n=/^\d+$/.test(r)?+r:null;if(n!==null&&b!==null&&typeof b==='number'&&n===b+1){b=n}else{flush();a=b=n===null?r:n}});flush();
 return out.join(', ');
}
/* ---------- exam slots from the routine ---------- */
function slots(x){
 const ps=D.papers(x),em=new Map();(x.routine||[]).forEach(r=>em.set(r.key,r));const sh=x.exam.shifts||[],m=new Map();
 ps.forEach(p=>{const r=em.get(p.key);if(!r||!r.date)return;const si=Math.max(0,sh.findIndex(s=>s.id===r.shift)),k=r.date+'|'+si;
  if(!m.has(k))m.set(k,{key:k,date:r.date,shift:sh[si]||{name:'',start:''},papers:[]});m.get(k).papers.push(p)});
 return [...m.values()].sort((a,b)=>a.key<b.key?-1:1);
}
D.slots=slots;
const slotLabel=(x,s)=>D.dmy(s.date)+((x.exam.shifts||[]).length>1&&s.shift.name?' ('+s.shift.name+')':'');
const takes=(s,p)=>D.normCls(p.cls)===D.normCls(s.cls)&&(p.all||p.groups.has(s.group));

/* ---------- step 8 ---------- */
function planDocs(x,sg){
 if(!sg.seats.length)return '';
 const pages=sg.halls.map(h=>{const list=sg.byHall.get(h.id),cols=Math.max(1,Math.floor(+h.cols)||3),nb=Math.max(...list.map(v=>v.bench)),rows=Math.ceil(nb/cols);
  const benches=[];for(let b=1;b<=nb;b++)benches.push(list.filter(v=>v.bench===b));
  return `<div class="es-paper es-hl">${D.docHead(x,t('h_plan')+' - '+h.name)}<div class="es-front">${t('h_front')}</div>
   <div class="es-benches" style="grid-template-rows:repeat(${rows},auto);grid-template-columns:repeat(${cols},1fr)">${benches.map((b,i)=>`<div class="es-bench"><span>${t('h_bench')} ${i+1}</span><div>${b.map(v=>`<div class="es-seat"><b>${esc(v.s.roll||'—')}</b><small>${esc(D.clsLabel(v.s.cls||''))}</small></div>`).join('')}</div></div>`).join('')}</div>
   <div class="es-dmeta" style="text-align:left;margin-top:4mm">${t('h_total')}: ${list.length}</div></div>`}).join('');
 const door=`<div class="es-paper es-hl">${D.docHead(x,t('h_door'))}<table class="es-dtab"><thead><tr><th style="width:38mm">${t('h_hall')}</th><th style="width:30mm">${t('ad_class')}</th><th>${t('h_rolls')}</th><th style="width:20mm">${t('h_count')}</th></tr></thead><tbody>
  ${sg.halls.map(h=>{const list=sg.byHall.get(h.id).map(v=>v.s),cl=[...new Set(list.map(s=>s.cls||''))];
   return cl.map((c,i)=>{const sub=list.filter(s=>(s.cls||'')===c).sort((a,b)=>(parseFloat(a.roll)||0)-(parseFloat(b.roll)||0));return `<tr>${i===0?`<td class="es-dc" rowspan="${cl.length}"><b>${esc(h.name)}</b><br>${list.length}</td>`:''}<td class="es-dc">${esc(D.clsLabel(c))}</td><td>${esc(ranges(sub))}</td><td class="es-dc">${sub.length}</td></tr>`}).join('')}).join('')}
  </tbody></table>${D.signs(x)}</div>`;
 return `<div class="es-paperwrap es-pages">${pages}${door}</div>`;
}
function seatOut(x){
 const sg=seating(x);
 const info=!sg.ex.length?`<p class="es-note bad es-noprint">${t('h_noex')}</p>`:`<p class="es-note ${sg.left.length?'bad':''} es-noprint">${t('h_sum',{s:sg.ex.length,c:sg.capacity,h:(x.halls||[]).length})}${sg.left.length?' '+t('h_short',{n:sg.left.length}):''}</p>`;
 return info+`<div class="es-row es-noprint" style="margin:14px 0">${printBtn(sg.seats.length>0)}</div>`+planDocs(x,sg);
}
function seatplan(){
 const x=St.exam(),hs=x.halls||[],o=x.seat||{};
 const num=(h,k,lab,i)=>`<td><input class="es-c es-num" inputmode="numeric" data-es-hall="${h.id}:${k}" value="${esc(h[k]||'')}" aria-label="${esc(lab)} ${i+1}"></td>`;
 const radio=(k,v,lab,def)=>`<label class="es-check"><input type="radio" name="es-seat-${k}" data-es-seat="${k}" value="${v}" ${(o[k]||def)===v?'checked':''}><span>${lab}</span></label>`;
 return `<div class="es-card es-noprint"><h3>${t('h_halls')}</h3><p class="es-mute">${t('h_halls_h')}</p>
   ${hs.length?`<div class="es-tw"><table class="es-t"><thead><tr><th class="es-n">#</th><th style="min-width:220px">${t('h_name')}</th><th>${t('h_benches')}</th><th>${t('h_per')}</th><th>${t('h_cols')}</th><th>${t('h_cap')}</th><th></th></tr></thead><tbody>
    ${hs.map((h,i)=>`<tr><td class="es-n">${i+1}</td><td><input class="es-c" data-es-hall="${h.id}:name" value="${esc(h.name||'')}" aria-label="${esc(t('h_name'))} ${i+1}" autocomplete="off"></td>${num(h,'benches',t('h_benches'),i)}${num(h,'perBench',t('h_per'),i)}${num(h,'cols',t('h_cols'),i)}<td class="es-pad es-dc" data-es-cap="${h.id}">${cap(h)}</td><td><button type="button" class="es-x" data-es="hall-del" data-es-v="${h.id}" aria-label="${esc(t('h_del'))} ${i+1}" title="${esc(t('h_del'))}">✕</button></td></tr>`).join('')}</tbody></table></div>`:`<div class="es-empty"><p>${t('h_nohalls')}</p></div>`}
   <div class="es-row"><button type="button" class="es-btn es-green" data-es="hall-add">+ ${t('h_add')}</button></div></div>
  <div class="es-card es-noprint"><h3>${t('h_rules')}</h3><fieldset class="es-fs"><legend class="es-l">${t('h_mode')}</legend><div class="es-checks">${radio('mode','serial',t('h_serial'),'serial')}${radio('mode','mix',t('h_mix'),'serial')}</div></fieldset>
   <fieldset class="es-fs"><legend class="es-l">${t('h_gender')}</legend><div class="es-checks">${radio('gender','together',t('h_together'),'together')}${radio('gender','separate',t('h_separate'),'together')}</div></fieldset></div>
  <div id="es-hl-out">${seatOut(x)}</div>`;
}
/* ---------- step 9 ---------- */
const tLabel=tc=>tc?(tc.short||tc.name):'';
function busySet(x,slot){
 const out=new Set(),nm=s=>String(s||'').trim().toLowerCase();
 slot.papers.forEach(p=>{x.subjects.forEach(r=>{if((r.cls||'')===p.cls&&nm(r.code||r.name)===p.key.split('|').slice(1).join('|')&&r.teacher){const tc=x.teachers.find(v=>nm(v.name)===nm(r.teacher)||nm(v.short)===nm(r.teacher));if(tc)out.add(tc.id)}});
  x.teachers.forEach(tc=>{if(tc.subject&&nm(tc.subject)===nm(p.name))out.add(tc.id)})});
 return out;
}
function proposeDuty(x){
 const sl=slots(x),hs=D.seating(x).halls.length?D.seating(x).halls:(x.halls||[]),per=Math.max(1,Math.floor(+((x.duty||{}).perHall)||1)),avoid=(x.duty||{}).avoid!==false;
 const ts=x.teachers.filter(v=>v.duty!=='no'&&v.name),cnt=new Map(ts.map(v=>[v.id,0])),out=[];let rot=0;
 sl.forEach(s=>{const busy=avoid?busySet(x,s):new Set(),need=hs.length*per,n=ts.length||1;
  const rank=arr=>arr.slice().sort((a,b)=>(cnt.get(a.id)-cnt.get(b.id))||(((ts.indexOf(a)-rot)%n+n)%n-((ts.indexOf(b)-rot)%n+n)%n));
  const pick=rank(ts.filter(v=>!busy.has(v.id))).concat(rank(ts.filter(v=>busy.has(v.id)))).slice(0,need);
  hs.forEach((h,i)=>{const mine=pick.slice(i*per,i*per+per);mine.forEach(v=>cnt.set(v.id,cnt.get(v.id)+1));out.push({key:s.key,hall:h.id,t:mine.map(v=>v.id)})});rot+=need});
 x.duties=out;return sl.length;
}
function dutyData(x){
 const sl=slots(x),sg=D.seating(x),hs=sg.halls.length?sg.halls:(x.halls||[]),per=Math.max(1,Math.floor(+((x.duty||{}).perHall)||1));
 const m=new Map();(x.duties||[]).forEach(d=>m.set(d.key+'|'+d.hall,d));
 return {sl,hs,per,get:(s,h)=>(m.get(s.key+'|'+h.id)||{t:[]}).t,ts:x.teachers.filter(v=>v.name)};
}
function dutyOut(x){
 const dd=dutyData(x),byId=new Map(x.teachers.map(v=>[v.id,v])),w=[],cnt=new Map();let empty=0;const avoid=(x.duty||{}).avoid!==false;
 if(!(x.duties||[]).length)return '';
 dd.sl.forEach(s=>{const seen=new Set(),busy=avoid?busySet(x,s):new Set();dd.hs.forEach(h=>{const ids=dd.get(s,h);for(let i=0;i<dd.per;i++){const id=ids[i];if(!id||!byId.has(id)){empty++;continue}
   cnt.set(id,(cnt.get(id)||0)+1);if(seen.has(id))w.push(t('du_w_twice',{d:slotLabel(x,s),t:esc(tLabel(byId.get(id)))}));seen.add(id);if(busy.has(id))w.push(t('du_w_own',{d:slotLabel(x,s),t:esc(tLabel(byId.get(id)))}))}})});
 if(empty)w.push(t('du_w_empty',{n:empty}));
 const used=dd.ts.filter(v=>cnt.has(v.id)||v.duty!=='no');
 const doc=`<div class="es-paperwrap es-pages"><div class="es-paper ${dd.hs.length>4?'es-land':''}">${D.docHead(x,t('du_doc'))}
  <table class="es-dtab"><thead><tr><th style="width:32mm">${t('rt_d_date')}</th>${dd.hs.map(h=>`<th>${esc(h.name)}</th>`).join('')}</tr></thead><tbody>
  ${dd.sl.map(s=>`<tr><td class="es-dc">${slotLabel(x,s)}<br>${D.dow(s.date)}</td>${dd.hs.map(h=>`<td class="es-dc">${dd.get(s,h).map(id=>esc(tLabel(byId.get(id)))).filter(Boolean).join(', ')}</td>`).join('')}</tr>`).join('')}</tbody></table>
  <div class="es-legend"><b>${t('du_legend')}:</b> ${used.filter(v=>v.short).map(v=>`<span>${esc(v.short)} = ${esc(v.name)} (${cnt.get(v.id)||0})</span>`).join('')}</div>${D.signs(x)}</div></div>`;
 return (w.length?`<div class="es-warn es-noprint"><b>${t('w_title')}</b><ul>${w.map(v=>`<li>${v}</li>`).join('')}</ul></div>`:'')+
  `<div class="es-card es-noprint"><h3>${t('du_counts')}</h3><div class="es-chips">${used.map(v=>`<span class="es-chipx" style="padding-right:14px">${esc(tLabel(v))}<em>${cnt.get(v.id)||0}</em></span>`).join('')}</div><div class="es-row">${printBtn(true)}</div></div>`+doc;
}
function duty(){
 const x=St.exam(),dd=dutyData(x),o=x.duty||{},ready=dd.sl.length&&dd.hs.length&&x.teachers.some(v=>v.duty!=='no'&&v.name);
 if(!ready)return `<div class="es-card"><div class="es-empty"><p>${t('du_need')}</p></div></div>`;
 const has=(x.duties||[]).length>0;
 return `<div class="es-card es-noprint"><h3>${t('du_set')}</h3><div class="es-grid3"><div><label class="es-l" for="es-du-per">${t('du_per')}</label><input class="es-in" id="es-du-per" inputmode="numeric" data-es-duf="perHall" value="${esc(o.perHall||'1')}" autocomplete="off"></div></div>
   <div class="es-checks" style="margin-top:14px"><label class="es-check"><input type="checkbox" data-es-duc="avoid" ${o.avoid!==false?'checked':''}><span>${t('du_avoid')}</span></label></div>
   <div class="es-tools" style="margin:18px 0 0"><button type="button" class="es-btn es-green" data-es="du-propose">⚡ ${t('du_propose')}</button><div class="es-grow"></div>${has?`<button type="button" class="es-btn es-red" data-es="du-clear">${t('du_clear')}</button>`:''}</div></div>
  ${has?`<div class="es-card es-noprint"><h3>${t('du_edit')}</h3><p class="es-mute">${t('du_edit_h')}</p><div class="es-tw"><table class="es-t"><thead><tr><th>${t('rt_c_date')}</th>${dd.hs.map(h=>`<th style="min-width:${150*Math.min(dd.per,2)}px">${esc(h.name)}</th>`).join('')}</tr></thead><tbody>
   ${dd.sl.map(s=>`<tr><td class="es-pad">${slotLabel(x,s)}<br><span class="es-mute">${D.dow(s.date)}</span></td>${dd.hs.map(h=>{const ids=dd.get(s,h);let c='';for(let i=0;i<dd.per;i++)c+=`<select class="es-c" data-es-du="${esc(s.key)}~${h.id}~${i}" aria-label="${esc(h.name)} ${slotLabel(x,s)} ${i+1}"><option value="">${t('du_none')}</option>${dd.ts.map(v=>`<option value="${v.id}" ${ids[i]===v.id?'selected':''}>${esc(tLabel(v))}</option>`).join('')}</select>`;return `<td>${c}</td>`}).join('')}</tr>`).join('')}</tbody></table></div></div>`:''}
  <div id="es-du-out">${dutyOut(x)}</div>`;
}
/* ---------- step 11 ---------- */
function attOut(x){
 const sl=slots(x),sg=D.seating(x),ex=sg.ex,by=(x.attend||{}).by||'hall';
 if(!ex.length||!sl.length)return `<div class="es-card"><div class="es-empty"><p>${t('at_need')}</p></div></div>`;
 let groups=[];
 if(by==='hall'&&sg.seats.length){groups=sg.halls.map(h=>({name:t('h_hall')+': '+h.name,list:sg.byHall.get(h.id).map(v=>v.s)}));if(sg.left.length)groups.push({name:t('pc_nohall'),list:sg.left})}
 else{const cl=[...new Set(ex.map(s=>s.cls||''))];groups=cl.map(c=>({name:D.clsLabel(c),list:ex.filter(s=>(s.cls||'')===c)}))}
 const docs=groups.map(g=>{const mine=sl.filter(s=>g.list.some(st=>s.papers.some(p=>takes(st,p))));
  return `<div class="es-paper es-land es-flow">${D.docHead(x,t('at_doc')+' - '+g.name)}<table class="es-dtab es-att"><thead><tr><th style="width:9mm">${t('at_sl')}</th><th style="width:17mm">${t('ad_roll')}</th><th style="width:48mm">${t('ad_name')}</th><th style="width:14mm">${t('ad_class')}</th>${mine.map(s=>`<th>${D.dmy(s.date).slice(0,5)}<br><small>${D.dow(s.date).slice(0,3)}</small></th>`).join('')}</tr></thead><tbody>
   ${g.list.map((st,i)=>`<tr><td class="es-dc">${i+1}</td><td class="es-dc">${esc(st.roll||'')}</td><td>${esc(st.name)}</td><td class="es-dc">${esc(st.cls||'')}</td>${mine.map(s=>s.papers.some(p=>takes(st,p))?'<td></td>':'<td class="es-na">—</td>').join('')}</tr>`).join('')}
   <tr class="es-inv"><td colspan="4" style="text-align:right"><b>${t('at_inv')}</b></td>${mine.map(()=>'<td></td>').join('')}</tr></tbody></table></div>`}).join('');
 return `<div class="es-paperwrap es-pages">${docs}</div>`;
}
function attendance(){
 const x=St.exam(),by=(x.attend||{}).by||'hall',ok=D.examinees(x).length&&slots(x).length;
 return `<div class="es-card es-noprint"><fieldset class="es-fs"><legend class="es-l" style="margin-top:0">${t('at_group')}</legend><div class="es-checks"><label class="es-check"><input type="radio" name="es-at-by" data-es-at="hall" ${by==='hall'?'checked':''}><span>${t('at_byhall')}</span></label><label class="es-check"><input type="radio" name="es-at-by" data-es-at="cls" ${by==='cls'?'checked':''}><span>${t('at_bycls')}</span></label></div></fieldset>
   <p class="es-mute es-small">${t('at_sign')}</p><div class="es-row">${printBtn(ok)}</div></div><div id="es-at-out">${attOut(x)}</div>`;
}
/* ---------- step 12 ---------- */
function pcOut(x){
 const sl=slots(x),sg=D.seating(x),ex=sg.ex,extra=Math.max(0,Math.floor(+(x.paperExtra==null?2:x.paperExtra)||0));
 if(!ex.length||!sl.length)return `<div class="es-card"><div class="es-empty"><p>${t('pc_need')}</p></div></div>`;
 const hs=sg.halls,noHall=ex.some(s=>!sg.hallOf.has(s.id));
 const rows=sl.map(s=>s.papers.map((p,i)=>{const list=ex.filter(st=>takes(st,p));
   return `<tr>${i===0?`<td class="es-dc" rowspan="${s.papers.length}">${slotLabel(x,s)}<br>${D.dow(s.date)}</td>`:''}<td class="es-dc">${esc(D.clsLabel(p.cls))}</td><td>${p.code?`<b>${esc(p.code)}</b> `:''}${esc(p.name)}</td>${hs.map(h=>`<td class="es-dc">${list.filter(st=>(sg.hallOf.get(st.id)||{}).id===h.id).length||''}</td>`).join('')}${noHall?`<td class="es-dc">${list.filter(st=>!sg.hallOf.has(st.id)).length||''}</td>`:''}<td class="es-dc"><b>${list.length}</b></td><td class="es-dc"><b>${list.length?list.length+extra:0}</b></td></tr>`}).join('')).join('');
 return `<div class="es-paperwrap es-pages"><div class="es-paper es-flow es-flowp">${D.docHead(x,t('pc_doc'))}<table class="es-dtab"><thead><tr><th style="width:28mm">${t('rt_d_date')}</th><th style="width:18mm">${t('ad_class')}</th><th>${t('ad_subject')}</th>${hs.map(h=>`<th>${esc(h.name)}</th>`).join('')}${noHall?`<th>${t('pc_nohall')}</th>`:''}<th style="width:15mm">${t('h_total')}</th><th style="width:18mm">${t('pc_print')}</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
}
function papers(){
 const x=St.exam(),ok=D.examinees(x).length&&slots(x).length;
 return `<div class="es-card es-noprint"><div class="es-grid3"><div><label class="es-l" for="es-pc-extra" style="margin-top:0">${t('pc_extra')}</label><input class="es-in" id="es-pc-extra" inputmode="numeric" data-es-pc="1" value="${esc(x.paperExtra==null?'2':x.paperExtra)}" autocomplete="off"></div></div><div class="es-row">${printBtn(ok)}</div></div><div id="es-pc-out">${pcOut(x)}</div>`;
}
/* ---------- events ---------- */
const re=(id,fn)=>U.afterPointer(()=>{const o=U.root().querySelector(id);if(o)o.innerHTML=fn(St.exam())});
const dg=v=>String(v).replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
const H={
 click(act,b){
  const v=b.dataset.esV||'';
  if(act==='hl-print')return window.print();
  if(act==='hall-add'){St.update(x=>{x.halls=x.halls||[];x.halls.push({id:uid(),name:'Hall '+(x.halls.length+1),benches:'20',perBench:'2',cols:'3'})});const r=U.root().querySelectorAll('[data-es-hall$=":name"]');if(r.length)r[r.length-1].select();return}
  if(act==='hall-del'){St.update(x=>{x.halls=x.halls.filter(h=>h.id!==v);x.duties=(x.duties||[]).filter(d=>d.hall!==v)});return}
  if(act==='du-propose'){const go=()=>{let n;St.update(x=>{x.duty=x.duty||{};n=proposeDuty(x)});U.say(t('du_made',{d:n}))};return (St.exam().duties||[]).length?U.ask({title:t('du_propose'),body:t('du_ask_b'),yes:t('du_propose')},go):go()}
  if(act==='du-clear')return U.ask({title:t('du_clear'),body:t('du_ask_b'),yes:t('du_clear'),cls:'es-red'},()=>St.update(x=>{x.duties=[]}));
 },
 input(el){
  const d=el.dataset||{};
  if(d.esHall){const [id,k]=d.esHall.split(':'),val=k==='name'?el.value:dg(el.value);U.silent(x=>{const h=x.halls.find(v=>v.id===id);if(h)h[k]=val});const h=St.exam().halls.find(v=>v.id===id),c=U.root().querySelector('[data-es-cap="'+id+'"]');if(c&&h)c.textContent=cap(h);re('#es-hl-out',seatOut);return}
  if(d.esDuf){U.silent(x=>{x.duty=x.duty||{};x.duty[d.esDuf]=dg(el.value)});return}
  if(d.esPc){U.silent(x=>{x.paperExtra=dg(el.value)});re('#es-pc-out',pcOut);return}
 },
 change(el){
  const d=el.dataset||{};
  if(d.esSeat){U.silent(x=>{x.seat=x.seat||{};x.seat[d.esSeat]=el.value});re('#es-hl-out',seatOut);return}
  if(d.esDuf){return U.afterPointer(()=>U.render())}
  if(d.esDuc){const on=el.checked;U.silent(x=>{x.duty=x.duty||{};x.duty[d.esDuc]=on});re('#es-du-out',dutyOut);return}
  if(d.esDu){const [key,hall,i]=d.esDu.split('~'),val=el.value;U.silent(x=>{x.duties=x.duties||[];let r=x.duties.find(v=>v.key===key&&v.hall===hall);if(!r){r={key,hall,t:[]};x.duties.push(r)}r.t[+i]=val;for(let k=0;k<r.t.length;k++)if(r.t[k]==null)r.t[k]=''});re('#es-du-out',dutyOut);return}
  if(d.esAt){U.silent(x=>{x.attend=x.attend||{};x.attend.by=d.esAt});re('#es-at-out',attOut);return}
 }
};
const reg=(id,render)=>{window.ESSteps[id]=Object.assign({render},H)};
reg('seatplan',seatplan);reg('duty',duty);reg('attendance',attendance);reg('papers',papers);
})();
