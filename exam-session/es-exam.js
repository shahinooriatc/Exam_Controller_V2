/* Exam Session module, piece 3: step 5 (Exam Setup) and step 6 (Routine). */
window.ESI18N.add({
en:{
 x_basic:'Exam details',x_defdur:'Usual exam length (minutes)',x_defdur_h:'Used when a subject has no minutes of its own.',
 x_classes:'Classes in this exam',x_classes_h:'Untick a class that does not sit this exam.',x_noclasses:'Add classes in step 2 or subjects in step 3 first.',
 x_dates:'Dates',x_start:'First exam day',x_off:'Weekly off days',x_hol:'Other holidays during the exam',x_hol_add:'Add holiday',x_hol_none:'No extra holidays.',
 x_shifts:'Shifts',x_shifts_h:'One shift is enough for most exams. Add a second one if you run morning and afternoon papers.',x_shift_name:'Shift name',x_shift_start:'Start time',x_shift_add:'Add shift',x_shift_del:'Delete shift',
 dow0:'Sunday',dow1:'Monday',dow2:'Tuesday',dow3:'Wednesday',dow4:'Thursday',dow5:'Friday',dow6:'Saturday',
 rt_propose:'Make routine automatically',rt_clear:'Clear all dates',rt_print:'Print / Save PDF',rt_pub:'Publish date',rt_orient:'Paper',rt_port:'Portrait',rt_land:'Landscape',
 rt_ask_t:'Make the routine again?',rt_ask_b:'The dates you set by hand will be replaced.',rt_clear_b:'All dates in the routine will be removed.',
 rt_need:'To make a routine you need subjects (step 3) and the first exam day (step 5).',rt_nosub:'No subjects found for the classes in this exam.',
 rt_edit:'Papers and dates',rt_edit_h:'Change any date or shift by hand. The routine sheet below updates by itself.',
 rt_c_class:'Class',rt_c_sub:'Subject',rt_c_groups:'For',rt_c_date:'Date',rt_c_shift:'Shift',rt_c_time:'Time',rt_all:'All',
 rt_ok:'No problems found in the routine.',rt_p_title:'Please check',rt_p_clash:'{d}: {c} has two papers at the same time for the same students ({a} and {b}).',rt_p_off:'{d} ({w}) is an off day or holiday: {s}.',rt_p_un:'{n} papers have no date yet.',
 rt_doc:'Routine',rt_d_date:'Date and Day',rt_d_time:'Time',rt_d_pub:'Published on',class_n:'Class {n}',all_classes:'All classes',
 sign_controller:'Exam Controller',sign_head:'Head of Institution',rt_made:'Routine made for {n} papers over {d} days.'
},
bn:{
 x_basic:'পরীক্ষার তথ্য',x_defdur:'পরীক্ষার সাধারণ সময় (মিনিট)',x_defdur_h:'যে বিষয়ে আলাদা মিনিট দেওয়া নেই, সেখানে এটি ব্যবহার হবে।',
 x_classes:'এই পরীক্ষায় অংশ নেওয়া ক্লাস',x_classes_h:'যে ক্লাস এই পরীক্ষায় বসবে না, তার টিক তুলে দিন।',x_noclasses:'আগে ধাপ ২-এ ক্লাস অথবা ধাপ ৩-এ বিষয় যোগ করুন।',
 x_dates:'তারিখ',x_start:'পরীক্ষার প্রথম দিন',x_off:'সাপ্তাহিক ছুটির দিন',x_hol:'পরীক্ষা চলাকালীন অন্যান্য ছুটি',x_hol_add:'ছুটি যোগ করুন',x_hol_none:'কোনো অতিরিক্ত ছুটি নেই।',
 x_shifts:'শিফট',x_shifts_h:'বেশিরভাগ পরীক্ষায় একটি শিফটই যথেষ্ট। সকাল ও বিকেলে পরীক্ষা হলে দ্বিতীয় শিফট যোগ করুন।',x_shift_name:'শিফটের নাম',x_shift_start:'শুরুর সময়',x_shift_add:'শিফট যোগ করুন',x_shift_del:'শিফট মুছুন',
 dow0:'রবিবার',dow1:'সোমবার',dow2:'মঙ্গলবার',dow3:'বুধবার',dow4:'বৃহস্পতিবার',dow5:'শুক্রবার',dow6:'শনিবার',
 rt_propose:'স্বয়ংক্রিয়ভাবে রুটিন তৈরি করুন',rt_clear:'সব তারিখ মুছুন',rt_print:'প্রিন্ট / PDF সেভ',rt_pub:'প্রকাশের তারিখ',rt_orient:'কাগজ',rt_port:'লম্বালম্বি',rt_land:'আড়াআড়ি',
 rt_ask_t:'রুটিন আবার তৈরি করবেন?',rt_ask_b:'হাতে বসানো তারিখগুলো বদলে যাবে।',rt_clear_b:'রুটিনের সব তারিখ মুছে যাবে।',
 rt_need:'রুটিন তৈরি করতে বিষয় (ধাপ ৩) এবং পরীক্ষার প্রথম দিন (ধাপ ৫) লাগবে।',rt_nosub:'এই পরীক্ষার ক্লাসগুলোর জন্য কোনো বিষয় পাওয়া যায়নি।',
 rt_edit:'পত্র ও তারিখ',rt_edit_h:'যেকোনো তারিখ বা শিফট হাতে বদলাতে পারেন। নিচের রুটিন শিট নিজে থেকেই বদলে যাবে।',
 rt_c_class:'ক্লাস',rt_c_sub:'বিষয়',rt_c_groups:'যাদের জন্য',rt_c_date:'তারিখ',rt_c_shift:'শিফট',rt_c_time:'সময়',rt_all:'সবাই',
 rt_ok:'রুটিনে কোনো সমস্যা পাওয়া যায়নি।',rt_p_title:'অনুগ্রহ করে দেখে নিন',rt_p_clash:'{d}: {c}-এর একই শিক্ষার্থীদের একই সময়ে দুটি পরীক্ষা পড়েছে ({a} এবং {b})।',rt_p_off:'{d} ({w}) ছুটির দিন: {s}।',rt_p_un:'{n}টি পত্রের এখনো তারিখ নেই।',
 rt_doc:'রুটিন',rt_d_date:'তারিখ ও বার',rt_d_time:'সময়',rt_d_pub:'প্রকাশের তারিখ',class_n:'শ্রেণি {n}',all_classes:'সব ক্লাস',
 sign_controller:'পরীক্ষা নিয়ন্ত্রক',sign_head:'প্রতিষ্ঠান প্রধান',rt_made:'{d} দিনে {n}টি পত্রের রুটিন তৈরি হয়েছে।'
}});
(function(){
const U=window.ESUI,St=window.ESStore,t=U.t,esc=U.esc;
const uid=()=>'s'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const p2=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const parse=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');return m?new Date(+m[1],+m[2]-1,+m[3]):null};
const dmy=s=>{const d=parse(s);return d?p2(d.getDate())+'-'+p2(d.getMonth()+1)+'-'+d.getFullYear():''};
const dow=s=>{const d=parse(s);return d?t('dow'+d.getDay()):''};
function time12(hhmm,add){const m=/^(\d{1,2}):(\d{2})$/.exec(hhmm||'');if(!m)return '';let v=+m[1]*60+ +m[2]+(add||0);v=((v%1440)+1440)%1440;const h=Math.floor(v/60);return ((h%12)||12)+':'+p2(v%60)+' '+(h<12?'AM':'PM')}
const clsLabel=c=>c===''?t('all_classes'):/^\d+$/.test(c)?t('class_n',{n:c}):c;

/* ---------- shared helpers for later pieces ---------- */
function classNames(x){const out=x.classes.map(c=>c.name);x.subjects.forEach(s=>{const c=s.cls||'';if(s.name&&!out.includes(c))out.push(c)});return out}
function examClasses(x){const all=classNames(x),inc=x.exam.classes||[];return inc.length?all.filter(c=>inc.includes(c)):all}
function papers(x){
 const inc=new Set(examClasses(x)),map=new Map(),def=+x.exam.defaultDuration||180;
 x.subjects.forEach(s=>{if(!s.name)return;const cls=s.cls||'';if(!inc.has(cls))return;
  const key=cls+'|'+String(s.code||s.name).trim().toLowerCase();let p=map.get(key);
  if(!p){p={key,cls,code:s.code||'',name:s.name,groups:new Set(),all:false,duration:0};map.set(key,p)}
  if(s.group)p.groups.add(s.group);else p.all=true;const d=+s.duration||0;if(d>p.duration)p.duration=d});
 const order=examClasses(x);
 return [...map.values()].map(p=>{p.duration=p.duration||def;return p}).sort((a,b)=>order.indexOf(a.cls)-order.indexOf(b.cls));
}
const conflict=(a,b)=>a.all||b.all||[...a.groups].some(g=>b.groups.has(g));
const groupTag=(x,p)=>p.all||(x.groups.length>0&&x.groups.every(g=>p.groups.has(g.name)))?'':[...p.groups].map(g=>{const o=x.groups.find(v=>v.name===g);return o&&o.code?o.code:g}).join(', ');
function examDays(x,n){
 const out=[],d=parse(x.exam.startDate);if(!d)return out;const off=new Set(x.exam.offDays||[]),hol=new Set(x.exam.holidays||[]);let guard=0;
 while(out.length<n&&guard++<800){const s=iso(d);if(!off.has(d.getDay())&&!hol.has(s))out.push(s);d.setDate(d.getDate()+1)}
 return out;
}
function docHead(x,title){
 const i=x.institution;
 return `<div class="es-dh">${i.logo?`<img src="${i.logo}" alt="">`:''}<div class="es-dhc"><div class="es-dn">${esc(i.name||'')}</div>${i.address?`<div class="es-da">${esc(i.address)}</div>`:''}
  <div class="es-de">${esc([x.exam.name,x.exam.year].filter(Boolean).join(' - '))}</div>${title?`<div class="es-dt"><span>${esc(title)}</span></div>`:''}</div>${i.logo?'<i class="es-dhsp"></i>':''}</div>`;
}
function signs(x){
 const i=x.institution;
 return `<div class="es-sign"><div><b>${esc(i.controller||'')}</b><span>${t('sign_controller')}</span></div><div><b>${esc(i.head||'')}</b><span>${esc(i.headTitle||t('sign_head'))}</span></div></div>`;
}
window.ESDoc={docHead,signs,papers,examClasses,classNames,examDays,dmy,dow,time12,clsLabel,groupTag,conflict,parse,iso};

/* ---------- step 5: exam setup ---------- */
function prep(){
 const x=St.exam();if(x.exam.setupInit)return;
 U.silent(v=>{const e=v.exam;e.setupInit=true;if(!e.shifts.length)e.shifts=[{id:'s1',name:'Morning',start:'10:00'}];if(!e.offDays.length)e.offDays=[5];if(!e.holidays)e.holidays=[];if(!e.classes)e.classes=[];if(!e.defaultDuration)e.defaultDuration='180'});
}
function examsetup(){
 prep();const x=St.exam(),e=x.exam,all=classNames(x),inc=e.classes&&e.classes.length?e.classes:all;
 return `<div class="es-card"><h3>${t('x_basic')}</h3>
   <label class="es-l" for="es-x-name">${t('f_exam')}</label><input class="es-in" id="es-x-name" data-es-field="exam.name" value="${esc(e.name)}" autocomplete="off">
   <div class="es-grid3"><div><label class="es-l" for="es-x-year">${t('f_year')}</label><input class="es-in" id="es-x-year" data-es-field="exam.year" value="${esc(e.year)}" autocomplete="off"></div>
   <div><label class="es-l" for="es-x-sess">${t('cl_session')}</label><input class="es-in" id="es-x-sess" data-es-field="exam.session" value="${esc(e.session||'')}" autocomplete="off"></div>
   <div><label class="es-l" for="es-x-dur">${t('x_defdur')}</label><input class="es-in" id="es-x-dur" inputmode="numeric" data-es-field="exam.defaultDuration" value="${esc(e.defaultDuration||'')}" autocomplete="off"></div></div>
   <p class="es-mute es-small">${t('x_defdur_h')}</p></div>
  <div class="es-card"><h3>${t('x_classes')}</h3><p class="es-mute">${all.length?t('x_classes_h'):t('x_noclasses')}</p>
   <div class="es-checks">${all.map(c=>`<label class="es-check"><input type="checkbox" data-es-xcls="${esc(c)}" ${inc.includes(c)?'checked':''}><span>${esc(clsLabel(c))}</span></label>`).join('')}</div></div>
  <div class="es-card"><h3>${t('x_dates')}</h3>
   <label class="es-l" for="es-x-start">${t('x_start')}</label><input class="es-in es-mid" type="date" id="es-x-start" data-es-field="exam.startDate" value="${esc(e.startDate||'')}">${e.startDate?` <span class="es-chip ok" data-es-live="startdow">${dow(e.startDate)}</span>`:''}
   <fieldset class="es-fs"><legend class="es-l">${t('x_off')}</legend><div class="es-checks">${[0,1,2,3,4,5,6].map(d=>`<label class="es-check"><input type="checkbox" data-es-xoff="${d}" ${(e.offDays||[]).includes(d)?'checked':''}><span>${t('dow'+d)}</span></label>`).join('')}</div></fieldset>
   <label class="es-l" for="es-x-hol">${t('x_hol')}</label>
   <div class="es-chips">${(e.holidays||[]).map(h=>`<span class="es-chipx">${dmy(h)} · ${dow(h)}<button type="button" data-es="hol-del" data-es-v="${h}" aria-label="${esc(t('row_del'))} ${dmy(h)}">✕</button></span>`).join('')||`<span class="es-mute">${t('x_hol_none')}</span>`}</div>
   <div class="es-addrow"><input class="es-in es-mid" type="date" id="es-x-hol"><button type="button" class="es-btn es-green" data-es="hol-add">+ ${t('x_hol_add')}</button></div></div>
  <div class="es-card"><h3>${t('x_shifts')}</h3><p class="es-mute">${t('x_shifts_h')}</p>
   ${e.shifts.map((s,i)=>`<div class="es-shift"><div><label class="es-l" for="es-sh-n${i}">${t('x_shift_name')}</label><input class="es-in" id="es-sh-n${i}" data-es-shift="${s.id}:name" value="${esc(s.name)}" autocomplete="off"></div>
    <div><label class="es-l" for="es-sh-s${i}">${t('x_shift_start')}</label><input class="es-in" type="time" id="es-sh-s${i}" data-es-shift="${s.id}:start" value="${esc(s.start)}"></div>
    ${e.shifts.length>1?`<button type="button" class="es-x" data-es="shift-del" data-es-v="${s.id}" aria-label="${esc(t('x_shift_del'))} ${i+1}" title="${esc(t('x_shift_del'))}">✕</button>`:'<span></span>'}</div>`).join('')}
   <div class="es-row"><button type="button" class="es-btn es-navy" data-es="shift-add">+ ${t('x_shift_add')}</button></div></div>`;
}
/* ---------- step 6: routine ---------- */
function entryMap(x){const m=new Map();(x.routine||[]).forEach(r=>m.set(r.key,r));return m}
function propose(x){
 const ps=papers(x),byCls=new Map();ps.forEach(p=>{if(!byCls.has(p.cls))byCls.set(p.cls,[]);byCls.get(p.cls).push(p)});
 const place=[];let max=0;
 /* papers for everyone get a day of their own; papers for separate groups share a day when no student takes both */
 byCls.forEach(list=>{const slots=[];let base=-1;list.forEach(p=>{let i=-1;
   if(!p.all)for(let j=base+1;j<slots.length;j++)if(!slots[j].some(q=>conflict(q,p))){i=j;break}
   if(i<0){slots.push([]);i=slots.length-1}slots[i].push(p);if(p.all)base=i;place.push([p.key,i])});max=Math.max(max,slots.length)});
 const days=examDays(x,max),sh=x.exam.shifts[0]?x.exam.shifts[0].id:'';
 x.routine=place.map(([key,i])=>({key,date:days[i]||'',shift:sh}));
 return {n:ps.length,d:max};
}
function problems(x){
 const ps=papers(x),em=entryMap(x),out=[],off=new Set(x.exam.offDays||[]),hol=new Set(x.exam.holidays||[]);
 const slot=new Map();let un=0;
 ps.forEach(p=>{const r=em.get(p.key);if(!r||!r.date){un++;return}const k=p.cls+'|'+r.date+'|'+r.shift;if(!slot.has(k))slot.set(k,[]);slot.get(k).push(p);
  const d=parse(r.date);if(d&&(off.has(d.getDay())||hol.has(r.date)))out.push(t('rt_p_off',{d:dmy(r.date),w:dow(r.date),s:esc(p.name)}))});
 slot.forEach((list,k)=>{for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++)if(conflict(list[i],list[j]))out.push(t('rt_p_clash',{d:dmy(k.split('|')[1]),c:esc(clsLabel(list[i].cls)),a:esc(list[i].name),b:esc(list[j].name)}))});
 if(un)out.push(t('rt_p_un',{n:un}));
 return out;
}
function sheet(x){
 const ps=papers(x),em=entryMap(x),cls=examClasses(x).filter(c=>ps.some(p=>p.cls===c)),sh=x.exam.shifts,rows=new Map();
 ps.forEach(p=>{const r=em.get(p.key);if(!r||!r.date)return;const k=r.date+'|'+(sh.findIndex(s=>s.id===r.shift)+1);if(!rows.has(k))rows.set(k,{date:r.date,shift:sh.find(s=>s.id===r.shift)||sh[0]||{name:'',start:''},items:[]});rows.get(k).items.push(p)});
 const list=[...rows.entries()].sort((a,b)=>a[0]<b[0]?-1:1).map(v=>v[1]);
 const land=(x.exam.routineOrient||'')==='land'||(!x.exam.routineOrient&&cls.length>3);
 const body=list.map(r=>{const durs=[...new Set(r.items.map(p=>p.duration))],mx=Math.max(...durs),st=r.shift.start;
   return `<tr><td class="es-dc">${dmy(r.date)}<br>${dow(r.date)}</td><td class="es-dc">${sh.length>1&&r.shift.name?esc(r.shift.name)+'<br>':''}${st?time12(st)+' - '+time12(st,mx):''}</td>${cls.map(c=>`<td>${r.items.filter(p=>p.cls===c).map(p=>{const g=groupTag(x,p);
    return `<div class="es-ds">${p.code?`<b>${esc(p.code)}</b> `:''}${esc(p.name)}${g?` <em>(${esc(g)})</em>`:''}${durs.length>1&&p.duration!==mx&&st?` <small>${time12(st)} - ${time12(st,p.duration)}</small>`:''}</div>`}).join('')}</td>`).join('')}</tr>`}).join('');
 return `<div class="es-paperwrap"><div class="es-paper ${land?'es-land':''}" id="es-rt-paper">${docHead(x,t('rt_doc'))}
  ${x.exam.publishDate?`<div class="es-dmeta">${t('rt_d_pub')}: ${dmy(x.exam.publishDate)}</div>`:''}
  <table class="es-dtab"><thead><tr><th style="width:${land?'32mm':'30mm'}">${t('rt_d_date')}</th><th style="width:${land?'34mm':'32mm'}">${t('rt_d_time')}</th>${cls.map(c=>`<th>${esc(clsLabel(c))}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>
  ${signs(x)}</div></div>`;
}
function outHtml(x){
 const pr=problems(x),has=(x.routine||[]).some(r=>r.date);
 return (pr.length?`<div class="es-warn es-noprint"><b>${t('rt_p_title')}</b><ul>${pr.map(v=>`<li>${v}</li>`).join('')}</ul></div>`:has?`<p class="es-note es-noprint" style="margin-bottom:14px">${t('rt_ok')}</p>`:'')+(has?sheet(x):'');
}
function routine(){
 prep();const x=St.exam(),ps=papers(x),em=entryMap(x),sh=x.exam.shifts,ready=x.subjects.some(s=>s.name)&&!!x.exam.startDate;
 if(!ready)return `<div class="es-card"><div class="es-empty"><p>${t('rt_need')}</p></div></div>`;
 if(!ps.length)return `<div class="es-card"><div class="es-empty"><p>${t('rt_nosub')}</p></div></div>`;
 const or=x.exam.routineOrient||'';
 const tools=`<div class="es-card es-noprint"><div class="es-tools"><button type="button" class="es-btn es-green" data-es="rt-propose">⚡ ${t('rt_propose')}</button>
   <button type="button" class="es-btn es-navy" data-es="rt-print" ${(x.routine||[]).some(r=>r.date)?'':'disabled'}>🖨 ${t('rt_print')}</button><div class="es-grow"></div>
   ${(x.routine||[]).length?`<button type="button" class="es-btn es-red" data-es="rt-clear">${t('rt_clear')}</button>`:''}</div>
   <div class="es-grid3"><div><label class="es-l" for="es-rt-pub">${t('rt_pub')}</label><input class="es-in" type="date" id="es-rt-pub" data-es-rtf="publishDate" value="${esc(x.exam.publishDate||'')}"></div>
   <div><label class="es-l" for="es-rt-or">${t('rt_orient')}</label><select class="es-in" id="es-rt-or" data-es-rtf="routineOrient"><option value="" ${or===''?'selected':''}>Auto</option><option value="port" ${or==='port'?'selected':''}>${t('rt_port')}</option><option value="land" ${or==='land'?'selected':''}>${t('rt_land')}</option></select></div></div></div>`;
 const edit=`<div class="es-card es-noprint"><h3>${t('rt_edit')}</h3><p class="es-mute">${t('rt_edit_h')}</p><div class="es-tw"><table class="es-t"><thead><tr><th>${t('rt_c_class')}</th><th>${t('rt_c_sub')}</th><th>${t('rt_c_groups')}</th><th>${t('rt_c_date')}</th>${sh.length>1?`<th>${t('rt_c_shift')}</th>`:''}<th>${t('rt_c_time')}</th></tr></thead><tbody>
  ${ps.map((p,i)=>{const r=em.get(p.key)||{date:'',shift:sh[0]?sh[0].id:''},s=sh.find(v=>v.id===r.shift)||sh[0]||{start:''};
   return `<tr><td class="es-pad">${esc(clsLabel(p.cls))}</td><td class="es-pad">${p.code?`<b>${esc(p.code)}</b> `:''}${esc(p.name)}</td><td class="es-pad">${esc(groupTag(x,p)||t('rt_all'))}</td>
    <td><input class="es-c" type="date" data-es-rt="${esc(p.key)}" data-es-rk="date" value="${esc(r.date||'')}" aria-label="${esc(t('rt_c_date'))}: ${esc(p.name)}"></td>
    ${sh.length>1?`<td><select class="es-c" data-es-rt="${esc(p.key)}" data-es-rk="shift" aria-label="${esc(t('rt_c_shift'))}: ${esc(p.name)}">${sh.map(v=>`<option value="${v.id}" ${v.id===r.shift?'selected':''}>${esc(v.name)}</option>`).join('')}</select></td>`:''}
    <td class="es-pad es-mute">${s.start?time12(s.start)+' - '+time12(s.start,p.duration):''}</td></tr>`}).join('')}
  </tbody></table></div></div>`;
 return tools+edit+`<div id="es-rt-out">${outHtml(x)}</div>`;
}
const refreshOut=()=>U.afterPointer(()=>{const o=U.root().querySelector('#es-rt-out');if(o)o.innerHTML=outHtml(St.exam())});
const H={
 click(act,b){
  const v=b.dataset.esV||'';
  if(act==='hol-add'){const i=U.root().querySelector('#es-x-hol'),d=i&&i.value;if(!d){if(i)i.focus();return}St.update(x=>{x.exam.holidays=x.exam.holidays||[];if(!x.exam.holidays.includes(d)){x.exam.holidays.push(d);x.exam.holidays.sort()}});return}
  if(act==='hol-del'){St.update(x=>{x.exam.holidays=(x.exam.holidays||[]).filter(h=>h!==v)});return}
  if(act==='shift-add'){St.update(x=>{x.exam.shifts.push({id:uid(),name:x.exam.shifts.length===1?'Afternoon':'Shift '+(x.exam.shifts.length+1),start:'14:00'})});return}
  if(act==='shift-del'){St.update(x=>{x.exam.shifts=x.exam.shifts.filter(s=>s.id!==v);const f=x.exam.shifts[0].id;(x.routine||[]).forEach(r=>{if(r.shift===v)r.shift=f})});return}
  if(act==='rt-propose'){const go=()=>{let r;St.update(x=>{r=propose(x)});U.say(t('rt_made',r))};return (St.exam().routine||[]).some(r=>r.date)?U.ask({title:t('rt_ask_t'),body:t('rt_ask_b'),yes:t('rt_propose')},go):go()}
  if(act==='rt-clear')return U.ask({title:t('rt_clear'),body:t('rt_clear_b'),yes:t('rt_clear'),cls:'es-red'},()=>St.update(x=>{x.routine=[]}));
  if(act==='rt-print')return window.print();
 },
 input(el){
  const d=el.dataset||{};
  if(d.esShift){const [id,k]=d.esShift.split(':');U.silent(x=>{const s=x.exam.shifts.find(v=>v.id===id);if(s)s[k]=el.value});return}
  if(d.esRt){const key=d.esRt,k=d.esRk,val=el.value;U.silent(x=>{x.routine=x.routine||[];let r=x.routine.find(v=>v.key===key);if(!r){r={key,date:'',shift:x.exam.shifts[0]?x.exam.shifts[0].id:''};x.routine.push(r)}r[k]=val});refreshOut();return}
  if(d.esRtf){U.silent(x=>{x.exam[d.esRtf]=el.value});refreshOut();return}
 },
 change(el){
  const d=el.dataset||{};
  if(d.esXcls!==undefined){const boxes=[...U.root().querySelectorAll('[data-es-xcls]')],on=boxes.filter(b=>b.checked).map(b=>b.dataset.esXcls);St.update(x=>{x.exam.classes=on.length===boxes.length?[]:on});return}
  if(d.esXoff!==undefined){const on=[...U.root().querySelectorAll('[data-es-xoff]')].filter(b=>b.checked).map(b=>+b.dataset.esXoff);St.update(x=>{x.exam.offDays=on});return}
  if(el.id==='es-x-start'){U.afterPointer(()=>U.render())}
 },
 key(e){if(e.key==='Enter'&&e.target.id==='es-x-hol'){e.preventDefault();const b=U.root().querySelector('[data-es="hol-add"]');if(b)b.click()}}
};
window.ESSteps.examsetup=Object.assign({render:examsetup},H);
window.ESSteps.routine=Object.assign({render:routine},H);
})();
