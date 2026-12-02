/* Exam Session module, piece 4: step 7 (Students). Uses the shared upload tools from es-setup.js. */
window.ESI18N.add({
en:{
 c_students_roll:'Roll',c_students_name:'Name',c_students_father:"Father's name",c_students_mother:"Mother's name",c_students_cls:'Class',c_students_group:'Group / Trade',c_students_section:'Section',c_students_session:'Session',c_students_gender:'Gender',c_students_dob:'Date of birth',c_students_reg:'Registration no',c_students_mobile:'Mobile',
 o_M:'Male',o_F:'Female',
 empty_students:'No students yet. Upload your student list (Excel, CSV or Google Sheet) or add students one by one. Only Roll, Name and Class are needed; other columns can stay empty.',
 stu_total:'Students',stu_sit:'Sitting this exam',stu_boys:'Male',stu_girls:'Female',stu_search:'Search roll or name',stu_all:'All',
 stu_tick:'Tick all shown',stu_untick:'Untick all shown',stu_sitcol:'Sits the exam',stu_shown:'Showing {a} of {n} students.',stu_more:'Only the first {a} are shown. Use the filters or search to find others.',
 stu_extra:'{n} extra columns from your file are kept: {l}',
 stu_w_roll:'{n} students have no roll.',stu_w_dup:'{n} students share a roll with another student in the same class.',stu_w_cls:'{n} students have no class.',stu_w_ucls:'{n} students are in a class that is not in step 2: {l}',stu_w_ugrp:'{n} students are in a group that is not in step 2: {l}',
 ph_title:'Photos',ph_hint:'Keep the photos in one folder, each named by roll (for example 2001.jpg). Photos are not stored in the exam file, so choose the folder again after you reopen a session.',ph_pick:'Choose photo folder',ph_count:'{n} photos loaded, {m} match a student.',ph_none:'No photos loaded.'
},
bn:{
 c_students_roll:'রোল',c_students_name:'নাম',c_students_father:'পিতার নাম',c_students_mother:'মাতার নাম',c_students_cls:'ক্লাস',c_students_group:'গ্রুপ / ট্রেড',c_students_section:'শাখা',c_students_session:'সেশন',c_students_gender:'লিঙ্গ',c_students_dob:'জন্ম তারিখ',c_students_reg:'রেজিস্ট্রেশন নং',c_students_mobile:'মোবাইল',
 o_M:'ছাত্র',o_F:'ছাত্রী',
 empty_students:'এখনো কোনো শিক্ষার্থী নেই। শিক্ষার্থীর তালিকা আপলোড করুন (Excel, CSV বা Google Sheet) অথবা একটি একটি করে যোগ করুন। শুধু রোল, নাম ও ক্লাস দরকার; বাকি কলাম খালি থাকতে পারে।',
 stu_total:'শিক্ষার্থী',stu_sit:'এই পরীক্ষায় বসবে',stu_boys:'ছাত্র',stu_girls:'ছাত্রী',stu_search:'রোল বা নাম খুঁজুন',stu_all:'সব',
 stu_tick:'দেখানো সবাইকে টিক দিন',stu_untick:'দেখানো সবার টিক তুলুন',stu_sitcol:'পরীক্ষায় বসবে',stu_shown:'{n} জনের মধ্যে {a} জন দেখানো হচ্ছে।',stu_more:'শুধু প্রথম {a} জন দেখানো হচ্ছে। বাকিদের খুঁজতে ফিল্টার বা সার্চ ব্যবহার করুন।',
 stu_extra:'আপনার ফাইলের {n}টি অতিরিক্ত কলাম রাখা হয়েছে: {l}',
 stu_w_roll:'{n} জন শিক্ষার্থীর রোল নেই।',stu_w_dup:'{n} জন শিক্ষার্থীর রোল একই ক্লাসের অন্য কারও সাথে মিলে গেছে।',stu_w_cls:'{n} জন শিক্ষার্থীর ক্লাস নেই।',stu_w_ucls:'{n} জন শিক্ষার্থীর ক্লাস ধাপ ২-এ নেই: {l}',stu_w_ugrp:'{n} জন শিক্ষার্থীর গ্রুপ ধাপ ২-এ নেই: {l}',
 ph_title:'ছবি',ph_hint:'সব ছবি এক ফোল্ডারে রাখুন, প্রতিটির নাম রোল অনুযায়ী (যেমন 2001.jpg)। ছবি এক্সাম ফাইলে রাখা হয় না, তাই সেশন আবার খুললে ফোল্ডারটি আবার বেছে নিন।',ph_pick:'ছবির ফোল্ডার বেছে নিন',ph_count:'{n}টি ছবি লোড হয়েছে, {m}টি শিক্ষার্থীর সাথে মিলেছে।',ph_none:'কোনো ছবি লোড হয়নি।'
}});
(function(){
const U=window.ESUI,St=window.ESStore,S=window.ESSetup,t=U.t,esc=U.esc,F=S.FIELDS.students,LIMIT=300;
let flt={q:'',cls:'',group:'',section:'',gender:'',sit:''};
/* photos live in memory only */
const photos=new Map();
window.ESPhotos={get(roll){return photos.get(String(roll||'').trim().toLowerCase())||''},size:()=>photos.size};
function loadPhotos(files){
 photos.forEach(u=>URL.revokeObjectURL(u));photos.clear();
 for(const f of files){if(!/^image\//.test(f.type))continue;photos.set(f.name.replace(/\.[^.]+$/,'').trim().toLowerCase(),URL.createObjectURL(f))}
 U.render();
}
const uniq=k=>[...new Set(St.exam().students.map(r=>r[k]||'').filter(Boolean))];
function shown(){
 const q=flt.q.trim().toLowerCase();
 return St.exam().students.filter(r=>(!flt.cls||r.cls===flt.cls)&&(!flt.group||r.group===flt.group)&&(!flt.section||r.section===flt.section)&&(!flt.gender||r.gender===flt.gender)
  &&(!flt.sit||(flt.sit==='y')===(r.sit!==false))&&(!q||String(r.roll).toLowerCase().includes(q)||String(r.name).toLowerCase().includes(q)));
}
function warn(){
 const x=St.exam(),rows=x.students,w=[];if(!rows.length)return '';
 const noRoll=rows.filter(r=>!r.roll).length,noCls=rows.filter(r=>!r.cls).length;
 const cnt=new Map();rows.forEach(r=>{if(r.roll){const k=(r.cls||'')+'|'+r.roll;cnt.set(k,(cnt.get(k)||0)+1)}});let dup=0;cnt.forEach(v=>{if(v>1)dup+=v});
 const cn=new Set(x.classes.map(c=>c.name)),gn=new Set(x.groups.map(c=>c.name));
 const uc=rows.filter(r=>r.cls&&cn.size&&!cn.has(r.cls)),ug=rows.filter(r=>r.group&&gn.size&&!gn.has(r.group));
 if(noRoll)w.push(t('stu_w_roll',{n:noRoll}));if(dup)w.push(t('stu_w_dup',{n:dup}));if(noCls)w.push(t('stu_w_cls',{n:noCls}));
 if(uc.length)w.push(t('stu_w_ucls',{n:uc.length,l:esc([...new Set(uc.map(r=>r.cls))].slice(0,6).join(', '))}));
 if(ug.length)w.push(t('stu_w_ugrp',{n:ug.length,l:esc([...new Set(ug.map(r=>r.group))].slice(0,6).join(', '))}));
 return w.length?`<div class="es-warn"><b>${t('w_title')}</b><ul>${w.map(v=>`<li>${v}</li>`).join('')}</ul></div>`:'';
}
S.warn.students=warn;
function summary(){
 const rows=St.exam().students,sit=rows.filter(r=>r.sit!==false);
 const by=new Map();sit.forEach(r=>{const c=r.cls||'—';by.set(c,(by.get(c)||0)+1)});
 return `<div class="es-stat"><small>${t('stu_total')}</small><b>${rows.length}</b></div><div class="es-stat"><small>${t('stu_sit')}</small><b>${sit.length}</b><em>${[...by.entries()].map(([c,n])=>esc(c==='—'?c:window.ESDoc.clsLabel(c))+': '+n).join(' · ')}</em></div>
  <div class="es-stat"><small>${t('stu_boys')}</small><b>${sit.filter(r=>r.gender==='M').length}</b></div><div class="es-stat"><small>${t('stu_girls')}</small><b>${sit.filter(r=>r.gender==='F').length}</b></div>`;
}
function tableHtml(){
 const all=St.exam().students,list=shown(),view=list.slice(0,LIMIT);
 if(!all.length)return `<div class="es-empty"><p>${t('empty_students')}</p></div>`;
 return `<div class="es-tw"><table class="es-t"><thead><tr><th class="es-n" title="${esc(t('stu_sitcol'))}">✓</th><th class="es-n">#</th>${F.map(f=>`<th style="min-width:${f.w}px">${t('c_students_'+f.k)}${f.req?' *':''}</th>`).join('')}<th></th></tr></thead><tbody>
  ${view.map((r,i)=>`<tr class="${r.sit===false?'es-off':''}"><td class="es-n"><input type="checkbox" class="es-cb" data-es-sit="${r.id}" ${r.sit!==false?'checked':''} aria-label="${esc(t('stu_sitcol'))}: ${esc(r.name)}"></td><td class="es-n">${i+1}</td>${F.map(f=>S.cell('students',r,f,i)).join('')}<td><button type="button" class="es-x" data-es="row-del" data-es-v="students:${r.id}" aria-label="${esc(t('row_del'))} ${esc(r.name)}" title="${esc(t('row_del'))}">✕</button></td></tr>`).join('')}
  </tbody></table></div><p class="es-mute es-count">${t('stu_shown',{a:view.length,n:all.length})}${list.length>LIMIT?' '+t('stu_more',{a:LIMIT}):''}</p>`;
}
function students(){
 const x=St.exam(),rows=x.students,P=S.parts('students');
 const sel=(k,lab,opts)=>`<div><label class="es-l" for="es-f-${k}">${lab}</label><select class="es-in" id="es-f-${k}" data-es-flt="${k}"><option value="">${t('stu_all')}</option>${opts.map(([v,l])=>`<option value="${esc(v)}" ${flt[k]===v?'selected':''}>${esc(l)}</option>`).join('')}</select></div>`;
 const extra=[...new Set(rows.flatMap(r=>Object.keys(r.extra||{})))];
 const matched=rows.filter(r=>window.ESPhotos.get(r.roll)).length;
 const filters=rows.length?`<div class="es-filters es-noprint"><div><label class="es-l" for="es-f-q">${t('stu_search')}</label><input class="es-in" id="es-f-q" data-es-flt="q" value="${esc(flt.q)}" autocomplete="off"></div>
   ${sel('cls',t('c_students_cls'),uniq('cls').map(v=>[v,v]))}${sel('group',t('c_students_group'),uniq('group').map(v=>[v,v]))}${sel('section',t('c_students_section'),uniq('section').map(v=>[v,v]))}
   ${sel('gender',t('c_students_gender'),[['M',t('o_M')],['F',t('o_F')]])}${sel('sit',t('stu_sitcol'),[['y',t('o_yes')],['n',t('o_no')]])}</div>
   <div class="es-tools es-noprint"><button type="button" class="es-btn es-slate" data-es="stu-tick">☑ ${t('stu_tick')}</button><button type="button" class="es-btn es-slate" data-es="stu-untick">☐ ${t('stu_untick')}</button></div>`:'';
 return P.dls+P.top+(rows.length?`<div class="es-stats" id="es-stu-sum">${summary()}</div>`:'')+`<div class="es-card">${P.tools}<div id="es-warn">${warn()}</div>
   ${extra.length?`<p class="es-mute es-small" style="margin:0 0 12px">${t('stu_extra',{n:extra.length,l:esc(extra.slice(0,10).join(', '))})}</p>`:''}${filters}<div id="es-stu-tab">${tableHtml()}</div></div>
  <div class="es-card es-ex es-noprint"><div><h3>${t('ph_title')}</h3><p class="es-mute">${t('ph_hint')}</p><p class="es-small" style="margin-top:8px"><b>${window.ESPhotos.size()?t('ph_count',{n:window.ESPhotos.size(),m:matched}):t('ph_none')}</b></p></div>
   <button type="button" class="es-btn es-teal" data-es="ph-pick">${t('ph_pick')}</button><input type="file" id="es-ph-input" webkitdirectory multiple accept="image/*" hidden></div>`;
}
const refreshTab=()=>{const o=U.root().querySelector('#es-stu-tab');if(o)o.innerHTML=tableHtml()};
const refreshSum=()=>{const o=U.root().querySelector('#es-stu-sum');if(o)o.innerHTML=summary()};
const H=Object.assign({},S.H,{
 click(act,b,e){
  if(act==='row-add'&&b.dataset.esV==='students'){flt={q:'',cls:'',group:'',section:'',gender:'',sit:''};St.update(x=>{x.students.unshift(S.blankRow('students'))});const i=U.root().querySelector('#es-stu-tab .es-c');if(i)i.focus();return}
  if(act==='stu-tick'||act==='stu-untick'){const ids=new Set(shown().map(r=>r.id)),on=act==='stu-tick';St.update(x=>{x.students.forEach(r=>{if(ids.has(r.id))r.sit=on})});return}
  if(act==='ph-pick'){const i=U.root().querySelector('#es-ph-input');if(i){i.value='';i.click()}return}
  return S.H.click(act,b,e);
 },
 input(el,e){
  const d=el.dataset||{};
  if(d.esFlt==='q'){flt.q=el.value;refreshTab();return}
  return S.H.input(el,e);
 },
 change(el,e){
  const d=el.dataset||{};
  if(d.esSit){const on=el.checked,tr=el.closest('tr');if(tr)tr.classList.toggle('es-off',!on);U.silent(x=>{const r=x.students.find(v=>v.id===d.esSit);if(r)r.sit=on});refreshSum();return}
  if(d.esFlt&&d.esFlt!=='q'){flt[d.esFlt]=el.value;refreshTab();return}
  if(el.id==='es-ph-input'&&el.files){return loadPhotos(el.files)}
  if(d.esCell){U.afterPointer(refreshSum)}
  return S.H.change(el,e);
 }
});
window.ESSteps.students=Object.assign({render:students},H);
})();
