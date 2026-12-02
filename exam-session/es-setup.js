/* Exam Session module, piece 2: steps 1-4 (Institution, Classes and Groups, Subjects, Teachers).
   Every list can be uploaded (Excel, CSV, Google Sheet) or typed row by row. */
window.ESI18N.add({
en:{
 back:'Back',next:'Next',mark_done:'Mark step as done',reopen:'Reopen step',st_done:'Done',add:'Add',loading:'Loading…',none_yet:'Nothing added yet.',
 i_type:'Institution type',i_type_pick:'Choose a type',it_bteb:'BTEB HSC (BM) college',it_general:'General school / college',it_madrasa:'Madrasa / other board',it_coaching:'Coaching / custom exam',it_kg:'Kindergarten school',it_other:'Other',
 i_code:'Institution code (EIIN or board code)',i_address:'Address',i_headtitle:'Title of the head',ph_headtitle:'e.g. Principal, Headmaster, Director',i_head:'Name of the head',i_controller:'Exam controller name',
 i_logo:'Logo',i_nologo:'No logo',i_logo_pick:'Choose logo',i_logo_change:'Change logo',i_logo_del:'Remove logo',i_logo_hint:'PNG or JPG. It is made small and kept inside the exam file.',i_logo_bad:'This image could not be read.',
 ex_title:'IATC example',ex_hint:'Fill everything with Imran Ahmad Technical College as a model: 2 classes, 3 trades, 28 subject rows and 9 teachers. You can change anything afterwards.',ex_load:'Load IATC example',ex_ask:'This replaces the institution details, classes, groups, subjects and teachers of this session.',ex_done:'IATC example loaded.',
 pre_title:'Ready list for your institution type',pre_hint:'Type: {t}. Fill the usual classes and groups, then change what you need.',pre_notype:'Choose the institution type in step 1 first.',pre_fill:'Fill classes and groups',pre_ask:'This replaces the classes and groups you already added.',
 cl_classes:'Classes',cl_classes_h:'Class, level or batch names, in order. Type several with commas: 6, 7, 8',cl_groups:'Groups / Trades',cl_groups_h:'Optional. For example Science, Humanities, or a trade name with its code.',cl_sections:'Sections',cl_sections_h:'Optional. For example A, B, Morning, Day.',cl_session:'Session',
 g_code:'Code',add_classes:'Class name',add_groups:'Group or trade name',add_sections:'Section name',
 row_add:'Add row',row_del:'Delete row',list_clear:'Delete all',list_count:'{n} rows',clear_title:'Delete all rows?',clear_body:'Every row in this list will be removed.',
 empty_subjects:'No subjects yet. Add them one by one, or upload a sheet. Download the template to see the columns.',empty_teachers:'No teachers yet. Add them one by one, or upload a sheet. Download the template to see the columns.',
 tpl:'Download template',imp_file:'Upload Excel / CSV',imp_gs:'Google Sheet',
 imp_title:'Match the columns',imp_rows:'{n} rows found',imp_sheet:'Sheet',imp_nocol:'— not in the file —',imp_need:'Choose a column for: {f}',imp_preview:'First rows as they will be added:',imp_count:'{n} rows ready, {s} skipped (no name).',imp_add:'Add {n} rows',imp_replace:'Replace the list',imp_done:'{n} rows added, {s} skipped.',imp_empty:'No rows were found in this file.',imp_oldxls:'Old .xls files are not supported. Save the file as .xlsx or CSV and try again.',imp_bad:'This file could not be read. Use .xlsx or .csv.',
 gs_title:'Read from Google Sheet',gs_hint:'In Google Sheets choose Share, then "Anyone with the link" as Viewer. Paste the link here. Internet is needed.',gs_link:'Sheet link',gs_go:'Read sheet',gs_badlink:'This is not a Google Sheet link.',gs_noaccess:'The sheet could not be read. Check the internet and that the sheet is shared with "Anyone with the link".',
 w_title:'Please check',w_nocls:'{n} rows have no class.',w_nofull:'{n} rows have no full marks.',w_parts:'{n} rows: CQ + MCQ + Practical is not equal to the full marks.',w_dup:'{n} rows look repeated (same class, group and subject).',
 c_subjects_cls:'Class',c_subjects_group:'Group / Trade',c_subjects_code:'Code',c_subjects_name:'Subject name',c_subjects_full:'Full marks',c_subjects_pass:'Pass marks',c_subjects_type:'Type',c_subjects_duration:'Minutes',c_subjects_cq:'CQ',c_subjects_mcq:'MCQ',c_subjects_prac:'Practical',c_subjects_teacher:'Subject teacher',
 c_teachers_name:'Name',c_teachers_short:'Short name',c_teachers_designation:'Designation',c_teachers_subject:'Subject',c_teachers_mobile:'Mobile',c_teachers_duty:'Hall duty',
 o_compulsory:'Compulsory',o_elective:'Elective',o_optional:'Optional',o_yes:'Yes',o_no:'No'
},
bn:{
 back:'পেছনে',next:'পরের ধাপ',mark_done:'ধাপ সম্পন্ন হিসেবে চিহ্নিত করুন',reopen:'ধাপটি আবার খুলুন',st_done:'সম্পন্ন',add:'যোগ করুন',loading:'লোড হচ্ছে…',none_yet:'এখনো কিছু যোগ করা হয়নি।',
 i_type:'প্রতিষ্ঠানের ধরন',i_type_pick:'ধরন বেছে নিন',it_bteb:'বিটিইবি এইচএসসি (বিএম) কলেজ',it_general:'সাধারণ স্কুল / কলেজ',it_madrasa:'মাদ্রাসা / অন্য বোর্ড',it_coaching:'কোচিং / নিজস্ব পরীক্ষা',it_kg:'কিন্ডারগার্টেন স্কুল',it_other:'অন্যান্য',
 i_code:'প্রতিষ্ঠানের কোড (EIIN বা বোর্ড কোড)',i_address:'ঠিকানা',i_headtitle:'প্রতিষ্ঠান প্রধানের পদবি',ph_headtitle:'যেমন: অধ্যক্ষ, প্রধান শিক্ষক, পরিচালক',i_head:'প্রতিষ্ঠান প্রধানের নাম',i_controller:'পরীক্ষা নিয়ন্ত্রকের নাম',
 i_logo:'লোগো',i_nologo:'লোগো নেই',i_logo_pick:'লোগো বেছে নিন',i_logo_change:'লোগো বদলান',i_logo_del:'লোগো সরান',i_logo_hint:'PNG বা JPG। ছবিটি ছোট করে এক্সাম ফাইলের ভেতরে রাখা হয়।',i_logo_bad:'ছবিটি পড়া যায়নি।',
 ex_title:'IATC উদাহরণ',ex_hint:'ইমরান আহমদ টেকনিক্যাল কলেজকে মডেল ধরে সব পূরণ করুন: ২টি ক্লাস, ৩টি ট্রেড, ২৮টি বিষয়ের সারি ও ৯ জন শিক্ষক। পরে যেকোনো কিছু বদলাতে পারবেন।',ex_load:'IATC উদাহরণ লোড করুন',ex_ask:'এতে এই সেশনের প্রতিষ্ঠানের তথ্য, ক্লাস, গ্রুপ, বিষয় ও শিক্ষক বদলে যাবে।',ex_done:'IATC উদাহরণ লোড হয়েছে।',
 pre_title:'আপনার প্রতিষ্ঠানের ধরন অনুযায়ী রেডি তালিকা',pre_hint:'ধরন: {t}। প্রচলিত ক্লাস ও গ্রুপ পূরণ করুন, তারপর প্রয়োজনমতো বদলান।',pre_notype:'আগে ধাপ ১-এ প্রতিষ্ঠানের ধরন বেছে নিন।',pre_fill:'ক্লাস ও গ্রুপ পূরণ করুন',pre_ask:'এতে আগে যোগ করা ক্লাস ও গ্রুপ বদলে যাবে।',
 cl_classes:'ক্লাস',cl_classes_h:'ক্লাস, স্তর বা ব্যাচের নাম, ক্রম অনুযায়ী। কমা দিয়ে একসাথে লিখতে পারেন: 6, 7, 8',cl_groups:'গ্রুপ / ট্রেড',cl_groups_h:'ঐচ্ছিক। যেমন বিজ্ঞান, মানবিক, অথবা কোডসহ ট্রেডের নাম।',cl_sections:'শাখা',cl_sections_h:'ঐচ্ছিক। যেমন ক, খ, প্রভাতি, দিবা।',cl_session:'সেশন',
 g_code:'কোড',add_classes:'ক্লাসের নাম',add_groups:'গ্রুপ বা ট্রেডের নাম',add_sections:'শাখার নাম',
 row_add:'সারি যোগ করুন',row_del:'সারি মুছুন',list_clear:'সব মুছুন',list_count:'{n}টি সারি',clear_title:'সব সারি মুছবেন?',clear_body:'এই তালিকার সব সারি মুছে যাবে।',
 empty_subjects:'এখনো কোনো বিষয় নেই। একটি একটি করে যোগ করুন, অথবা শিট আপলোড করুন। কলাম দেখতে টেমপ্লেট ডাউনলোড করুন।',empty_teachers:'এখনো কোনো শিক্ষক নেই। একটি একটি করে যোগ করুন, অথবা শিট আপলোড করুন। কলাম দেখতে টেমপ্লেট ডাউনলোড করুন।',
 tpl:'টেমপ্লেট ডাউনলোড',imp_file:'Excel / CSV আপলোড',imp_gs:'Google Sheet',
 imp_title:'কলাম মিলিয়ে নিন',imp_rows:'{n}টি সারি পাওয়া গেছে',imp_sheet:'শিট',imp_nocol:'— ফাইলে নেই —',imp_need:'এই ঘরের জন্য কলাম বেছে নিন: {f}',imp_preview:'প্রথম সারিগুলো যেভাবে যোগ হবে:',imp_count:'{n}টি সারি প্রস্তুত, {s}টি বাদ (নাম নেই)।',imp_add:'{n}টি সারি যোগ করুন',imp_replace:'তালিকা প্রতিস্থাপন করুন',imp_done:'{n}টি সারি যোগ হয়েছে, {s}টি বাদ।',imp_empty:'এই ফাইলে কোনো সারি পাওয়া যায়নি।',imp_oldxls:'পুরোনো .xls ফাইল চলে না। ফাইলটি .xlsx বা CSV হিসেবে সেভ করে আবার চেষ্টা করুন।',imp_bad:'ফাইলটি পড়া যায়নি। .xlsx বা .csv ব্যবহার করুন।',
 gs_title:'Google Sheet থেকে পড়ুন',gs_hint:'Google Sheets-এ Share চেপে "Anyone with the link" (Viewer) দিন। লিংকটি এখানে পেস্ট করুন। ইন্টারনেট লাগবে।',gs_link:'শিটের লিংক',gs_go:'শিট পড়ুন',gs_badlink:'এটি Google Sheet-এর লিংক নয়।',gs_noaccess:'শিটটি পড়া যায়নি। ইন্টারনেট আছে কি না এবং শিটটি "Anyone with the link" দিয়ে শেয়ার করা কি না দেখুন।',
 w_title:'অনুগ্রহ করে দেখে নিন',w_nocls:'{n}টি সারিতে ক্লাস নেই।',w_nofull:'{n}টি সারিতে পূর্ণমান নেই।',w_parts:'{n}টি সারিতে CQ + MCQ + ব্যবহারিক পূর্ণমানের সমান নয়।',w_dup:'{n}টি সারি পুনরাবৃত্ত মনে হচ্ছে (একই ক্লাস, গ্রুপ ও বিষয়)।',
 c_subjects_cls:'ক্লাস',c_subjects_group:'গ্রুপ / ট্রেড',c_subjects_code:'কোড',c_subjects_name:'বিষয়ের নাম',c_subjects_full:'পূর্ণমান',c_subjects_pass:'পাস নম্বর',c_subjects_type:'ধরন',c_subjects_duration:'মিনিট',c_subjects_cq:'CQ',c_subjects_mcq:'MCQ',c_subjects_prac:'ব্যবহারিক',c_subjects_teacher:'বিষয় শিক্ষক',
 c_teachers_name:'নাম',c_teachers_short:'সংক্ষিপ্ত নাম',c_teachers_designation:'পদবি',c_teachers_subject:'বিষয়',c_teachers_mobile:'মোবাইল',c_teachers_duty:'হল ডিউটি',
 o_compulsory:'আবশ্যিক',o_elective:'নৈর্বাচনিক',o_optional:'ঐচ্ছিক',o_yes:'হ্যাঁ',o_no:'না'
}});
(function(){
const U=window.ESUI,St=window.ESStore,IO=window.ESIO,t=U.t,esc=U.esc;
const uid=()=>'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const INST_TYPES=['bteb','general','madrasa','coaching','kg','other'];
const PRESET={
 bteb:{classes:['11','12'],groups:[]},
 general:{classes:['6','7','8','9','10','11','12'],groups:[['','Science'],['','Humanities'],['','Business Studies']]},
 madrasa:{classes:['6','7','8','9','10','11','12'],groups:[['','General'],['','Science']]},
 coaching:{classes:['Batch A','Batch B'],groups:[]},
 kg:{classes:['Play','Nursery','KG','1','2','3','4','5'],groups:[]},
 other:{classes:[],groups:[]}
};
const FIELDS={
 subjects:[
  {k:'cls',w:64,h:'Class',al:['class','level','year','শ্রেণি','শ্রেণী','ক্লাস'],dl:'classes'},
  {k:'group',w:150,h:'Group/Trade',al:['group/trade','group','trade','batch','গ্রুপ','ট্রেড','বিভাগ'],dl:'groups'},
  {k:'code',w:78,h:'Subject Code',al:['subject code','code','বিষয় কোড','কোড']},
  {k:'name',w:240,h:'Subject Name',req:1,al:['subject name','subject','name','বিষয়ের নাম','বিষয়']},
  {k:'full',w:66,h:'Full Marks',num:1,al:['full marks','full mark','total marks','marks','পূর্ণমান']},
  {k:'pass',w:66,h:'Pass Marks',num:1,al:['pass marks','pass mark','পাস নম্বর','পাশ নম্বর']},
  {k:'type',w:118,h:'Type (Compulsory / Elective / Optional)',sel:['compulsory','elective','optional'],al:['type','ধরন']},
  {k:'duration',w:66,h:'Duration (minutes)',num:1,al:['duration','minutes','time','সময়']},
  {k:'cq',w:56,h:'CQ Marks',num:1,al:['cq marks','cq','written','সৃজনশীল','লিখিত']},
  {k:'mcq',w:56,h:'MCQ Marks',num:1,al:['mcq marks','mcq','বহুনির্বাচনি','এমসিকিউ']},
  {k:'prac',w:66,h:'Practical Marks',num:1,al:['practical marks','practical','ব্যবহারিক']},
  {k:'teacher',w:150,h:'Subject Teacher',al:['subject teacher','teacher','শিক্ষক'],dl:'teachers'}],
 teachers:[
  {k:'name',w:240,h:'Name',req:1,al:['name','teacher name','teacher','শিক্ষকের নাম','নাম']},
  {k:'short',w:110,h:'Short Name (initials)',al:['short name','initials','short','সংক্ষিপ্ত নাম']},
  {k:'designation',w:160,h:'Designation',al:['designation','পদবি','পদবী']},
  {k:'subject',w:190,h:'Subject',al:['subject','বিষয়']},
  {k:'mobile',w:140,h:'Mobile',al:['mobile','phone','মোবাইল','ফোন']},
  {k:'duty',w:100,h:'Hall Duty (Yes/No)',sel:['yes','no'],al:['hall duty','duty','ডিউটি']}],
 students:[
  {k:'roll',w:80,h:'Roll',al:['roll','roll no','class roll','রোল','রোল নং','রোল নম্বর']},
  {k:'name',w:220,h:'Name',req:1,al:['name','student name','name of examinee','name of student','নাম','শিক্ষার্থীর নাম']},
  {k:'father',w:200,h:"Father's Name",al:['fathers name','father name','father','পিতার নাম','পিতা']},
  {k:'mother',w:200,h:"Mother's Name",al:['mothers name','mother name','mother','মাতার নাম','মাতা']},
  {k:'cls',w:70,h:'Class',al:['class','level','year','শ্রেণি','শ্রেণী','ক্লাস'],dl:'classes'},
  {k:'group',w:160,h:'Group/Trade',al:['group/trade','group','trade','batch','গ্রুপ','ট্রেড','বিভাগ'],dl:'groups'},
  {k:'section',w:80,h:'Section',al:['section','শাখা'],dl:'sections'},
  {k:'session',w:90,h:'Session',al:['session','সেশন','শিক্ষাবর্ষ']},
  {k:'gender',w:90,h:'Gender',sel:['','M','F'],al:['gender','sex','লিঙ্গ']},
  {k:'dob',w:110,h:'Date of Birth',al:['date of birth','dob','birth date','জন্ম তারিখ']},
  {k:'reg',w:120,h:'Registration No',al:['registration no','registration','reg no','reg','রেজিস্ট্রেশন','রেজিস্ট্রেশন নং']},
  {k:'mobile',w:130,h:'Mobile',al:['mobile','phone','guardian mobile','মোবাইল','ফোন']}]
};
const digits=s=>String(s==null?'':s).replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
const norm=h=>String(h||'').toLowerCase().replace(/\([^)]*\)/g,'').replace(/[^\p{L}\p{N}]+/gu,'');
function clean(f,v){
 v=String(v==null?'':v).trim();
 if(f.k==='type'){const n=v.toLowerCase();if(/^e|নৈর্ব/.test(n))return 'elective';if(/^o|ঐচ্ছিক|4th/.test(n))return 'optional';return 'compulsory'}
 if(f.k==='duty'){return /^(n|no|না|0|false)/i.test(v)?'no':'yes'}
 if(f.k==='gender'){const n=v.toLowerCase();if(/^(m|male|boy|ছেলে|পুরুষ|ছাত্র$|বালক)/.test(n)&&!/^(mrs|miss)/.test(n))return 'M';if(/^(f|female|girl|মেয়ে|মহিলা|ছাত্রী|বালিকা|নারী)/.test(n))return 'F';return ''}
 if(f.k==='dob'){const d=digits(v);let m=/^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(d);if(m)return m[3].padStart(2,'0')+'/'+m[2].padStart(2,'0')+'/'+m[1];
  m=/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})$/.exec(d);if(m)return m[1].padStart(2,'0')+'/'+m[2].padStart(2,'0')+'/'+(m[3].length===2?(+m[3]>30?'19':'20')+m[3]:m[3]);return d}
 if(f.k==='roll'||f.k==='reg'||f.k==='mobile')return digits(v);
 if(f.num)return digits(v);
 return v;
}
const blankRow=key=>{const r={id:uid()};FIELDS[key].forEach(f=>{r[f.k]=f.k==='type'?'compulsory':f.k==='duty'?'yes':''});if(key==='students'){r.sit=true;r.extra={}}return r};

