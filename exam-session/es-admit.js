/* Exam Session module, piece 5: step 10 (Admit Cards) in three ready designs. */
window.ESI18N.add({
en:{
 ad_design:'Design',ad_board:'Board style',ad_board_d:'Formal A4 card, one per page',ad_school:'School style',ad_school_d:'Framed A4 card with large photo, one per page',ad_compact:'Compact',ad_compact_d:'Two small cards on one A4 page',
 ad_opts:'What to show',ad_photo:'Photo',ad_qr:'QR code',ad_dates:'Exam dates beside subjects',ad_notes:'Instructions',ad_inst:'Instructions (one per line)',ad_inst_reset:'Use the standard instructions',
 ad_who:'Print for',ad_count:'{n} admit cards',ad_none:'No examinee matches. Add students in step 7 and tick who sits the exam.',ad_nodates:'The routine has no dates yet, so cards show subjects without dates.',
 ad_title:'Admit Card',ad_name:'Name',ad_father:"Father's Name",ad_mother:"Mother's Name",ad_dob:'Date of Birth',ad_roll:'Roll No',ad_reg:'Registration No',ad_class:'Class',ad_session:'Session',ad_group:'Group / Trade',ad_section:'Section',
 ad_subjects:'Subjects',ad_sl:'SL',ad_code:'Code',ad_subject:'Subject',ad_date:'Date',ad_day:'Day',ad_time:'Time',ad_photo_ph:'Photo',ad_instr:'Instructions',ad_cut:'cut here',
 ad_i1:'Bring this admit card to every exam.',ad_i2:'Be seated in the exam hall 15 minutes before the exam starts.',ad_i3:'Mobile phones, smart watches and any unfair means are strictly forbidden.',ad_i4:'Write your roll number correctly on the answer script.',ad_i5:'Follow the instructions of the invigilators.'
},
bn:{
 ad_design:'ডিজাইন',ad_board:'বোর্ড স্টাইল',ad_board_d:'আনুষ্ঠানিক A4 কার্ড, প্রতি পাতায় একটি',ad_school:'স্কুল স্টাইল',ad_school_d:'ফ্রেমসহ বড় ছবির A4 কার্ড, প্রতি পাতায় একটি',ad_compact:'কমপ্যাক্ট',ad_compact_d:'এক A4 পাতায় দুটি ছোট কার্ড',
 ad_opts:'যা দেখানো হবে',ad_photo:'ছবি',ad_qr:'QR কোড',ad_dates:'বিষয়ের পাশে পরীক্ষার তারিখ',ad_notes:'নির্দেশনা',ad_inst:'নির্দেশনা (প্রতি লাইনে একটি)',ad_inst_reset:'সাধারণ নির্দেশনা ব্যবহার করুন',
 ad_who:'যাদের জন্য প্রিন্ট',ad_count:'{n}টি অ্যাডমিট কার্ড',ad_none:'কোনো পরীক্ষার্থী মেলেনি। ধাপ ৭-এ শিক্ষার্থী যোগ করুন এবং কারা পরীক্ষায় বসবে টিক দিন।',ad_nodates:'রুটিনে এখনো তারিখ নেই, তাই কার্ডে তারিখ ছাড়া বিষয় দেখানো হচ্ছে।',
 ad_title:'প্রবেশপত্র',ad_name:'নাম',ad_father:'পিতার নাম',ad_mother:'মাতার নাম',ad_dob:'জন্ম তারিখ',ad_roll:'রোল নং',ad_reg:'রেজিস্ট্রেশন নং',ad_class:'শ্রেণি',ad_session:'সেশন',ad_group:'গ্রুপ / ট্রেড',ad_section:'শাখা',
 ad_subjects:'বিষয়সমূহ',ad_sl:'ক্রম',ad_code:'কোড',ad_subject:'বিষয়',ad_date:'তারিখ',ad_day:'বার',ad_time:'সময়',ad_photo_ph:'ছবি',ad_instr:'নির্দেশনা',ad_cut:'এখান থেকে কাটুন',
 ad_i1:'প্রতিটি পরীক্ষায় এই প্রবেশপত্র সঙ্গে আনতে হবে।',ad_i2:'পরীক্ষা শুরুর ১৫ মিনিট আগে পরীক্ষার হলে আসন গ্রহণ করতে হবে।',ad_i3:'মোবাইল ফোন, স্মার্ট ওয়াচ এবং যেকোনো অসদুপায় সম্পূর্ণ নিষিদ্ধ।',ad_i4:'উত্তরপত্রে রোল নম্বর সঠিকভাবে লিখতে হবে।',ad_i5:'কক্ষ পরিদর্শকের নির্দেশনা মেনে চলতে হবে।'
}});
(function(){
const U=window.ESUI,St=window.ESStore,D=window.ESDoc,t=U.t,esc=U.esc;
const DESIGNS=['board','school','compact'];
let who={cls:'',group:''};
const normCls=v=>String(v==null?'':v).replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)).toLowerCase().replace(/class|শ্রেণি|শ্রেণী|ক্লাস|\s+/g,'');
D.normCls=normCls;
/* examinees in class order, then roll */
D.examinees=function(x){
 const order=D.examClasses(x).map(normCls),inc=new Set(order),num=v=>{const n=parseFloat(v);return isNaN(n)?1e15:n};
 return x.students.filter(s=>s.sit!==false&&(inc.has(normCls(s.cls))||!order.length)).sort((a,b)=>(order.indexOf(normCls(a.cls))-order.indexOf(normCls(b.cls)))||(num(a.roll)-num(b.roll))||String(a.roll).localeCompare(String(b.roll)));
};
/* the papers one student sits, with date and time from the routine */
D.studentPapers=function(x,s,ps,em){
 ps=ps||D.papers(x);if(!em){em=new Map();(x.routine||[]).forEach(r=>em.set(r.key,r))}
 const c=normCls(s.cls),sh=x.exam.shifts||[];
 return ps.filter(p=>normCls(p.cls)===c&&(p.all||p.groups.has(s.group))).map(p=>{const r=em.get(p.key)||{},f=sh.find(v=>v.id===r.shift)||sh[0]||{start:''};
  return {p,date:r.date||'',time:r.date&&f.start?D.time12(f.start)+' - '+D.time12(f.start,p.duration):''}}).sort((a,b)=>(a.date||'9')<(b.date||'9')?-1:(a.date||'9')>(b.date||'9')?1:0);
};
function opts(x){const a=x.admit||{};return {design:DESIGNS.includes(a.design)?a.design:'board',photo:a.photo!==false,qr:a.qr!==false,dates:a.dates!==false,notes:a.notes!==false,instructions:a.instructions||''}}
const defInst=()=>[1,2,3,4,5].map(i=>t('ad_i'+i));
const instList=o=>o.instructions.trim()?o.instructions.split(/\r?\n/).map(s=>s.trim()).filter(Boolean):defInst();
const grp=(x,s)=>{if(!s.group)return '';const g=x.groups.find(v=>v.name===s.group);return g&&g.code?g.code+' - '+g.name:s.group};
function photoBox(s,o){if(!o.photo)return '';const u=window.ESPhotos?window.ESPhotos.get(s.roll):'';return `<div class="es-aph">${u?`<img src="${u}" alt="">`:`<span>${t('ad_photo_ph')}</span>`}</div>`}
function qrBox(x,s,o,size){
 if(!o.qr||!window.QRLite||!window.QRLite.svg)return '';
 try{return `<div class="es-aqr">${window.QRLite.svg([x.institution.code||x.institution.name,s.roll,s.name,s.cls,x.exam.name,x.exam.year].filter(Boolean).join('|'),size||96)}</div>`}catch(e){return ''}
}
function subTable(list,o,hasDates){
 const d=o.dates&&hasDates;
 return `<table class="es-dtab es-atab"><thead><tr><th style="width:9mm">${t('ad_sl')}</th>${list.some(v=>v.p.code)?`<th style="width:18mm">${t('ad_code')}</th>`:''}<th>${t('ad_subject')}</th>${d?`<th style="width:24mm">${t('ad_date')}</th><th style="width:24mm">${t('ad_day')}</th><th style="width:38mm">${t('ad_time')}</th>`:''}</tr></thead><tbody>
  ${list.map((v,i)=>`<tr><td class="es-dc">${i+1}</td>${list.some(q=>q.p.code)?`<td class="es-dc">${esc(v.p.code)}</td>`:''}<td>${esc(v.p.name)}</td>${d?`<td class="es-dc">${D.dmy(v.date)||'—'}</td><td class="es-dc">${D.dow(v.date)||'—'}</td><td class="es-dc">${v.time||'—'}</td>`:''}</tr>`).join('')}</tbody></table>`;
}
const row=(l,v)=>`<div class="es-ar"><span>${l}</span><b>${esc(v||'—')}</b></div>`;
const box=(l,v)=>`<div class="es-ab"><span>${l}</span><b>${esc(v||'—')}</b></div>`;
function cardBoard(x,s,o,list,hasDates,show){
 return `<div class="es-paper es-ad es-ad1"><div data-es-fit="272">${D.docHead(x,t('ad_title'))}
  <div class="es-atop">${qrBox(x,s,o,100)}<div class="es-ainfo">${row(t('ad_name'),s.name)}${show.father?row(t('ad_father'),s.father):''}${show.mother?row(t('ad_mother'),s.mother):''}${show.dob?row(t('ad_dob'),s.dob):''}</div>${photoBox(s,o)}</div>
  <div class="es-aboxes">${box(t('ad_roll'),s.roll)}${show.reg?box(t('ad_reg'),s.reg):''}${box(t('ad_class'),s.cls)}${show.section?box(t('ad_section'),s.section):''}${show.session?box(t('ad_session'),s.session||x.exam.session):''}</div>
  ${show.group?`<div class="es-agroup">${row(t('ad_group'),grp(x,s))}</div>`:''}
  <div class="es-ah">${t('ad_subjects')}</div>${subTable(list,o,hasDates)}
  ${o.notes?`<div class="es-ah">${t('ad_instr')}</div><ol class="es-ains">${instList(o).map(v=>`<li>${esc(v)}</li>`).join('')}</ol>`:''}
  ${D.signs(x)}</div></div>`;
}
function cardSchool(x,s,o,list,hasDates,show){
 return `<div class="es-paper es-ad es-ad2"><div class="es-aframe"><div class="es-fit" data-es-fit="262" data-es-min="1">${D.docHead(x,'')}
  <div class="es-aband">${t('ad_title')}</div>
  <div class="es-atop">${photoBox(s,o)}<div class="es-ainfo"><div class="es-aname">${esc(s.name)}</div>
   <div class="es-agrid">${row(t('ad_roll'),s.roll)}${row(t('ad_class'),s.cls)}${show.section?row(t('ad_section'),s.section):''}${show.group?row(t('ad_group'),grp(x,s)):''}${show.session?row(t('ad_session'),s.session||x.exam.session):''}${show.reg?row(t('ad_reg'),s.reg):''}${show.father?row(t('ad_father'),s.father):''}${show.mother?row(t('ad_mother'),s.mother):''}${show.dob?row(t('ad_dob'),s.dob):''}</div></div>${qrBox(x,s,o,84)}</div>
  ${subTable(list,o,hasDates)}
  ${o.notes?`<div class="es-anote"><b>${t('ad_instr')}:</b><ol class="es-ains">${instList(o).map(v=>`<li>${esc(v)}</li>`).join('')}</ol></div>`:''}
  ${D.signs(x)}</div></div></div>`;
}
function halfCompact(x,s,o,list,hasDates,show){
 const d=o.dates&&hasDates;
 return `<div class="es-ad3h"><div class="es-fit" data-es-fit="134" data-es-min="1">${D.docHead(x,t('ad_title'))}
  <div class="es-atop">${photoBox(s,o)}<div class="es-ainfo"><div class="es-agrid">${row(t('ad_name'),s.name)}${row(t('ad_roll'),s.roll)}${row(t('ad_class'),s.cls+(show.section&&s.section?' ('+s.section+')':''))}${show.group?row(t('ad_group'),grp(x,s)):''}${show.father?row(t('ad_father'),s.father):''}${show.session?row(t('ad_session'),s.session||x.exam.session):''}</div></div>${qrBox(x,s,o,70)}</div>
  <div class="es-asubs"><b>${t('ad_subjects')}:</b> ${list.map(v=>`<span>${esc((v.p.code?v.p.code+' ':'')+v.p.name)}${d&&v.date?` <em>(${D.dmy(v.date).slice(0,5)})</em>`:''}</span>`).join('')}</div>
  ${D.signs(x)}</div></div>`;
}
function pages(x){
 const o=opts(x),ps=D.papers(x),em=new Map();(x.routine||[]).forEach(r=>em.set(r.key,r));
 const list=D.examinees(x).filter(s=>(!who.cls||s.cls===who.cls)&&(!who.group||s.group===who.group));
 const hasDates=(x.routine||[]).some(r=>r.date);
 const any=k=>list.some(s=>s[k]);const show={father:any('father'),mother:any('mother'),dob:any('dob'),reg:any('reg'),section:any('section'),group:any('group'),session:any('session')||!!x.exam.session};
 const one=s=>D.studentPapers(x,s,ps,em);
 let html='';
 if(o.design==='compact'){for(let i=0;i<list.length;i+=2)html+=`<div class="es-paper es-ad es-ad3">${halfCompact(x,list[i],o,one(list[i]),hasDates,show)}<div class="es-acut"><span>✂ ${t('ad_cut')}</span></div>${list[i+1]?halfCompact(x,list[i+1],o,one(list[i+1]),hasDates,show):''}</div>`}
 else html=list.map(s=>(o.design==='school'?cardSchool:cardBoard)(x,s,o,one(s),hasDates,show)).join('');
 return {html,n:list.length,hasDates};
}
function outHtml(x){
 const p=pages(x);
 return `<p class="es-mute es-noprint" id="es-ad-count" style="margin:0 4px 10px"><b>${t('ad_count',{n:p.n})}</b>${!p.hasDates&&p.n?' · '+t('ad_nodates'):''}</p>`+(p.n?`<div class="es-paperwrap es-pages">${p.html}</div>`:`<div class="es-card es-noprint"><div class="es-empty"><p>${t('ad_none')}</p></div></div>`);
}
function admit(){
 const x=St.exam(),o=opts(x),ex=D.examinees(x),uq=k=>[...new Set(ex.map(s=>s[k]||'').filter(Boolean))];
 const chk=(k,lab)=>`<label class="es-check"><input type="checkbox" data-es-adc="${k}" ${o[k]?'checked':''}><span>${lab}</span></label>`;
 const sel=(k,lab,list)=>`<div><label class="es-l" for="es-ad-${k}">${lab}</label><select class="es-in" id="es-ad-${k}" data-es-adw="${k}"><option value="">${t('stu_all')}</option>${list.map(v=>`<option value="${esc(v)}" ${who[k]===v?'selected':''}>${esc(v)}</option>`).join('')}</select></div>`;
 return `<div class="es-card es-noprint"><h3>${t('ad_design')}</h3><div class="es-designs">${DESIGNS.map(d=>`<button type="button" class="es-design ${o.design===d?'on':''}" data-es="ad-design" data-es-v="${d}" aria-pressed="${o.design===d}"><i class="es-dz es-dz-${d}"></i><b>${t('ad_'+d)}</b><small>${t('ad_'+d+'_d')}</small></button>`).join('')}</div>
   <h3 style="margin-top:20px">${t('ad_opts')}</h3><div class="es-checks">${chk('photo',t('ad_photo'))}${chk('qr',t('ad_qr'))}${chk('dates',t('ad_dates'))}${chk('notes',t('ad_notes'))}</div>
   ${o.notes?`<label class="es-l" for="es-ad-inst">${t('ad_inst')}</label><textarea class="es-in es-ta" id="es-ad-inst" data-es-adf="instructions" rows="5">${esc(o.instructions||defInst().join('\n'))}</textarea>${o.instructions?`<div class="es-row" style="margin-top:8px"><button type="button" class="es-btn es-slate" data-es="ad-inst-reset">${t('ad_inst_reset')}</button></div>`:''}`:''}
   <div class="es-grid3" style="margin-top:6px">${sel('cls',t('ad_who')+': '+t('ad_class'),uq('cls'))}${sel('group',t('ad_who')+': '+t('ad_group'),uq('group'))}</div>
   <div class="es-row"><button type="button" class="es-btn es-navy es-xl" data-es="ad-print" ${ex.length?'':'disabled'}>🖨 ${t('rt_print')}</button></div></div>
  <div id="es-ad-out">${outHtml(x)}</div>`;
}
const refresh=()=>U.afterPointer(()=>{const o=U.root().querySelector('#es-ad-out');if(o){o.innerHTML=outHtml(St.exam());U.fit()}});
const H={
 click(act,b){
  if(act==='ad-design'){St.update(x=>{x.admit=x.admit||{};x.admit.design=b.dataset.esV});return}
  if(act==='ad-inst-reset'){St.update(x=>{x.admit.instructions=''});return}
  if(act==='ad-print')return window.print();
 },
 input(el){const d=el.dataset||{};if(d.esAdf){U.silent(x=>{x.admit=x.admit||{};x.admit[d.esAdf]=el.value});refresh()}},
 change(el){
  const d=el.dataset||{};
  if(d.esAdc){const on=el.checked;if(d.esAdc==='notes'){St.update(x=>{x.admit=x.admit||{};x.admit.notes=on});return}U.silent(x=>{x.admit=x.admit||{};x.admit[d.esAdc]=on});refresh();return}
  if(d.esAdw){who[d.esAdw]=el.value;refresh();return}
 }
};
window.ESSteps.admit=Object.assign({render:admit},H);
})();