/* ---------- import (upload) state ---------- */
let imp=null,gs=null,busy=false;   /* gs = {key,url,err} Google Sheet link box */
function autoMap(key,headers){
 const saved=(St.exam().columnMaps||{})[key]||{},used=new Set(),map={},nh=headers.map(norm);
 FIELDS[key].forEach(f=>{let j=-1;
  if(saved[f.k]!==undefined){j=headers.findIndex((h,i)=>!used.has(i)&&h===saved[f.k])}
  if(j<0){const al=[f.h,...f.al].map(norm);j=nh.findIndex((h,i)=>!used.has(i)&&h&&al.includes(h))}
  map[f.k]=j;if(j>=0)used.add(j)});
 FIELDS[key].forEach(f=>{if(map[f.k]>=0)return;const al=[f.h,...f.al].map(norm);
  const j=nh.findIndex((h,i)=>!used.has(i)&&h&&al.some(a=>a.length>2&&(h.startsWith(a)||a.startsWith(h))));if(j>=0){map[f.k]=j;used.add(j)}});
 return map;
}
function startImport(key,data,src){
 const sheets=data.sheets.filter(s=>s.rows.length>0);
 if(!sheets.length){U.say(t('imp_empty'));return}
 imp={key,src,sheets,si:0};pickSheet(0);gs=null;U.render();
}
function pickSheet(i){const s=imp.sheets[i];imp.si=i;imp.headers=s.rows[0].map(h=>String(h));imp.rows=s.rows.slice(1);imp.map=autoMap(imp.key,imp.headers)}
function mapped(){
 const F=FIELDS[imp.key],out=[];let skipped=0;
 imp.rows.forEach(r=>{const o={id:uid()};let any=false;
  F.forEach(f=>{const j=imp.map[f.k];const raw=j>=0?(r[j]||''):'';if(raw!=='')any=true;o[f.k]=(j>=0||f.sel)?clean(f,raw):''});
  if(!any)return;if(F.some(f=>f.req&&!o[f.k])){skipped++;return}
  if(imp.key==='students'){o.sit=true;o.extra={};const used=new Set(Object.values(imp.map));imp.headers.forEach((h,j)=>{if(!used.has(j)&&h&&r[j]&&!/^(sl|serial|ক্রমিক|ক্রমিক নং|#)$/i.test(h.trim()))o.extra[h]=r[j]})}
  out.push(o)});
 return {rows:out,skipped};
}
function applyImport(replace){
 const m=mapped(),key=imp.key,hm={};FIELDS[key].forEach(f=>{if(imp.map[f.k]>=0)hm[f.k]=imp.headers[imp.map[f.k]]});
 imp=null;
 St.update(x=>{x[key]=replace?m.rows:x[key].concat(m.rows);x.columnMaps[key]=hm});
 U.say(t('imp_done',{n:m.rows.length,s:m.skipped}));
}
function importPanel(){
 const F=FIELDS[imp.key],m=mapped(),need=F.filter(f=>f.req&&imp.map[f.k]<0);
 return `<div class="es-card es-imp"><h3>${t('imp_title')}</h3><p class="es-mute">${esc(imp.src)} · ${t('imp_rows',{n:imp.rows.length})}</p>
  ${imp.sheets.length>1?`<label class="es-l" for="es-imp-sheet">${t('imp_sheet')}</label><select class="es-in es-mid" id="es-imp-sheet">${imp.sheets.map((s,i)=>`<option value="${i}" ${i===imp.si?'selected':''}>${esc(s.name)} (${s.rows.length-1})</option>`).join('')}</select>`:''}
  <div class="es-map">${F.map(f=>`<div><label for="es-map-${f.k}">${t('c_'+imp.key+'_'+f.k)}${f.req?' *':''}</label><select class="es-in ${imp.map[f.k]<0?'es-none':''}" id="es-map-${f.k}" data-es-map="${f.k}"><option value="-1">${t('imp_nocol')}</option>${imp.headers.map((h,j)=>`<option value="${j}" ${imp.map[f.k]===j?'selected':''}>${esc(h||('#'+(j+1)))}</option>`).join('')}</select></div>`).join('')}</div>
  ${need.length?`<div class="es-alert">${t('imp_need',{f:need.map(f=>t('c_'+imp.key+'_'+f.k)).join(', ')})}</div>`:''}
  ${m.rows.length?`<p class="es-mute">${t('imp_preview')}</p><div class="es-tw"><table class="es-t es-ro"><thead><tr>${F.map(f=>`<th>${t('c_'+imp.key+'_'+f.k)}</th>`).join('')}</tr></thead><tbody>${m.rows.slice(0,3).map(r=>`<tr>${F.map(f=>`<td>${esc(f.sel?(r[f.k]?t('o_'+r[f.k]):''):r[f.k])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
  <p class="es-mute">${t('imp_count',{n:m.rows.length,s:m.skipped})}</p>
  <div class="es-row"><button type="button" class="es-btn es-green" data-es="imp-add" ${m.rows.length?'':'disabled'}>${t('imp_add',{n:m.rows.length})}</button>${St.exam()[imp.key].length?`<button type="button" class="es-btn es-navy" data-es="imp-replace" ${m.rows.length?'':'disabled'}>${t('imp_replace')}</button>`:''}<button type="button" class="es-btn es-slate" data-es="imp-cancel">${t('cancel')}</button></div></div>`;
}
/* ---------- editable list (subjects, teachers) ---------- */
function warnings(key){
 if(key!=='subjects')return '';
 const rows=St.exam().subjects,w=[];const n=v=>v===''||v==null?NaN:+v;
 const noCls=rows.filter(r=>!r.cls).length,noFull=rows.filter(r=>!(n(r.full)>0)).length;
 const bad=rows.filter(r=>{const p=[r.cq,r.mcq,r.prac].filter(v=>v!==''&&v!=null);return p.length&&n(r.full)>0&&p.reduce((a,v)=>a+(+v||0),0)!==n(r.full)}).length;
 const seen=new Set();let dup=0;rows.forEach(r=>{const k=[r.cls,r.group,r.code||r.name].join('|').toLowerCase();if(seen.has(k))dup++;seen.add(k)});
 if(noCls)w.push(t('w_nocls',{n:noCls}));if(noFull)w.push(t('w_nofull',{n:noFull}));if(bad)w.push(t('w_parts',{n:bad}));if(dup)w.push(t('w_dup',{n:dup}));
 return w.length?`<div class="es-warn"><b>${t('w_title')}</b><ul>${w.map(v=>`<li>${v}</li>`).join('')}</ul></div>`:'';
}
function cell(key,r,f,i){
 const a=`data-es-cell="${key}:${r.id}:${f.k}" aria-label="${esc(t('c_'+key+'_'+f.k))} ${i+1}"`;
 if(f.sel)return `<td><select class="es-c" ${a}>${f.sel.map(o=>`<option value="${o}" ${(r[f.k]||'')===o?'selected':''}>${o?t('o_'+o):'—'}</option>`).join('')}</select></td>`;
 let ph='';if(f.k==='pass'&&+r.full>0&&!r.pass)ph=`placeholder="${Math.ceil(+r.full*0.33)}"`;
 return `<td><input class="es-c${f.num?' es-num':''}" ${a} value="${esc(r[f.k]||'')}" ${f.dl?`list="es-dl-${f.dl}"`:''} ${ph} autocomplete="off"></td>`;
}
function parts(key){
 const x=St.exam(),rows=x[key];
 const dls=`<datalist id="es-dl-classes">${x.classes.map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist><datalist id="es-dl-groups">${x.groups.map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist><datalist id="es-dl-sections">${(x.sections||[]).map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist><datalist id="es-dl-teachers">${x.teachers.map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist>`;
 const tools=`<div class="es-tools es-noprint">
   <button type="button" class="es-btn es-green" data-es="row-add" data-es-v="${key}">+ ${t('row_add')}</button>
   <button type="button" class="es-btn es-navy" data-es="imp-file" data-es-v="${key}">⬆ ${t('imp_file')}</button>
   <button type="button" class="es-btn es-teal" data-es="imp-gs" data-es-v="${key}">${t('imp_gs')}</button>
   <button type="button" class="es-btn es-slate" data-es="tpl" data-es-v="${key}">⬇ ${t('tpl')}</button>
   <div class="es-grow"></div>
   ${rows.length?`<button type="button" class="es-btn es-red" data-es="list-clear" data-es-v="${key}">${t('list_clear')}</button>`:''}
   <input type="file" id="es-imp-input" accept=".xlsx,.csv,.tsv,.txt" hidden></div>`;
 const gbox=gs&&gs.key===key?`<div class="es-card"><h3>${t('gs_title')}</h3><p class="es-mute">${t('gs_hint')}</p>
   ${gs.err?`<div class="es-alert">${esc(t(gs.err))}</div>`:''}
   <label class="es-l" for="es-gs-url">${t('gs_link')}</label><input class="es-in" id="es-gs-url" value="${esc(gs.url||'')}" placeholder="https://docs.google.com/spreadsheets/d/..." autocomplete="off">
   <div class="es-row"><button type="button" class="es-btn es-green" data-es="gs-go" ${busy?'disabled':''}>${busy?t('loading'):t('gs_go')}</button><button type="button" class="es-btn es-slate" data-es="gs-cancel">${t('cancel')}</button></div></div>`:'';
 return {dls,tools,top:(imp&&imp.key===key?importPanel():'')+gbox};
}
function listStep(key){
 const x=St.exam(),rows=x[key],F=FIELDS[key],P=parts(key);
 const table=rows.length?`<div class="es-tw"><table class="es-t"><thead><tr><th class="es-n">#</th>${F.map(f=>`<th style="min-width:${f.w}px">${t('c_'+key+'_'+f.k)}${f.req?' *':''}</th>`).join('')}<th></th></tr></thead><tbody>
   ${rows.map((r,i)=>`<tr><td class="es-n">${i+1}</td>${F.map(f=>cell(key,r,f,i)).join('')}<td><button type="button" class="es-x" data-es="row-del" data-es-v="${key}:${r.id}" aria-label="${esc(t('row_del'))} ${i+1}" title="${esc(t('row_del'))}">✕</button></td></tr>`).join('')}
   </tbody></table></div><p class="es-mute es-count">${t('list_count',{n:rows.length})}</p>`
  :`<div class="es-empty"><p>${t('empty_'+key)}</p></div>`;
 return P.dls+P.top+`<div class="es-card">${P.tools}<div id="es-warn">${warnings(key)}</div>${table}</div>`;
}
function template(key){
 const head=key==='subjects'?FIELDS[key].map(f=>f.h):['SL',...FIELDS[key].map(f=>f.h)];
 IO.download(key+'_template.xlsx',IO.makeXlsx([head],key.charAt(0).toUpperCase()+key.slice(1)));
}
/* ---------- step 1: institution ---------- */
function institution(){
 const x=St.exam(),i=x.institution;
 const f=(k,lab,ph)=>`<div><label class="es-l" for="es-i-${k}">${t(lab)}</label><input class="es-in" id="es-i-${k}" data-es-field="institution.${k}" value="${esc(i[k]||'')}" ${ph?`placeholder="${esc(t(ph))}"`:''} autocomplete="off"></div>`;
 return `<div class="es-card">
   <div class="es-grid2">
    <div><label class="es-l" for="es-i-type">${t('i_type')}</label><select class="es-in" id="es-i-type" data-es-field="institution.type"><option value="">${t('i_type_pick')}</option>${INST_TYPES.map(v=>`<option value="${v}" ${i.type===v?'selected':''}>${t('it_'+v)}</option>`).join('')}</select></div>
    ${f('code','i_code')}
   </div>
   ${f('name','f_inst','ph_inst')}${f('address','i_address')}
   <div class="es-grid2">${f('headTitle','i_headtitle','ph_headtitle')}${f('head','i_head')}</div>
   ${f('controller','i_controller')}
   <label class="es-l">${t('i_logo')}</label>
   <div class="es-logo-row">${i.logo?`<img class="es-logo-img" src="${i.logo}" alt="">`:`<div class="es-logo-ph">${t('i_nologo')}</div>`}
    <div><button type="button" class="es-btn es-navy" data-es="logo-pick">${t(i.logo?'i_logo_change':'i_logo_pick')}</button> ${i.logo?`<button type="button" class="es-btn es-slate" data-es="logo-del">${t('i_logo_del')}</button>`:''}
    <p class="es-mute es-small">${t('i_logo_hint')}</p></div></div>
   <input type="file" id="es-logo-input" accept="image/*" hidden>
  </div>
  <div class="es-card es-ex"><div><h3>${t('ex_title')}</h3><p class="es-mute">${t('ex_hint')}</p></div><button type="button" class="es-btn es-teal" data-es="ex-load">${t('ex_load')}</button></div>`;
}
function loadLogo(file){
 const r=new FileReader();r.onload=()=>{const img=new Image();img.onload=()=>{
  const m=240,k=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*k));c.height=Math.max(1,Math.round(img.height*k));
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);let d=c.toDataURL('image/png');
  if(d.length>260000){const c2=document.createElement('canvas');c2.width=c.width;c2.height=c.height;const g=c2.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c2.width,c2.height);g.drawImage(c,0,0);d=c2.toDataURL('image/jpeg',0.85)}
  St.update(x=>{x.institution.logo=d})};img.onerror=()=>U.say(t('i_logo_bad'));img.src=r.result};
 r.onerror=()=>U.say(t('i_logo_bad'));r.readAsDataURL(file);
}
function iatcExample(x){
 x.institution=Object.assign(x.institution,{type:'bteb',name:'Imran Ahmad Technical College',address:'Companigonj, Sylhet',code:'61108',headTitle:'Principal',head:'Md. Kamal Uddin',controller:'Shahinoor Alam'});
 x.classes=['11','12'].map(n=>({id:uid(),name:n}));
 const G=[['31','Computerized Accounting Systems'],['32','Financial Practices'],['33','Digital Technology in Business']];
 x.groups=G.map(([code,name])=>({id:uid(),code,name}));x.sections=[];
 const S=(cls,group,code,name,full,type,duration)=>({id:uid(),cls,group,code,name,full:String(full),pass:'',type,duration:String(duration||180),cq:'',mcq:'',prac:'',teacher:''});
 const comp={'11':[['21811','Bangla-1',60],['21812','English-1',60],['21813','Computer Office Application-1',30,120],['21814','Business Mathematics & Statistics',45],['21815','Accounting Principles & Application-1',45],['21816','Economics & Commercial Geography',60],['21817','Business Organization & Management-1',60],['21818','Marketing Principles & Application-1',60]],
  '12':[['21821','Bangla-2',60],['21822','English-2',60],['21823','Computer Office Application-2',30,120],['21824','Business English & Communication',45],['21825','Accounting Principles & Application-2',45],['21826','Office Management',45],['21827','Business Organization & Management-2',60],['21828','Marketing Principles & Application-2',60]]};
 x.subjects=[];
 ['11','12'].forEach(c=>{const y=c==='11'?'1':'2';
  comp[c].forEach(([code,name,full,d])=>x.subjects.push(S(c,'',code,name,full,'compulsory',d)));
  const cas=['231'+y+'8','Computerized Accounting System-'+y],fcs=['232'+y+'8','Financial Customer Services-'+y],dtb=['233'+y+'8','Digital Technology in Business-'+y];
  [[G[0][1],cas,'elective'],[G[0][1],dtb,'optional'],[G[1][1],fcs,'elective'],[G[1][1],dtb,'optional'],[G[2][1],dtb,'elective'],[G[2][1],fcs,'optional']]
   .forEach(([g,s,ty])=>x.subjects.push(S(c,g,s[0],s[1],60,ty)))});
 x.teachers=[['Dulal Miah','D.M'],['Nirjan Amin','N.A'],['Rubel Ahmed','R.A'],['Shahinoor Alam','S.A'],['Helal Ahmed','H.A'],['Md. Suyeb Miah','S.M'],['Koyes Ahmed','K.A'],['Bashirul Islam','B.I'],['Abidur Rahman Safi','A.R.S']]
  .map(([name,short])=>({id:uid(),name,short,designation:'Lecturer',subject:'',mobile:'',duty:'yes'}));
}
/* ---------- step 2: classes and groups ---------- */
function chips(key,withCode){
 const rows=St.exam()[key];
 return `<div class="es-chips">${rows.map(r=>`<span class="es-chipx">${withCode&&r.code?`<em>${esc(r.code)}</em>`:''}${esc(r.name)}<button type="button" data-es="chip-del" data-es-v="${key}:${r.id}" aria-label="${esc(t('row_del'))} ${esc(r.name)}">✕</button></span>`).join('')||`<span class="es-mute">${t('none_yet')}</span>`}</div>
  <div class="es-addrow">${withCode?`<input class="es-in es-code" id="es-add-${key}-code" placeholder="${esc(t('g_code'))}" aria-label="${esc(t('g_code'))}" autocomplete="off">`:''}<input class="es-in" id="es-add-${key}" data-es-add="${key}" placeholder="${esc(t('add_'+key))}" aria-label="${esc(t('add_'+key))}" autocomplete="off"><button type="button" class="es-btn es-green" data-es="chip-add" data-es-v="${key}">+ ${t('add')}</button></div>`;
}
function classes(){
 const x=St.exam(),ty=x.institution.type;
 return `<div class="es-card es-ex"><div><h3>${t('pre_title')}</h3><p class="es-mute">${ty?t('pre_hint',{t:t('it_'+ty)}):t('pre_notype')}</p></div><button type="button" class="es-btn es-teal" data-es="pre-fill" ${ty?'':'disabled'}>${t('pre_fill')}</button></div>
  <div class="es-card"><h3>${t('cl_classes')}</h3><p class="es-mute">${t('cl_classes_h')}</p>${chips('classes')}</div>
  <div class="es-card"><h3>${t('cl_groups')}</h3><p class="es-mute">${t('cl_groups_h')}</p>${chips('groups',true)}</div>
  <div class="es-card"><h3>${t('cl_sections')}</h3><p class="es-mute">${t('cl_sections_h')}</p>${chips('sections')}</div>
  <div class="es-card"><label class="es-l" for="es-session">${t('cl_session')}</label><input class="es-in es-mid" id="es-session" data-es-field="exam.session" value="${esc(x.exam.session||'')}" placeholder="2026-27" autocomplete="off"></div>`;
}
function addChip(key){
 const r=U.root(),el=r.querySelector('#es-add-'+key),c=r.querySelector('#es-add-'+key+'-code');
 const names=String(el&&el.value||'').split(',').map(s=>s.trim()).filter(Boolean);if(!names.length){if(el)el.focus();return}
 const code=c?c.value.trim():'';
 St.update(x=>{names.forEach(name=>{if(!x[key].some(v=>v.name.toLowerCase()===name.toLowerCase()))x[key].push(key==='groups'?{id:uid(),code:names.length===1?code:'',name}:{id:uid(),name})})});
 const n=U.root().querySelector('#es-add-'+key);if(n)n.focus();
}
function fillPreset(){
 const p=PRESET[St.exam().institution.type];if(!p)return;
 St.update(x=>{x.classes=p.classes.map(name=>({id:uid(),name}));x.groups=p.groups.map(([code,name])=>({id:uid(),code,name}))});
}
/* ---------- events shared by the four steps ---------- */
async function readInto(key,fn,src){
 busy=true;try{startImport(key,await fn(),src)}
 catch(e){const k={'old-xls':'imp_oldxls','not-xlsx':'imp_bad','bad-link':'gs_badlink','no-access':'gs_noaccess'}[e&&e.message]||'imp_bad';
  if(gs&&gs.key===key){gs.err=k;U.render()}else U.say(t(k))}
 finally{busy=false}
}
const H={
 click(act,b){
  const v=b.dataset.esV||'';
  if(act==='row-add'){St.update(x=>{x[v].push(blankRow(v))});const rows=U.root().querySelectorAll('.es-t tbody tr');const last=rows[rows.length-1];const inp=last&&last.querySelector('.es-c');if(inp)inp.focus();return}
  if(act==='row-del'){const [key,id]=v.split(':');St.update(x=>{x[key]=x[key].filter(r=>r.id!==id)});return}
  if(act==='list-clear'){return U.ask({title:t('clear_title'),body:t('clear_body'),yes:t('list_clear'),cls:'es-red'},()=>St.update(x=>{x[v]=[]}))}
  if(act==='tpl')return template(v);
  if(act==='imp-file'){const i=U.root().querySelector('#es-imp-input');if(i){i.dataset.esKey=v;i.value='';i.click()}return}
  if(act==='imp-gs'){gs={key:v,url:'',err:''};imp=null;U.render();const i=U.root().querySelector('#es-gs-url');if(i)i.focus();return}
  if(act==='gs-cancel'){gs=null;return U.render()}
  if(act==='gs-go'){const i=U.root().querySelector('#es-gs-url');gs.url=i?i.value.trim():'';gs.err='';const key=gs.key,url=gs.url;busy=true;U.render();return readInto(key,()=>IO.readGoogleSheet(url),'Google Sheet').then(()=>U.render())}
  if(act==='imp-cancel'){imp=null;return U.render()}
  if(act==='imp-add')return applyImport(false);
  if(act==='imp-replace')return applyImport(true);
  if(act==='chip-add')return addChip(v);
  if(act==='chip-del'){const [key,id]=v.split(':');St.update(x=>{x[key]=x[key].filter(r=>r.id!==id)});return}
  if(act==='pre-fill'){const x=St.exam();if(x.classes.length||x.groups.length)return U.ask({title:t('pre_title'),body:t('pre_ask'),yes:t('pre_fill')},fillPreset);return fillPreset()}
  if(act==='logo-pick'){const i=U.root().querySelector('#es-logo-input');if(i){i.value='';i.click()}return}
  if(act==='logo-del'){St.update(x=>{x.institution.logo=''});return}
  if(act==='ex-load'){const x=St.exam();const has=x.subjects.length||x.teachers.length||x.classes.length||x.groups.length;
   const go=()=>{St.update(iatcExample);U.say(t('ex_done'))};return has?U.ask({title:t('ex_title'),body:t('ex_ask'),yes:t('ex_load')},go):go()}
 },
 input(el){
  const c=el.dataset&&el.dataset.esCell;if(!c)return;const [key,id,k]=c.split(':'),f=FIELDS[key].find(v=>v.k===k);
  let val=el.value;if(f&&(f.num||['roll','reg','mobile','dob'].includes(k))){val=digits(val)}
  U.silent(x=>{const r=x[key].find(v=>v.id===id);if(r)r[k]=val});
 },
 change(el){
  if(el.id==='es-imp-input'&&el.files&&el.files[0]){const f=el.files[0],key=el.dataset.esKey;return readInto(key,()=>IO.readFile(f),f.name)}
  if(el.id==='es-logo-input'&&el.files&&el.files[0])return loadLogo(el.files[0]);
  if(el.id==='es-imp-sheet'&&imp){pickSheet(+el.value);return U.render()}
  if(el.dataset&&el.dataset.esMap&&imp){imp.map[el.dataset.esMap]=+el.value;return U.render()}
  if(el.dataset&&el.dataset.esCell){const key=el.dataset.esCell.split(':')[0];U.afterPointer(()=>{const w=U.root().querySelector('#es-warn');if(w)w.innerHTML=(window.ESSetup.warn[key]||warnings)(key)})}
 },
 key(e){
  if(e.key!=='Enter')return;const el=e.target;
  if(el.dataset&&el.dataset.esAdd){e.preventDefault();addChip(el.dataset.esAdd)}
  else if(el.id&&/^es-add-.*-code$/.test(el.id)){e.preventDefault();addChip(el.id.slice(7,-5))}
  else if(el.id==='es-gs-url'){const b=U.root().querySelector('[data-es="gs-go"]');if(b)b.click()}
 }
};
const step=render=>Object.assign({render},H);
window.ESSteps.institution=step(institution);
window.ESSteps.classes=step(classes);
window.ESSteps.subjects=step(()=>listStep('subjects'));
window.ESSteps.teachers=step(()=>listStep('teachers'));
window.ESSetup={FIELDS,INST_TYPES,H,parts,cell,blankRow,digits,uid,warn:{}};
})();
