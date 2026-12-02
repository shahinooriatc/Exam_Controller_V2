/* Exam Session module, piece 7: step 13 (Marks) and step 14 (Results). */
window.ESI18N.add({
en:{
 mk_need:'Marks need subjects (step 3) and examinees (step 7).',mk_paper:'Subject',mk_hint:'Type a number, or AB for absent. Press Enter to go down to the next student.',mk_marks:'Marks',mk_total:'Total',mk_full:'Full marks',
 mk_progress:'{a} of {n} students have marks for this subject.',mk_all:'All subjects: {a} of {n} marks entered.',mk_dl:'Download mark sheet for {c}',mk_up:'Upload filled mark sheet',mk_clear:'Clear marks of this subject',mk_clear_b:'All marks typed for this subject will be removed.',
 mk_up_done:'{n} students updated from the file. Rolls not found: {r}. Columns not recognised: {c}.',mk_up_noroll:'No Roll column was found in this file. Use the downloaded mark sheet.',mk_over:'More than the full marks',mk_ab:'AB',
 rs_set:'Grading rule',rs_preset:'Ready rule',rs_p_gpa5:'GPA 5.00 (board style)',rs_p_pct:'Marks and percentage',rs_p_kg:'Kindergarten grades',rs_pass:'Pass mark (%)',rs_gpa:'Show GPA',rs_opt:'Optional subject: only grade points above 2.00 are added',rs_parts:'Each part (CQ, MCQ, Practical) must be passed separately',rs_round:'Round fractional marks up to the next whole mark',
 rs_bands:'Grade bands',rs_b_min:'From (%)',rs_b_grade:'Grade',rs_b_point:'Point',rs_b_add:'Add band',rs_reset:'Reset to the ready rule',rs_note:'These are starting values. Check them against your board or institution rule.',
 rs_need:'Results need marks. Enter marks in step 13.',rs_sum_ex:'Examinees',rs_sum_ap:'Appeared',rs_sum_pass:'Passed',rs_sum_fail:'Failed',rs_sum_rate:'Pass rate',rs_class:'Class',
 rs_c_pos:'Position',rs_c_total:'Total',rs_c_pct:'%',rs_c_gpa:'GPA',rs_c_grade:'Grade',rs_c_res:'Result',rs_c_failed:'Failed in',rs_passed:'Passed',rs_failed:'Failed',rs_nosit:'Did not sit',rs_absent:'Absent',rs_nsub:'{n} subjects'
},
bn:{
 mk_need:'নম্বরের জন্য বিষয় (ধাপ ৩) এবং পরীক্ষার্থী (ধাপ ৭) লাগবে।',mk_paper:'বিষয়',mk_hint:'সংখ্যা লিখুন, অনুপস্থিত হলে AB লিখুন। Enter চাপলে পরের শিক্ষার্থীতে যাবে।',mk_marks:'নম্বর',mk_total:'মোট',mk_full:'পূর্ণমান',
 mk_progress:'এই বিষয়ে {n} জনের মধ্যে {a} জনের নম্বর দেওয়া হয়েছে।',mk_all:'সব বিষয়: {n}টির মধ্যে {a}টি নম্বর দেওয়া হয়েছে।',mk_dl:'{c}-এর নম্বর শিট ডাউনলোড',mk_up:'পূরণ করা নম্বর শিট আপলোড',mk_clear:'এই বিষয়ের নম্বর মুছুন',mk_clear_b:'এই বিষয়ে টাইপ করা সব নম্বর মুছে যাবে।',
 mk_up_done:'ফাইল থেকে {n} জন শিক্ষার্থীর নম্বর বসেছে। যে রোল পাওয়া যায়নি: {r}। যে কলাম চেনা যায়নি: {c}।',mk_up_noroll:'এই ফাইলে Roll কলাম পাওয়া যায়নি। ডাউনলোড করা নম্বর শিট ব্যবহার করুন।',mk_over:'পূর্ণমানের চেয়ে বেশি',mk_ab:'AB',
 rs_set:'গ্রেডিংয়ের নিয়ম',rs_preset:'রেডি নিয়ম',rs_p_gpa5:'জিপিএ ৫.০০ (বোর্ড স্টাইল)',rs_p_pct:'নম্বর ও শতকরা',rs_p_kg:'কিন্ডারগার্টেন গ্রেড',rs_pass:'পাস নম্বর (%)',rs_gpa:'জিপিএ দেখান',rs_opt:'ঐচ্ছিক বিষয়: শুধু ২.০০-এর বেশি গ্রেড পয়েন্ট যোগ হবে',rs_parts:'প্রতিটি অংশে (CQ, MCQ, ব্যবহারিক) আলাদা পাস করতে হবে',rs_round:'ভগ্নাংশ নম্বর পরের পূর্ণ সংখ্যায় উঠিয়ে নিন',
 rs_bands:'গ্রেড ব্যান্ড',rs_b_min:'শুরু (%)',rs_b_grade:'গ্রেড',rs_b_point:'পয়েন্ট',rs_b_add:'ব্যান্ড যোগ করুন',rs_reset:'রেডি নিয়মে ফিরে যান',rs_note:'এগুলো প্রাথমিক মান। আপনার বোর্ড বা প্রতিষ্ঠানের নিয়মের সাথে মিলিয়ে নিন।',
 rs_need:'ফলাফলের জন্য নম্বর লাগবে। ধাপ ১৩-তে নম্বর দিন।',rs_sum_ex:'পরীক্ষার্থী',rs_sum_ap:'অংশগ্রহণ',rs_sum_pass:'উত্তীর্ণ',rs_sum_fail:'অনুত্তীর্ণ',rs_sum_rate:'পাসের হার',rs_class:'ক্লাস',
 rs_c_pos:'মেধাক্রম',rs_c_total:'মোট',rs_c_pct:'%',rs_c_gpa:'জিপিএ',rs_c_grade:'গ্রেড',rs_c_res:'ফলাফল',rs_c_failed:'অনুত্তীর্ণ বিষয়',rs_passed:'উত্তীর্ণ',rs_failed:'অনুত্তীর্ণ',rs_nosit:'পরীক্ষা দেয়নি',rs_absent:'অনুপস্থিত',rs_nsub:'{n}টি বিষয়'
}});
(function(){
const U=window.ESUI,St=window.ESStore,D=window.ESDoc,IO=window.ESIO,t=U.t,esc=U.esc;
const dg=v=>String(v==null?'':v).replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)).trim();
const PARTS=['cq','mcq','prac'],PLAB={cq:'CQ',mcq:'MCQ',prac:'PR',m:''};
const PRESETS={
 gpa5:{preset:'gpa5',passPct:'33',gpa:true,optRule:true,partsPass:false,roundUp:true,bands:[['80','A+','5'],['70','A','4'],['60','A-','3.5'],['50','B','3'],['40','C','2'],['33','D','1'],['0','F','0']]},
 pct:{preset:'pct',passPct:'33',gpa:false,optRule:false,partsPass:false,roundUp:true,bands:[['80','A+',''],['70','A',''],['60','A-',''],['50','B',''],['40','C',''],['33','D',''],['0','F','']]},
 kg:{preset:'kg',passPct:'40',gpa:false,optRule:false,partsPass:false,roundUp:true,bands:[['90','A+',''],['80','A',''],['70','B',''],['60','C',''],['40','D',''],['0','E','']]}
};
function grading(x){
 if(x.grading&&x.grading.bands)return x.grading;
 const ty=x.institution.type,p=ty==='kg'?'kg':ty==='coaching'?'pct':'gpa5';return JSON.parse(JSON.stringify(PRESETS[p]));
}
/* ---------- which subjects a student takes ---------- */
const subKey=r=>(r.cls||'')+'|'+String(r.code||r.name).trim().toLowerCase();
D.studentSubjects=function(x,s){
 const c=D.normCls(s.cls),m=new Map();
 x.subjects.forEach(r=>{if(!r.name||D.normCls(r.cls)!==c)return;if(r.group&&r.group!==s.group)return;const k=subKey(r);if(!m.has(k)||r.group)m.set(k,r)});
 return [...m.entries()].map(([key,row])=>({key,row}));
};
const partsOf=r=>{const p=PARTS.filter(k=>+r[k]>0);return p.length?p:['m']};
const maxOf=(r,p)=>p==='m'?(+r.full||0):(+r[p]||0);
const fullOf=r=>+r.full>0?+r.full:PARTS.reduce((a,k)=>a+(+r[k]||0),0);
function cellVal(v){v=dg(v).toUpperCase();if(v==='')return {blank:true};if(/^(AB|A|ABS|ABSENT|অনুপস্থিত)$/.test(v))return {ab:true};const n=parseFloat(v);return isNaN(n)?{bad:true}:{n}}
/* ---------- result engine ---------- */
D.results=function(x){
 const g=grading(x),pass=+g.passPct||0,bands=g.bands.map(b=>({min:+b[0]||0,grade:b[1],gp:+b[2]||0})).sort((a,b)=>b.min-a.min),low=bands[bands.length-1]||{grade:'F',gp:0};
 const band=p=>bands.find(b=>p>=b.min)||low,rnd=n=>g.roundUp?Math.ceil(n-1e-9):Math.round(n*100)/100;
 const rows=D.examinees(x).map(s=>{
  const mk=(x.marks||{})[s.id]||{},subs=D.studentSubjects(x,s).map(({key,row})=>{
   const ps=partsOf(row),m=mk[key]||{},full=fullOf(row);let obt=0,any=false,abs=false,partFail=false;const parts=[];
   ps.forEach(p=>{const c=cellVal(m[p]),mx=maxOf(row,p);if(c.n!==undefined){any=true;const v=rnd(c.n);obt+=v;parts.push({p,v,mx});if(g.partsPass&&mx>0&&v/mx*100<pass)partFail=true}else{if(c.ab)abs=true;parts.push({p,v:null,mx,ab:!!c.ab})}});
   const entered=any||abs,absent=!any;const pct=full>0?obt/full*100:0;
   const pm=+row.pass>0?+row.pass:null,ok=!absent&&!partFail&&(pm!==null?obt>=pm:pct>=pass);
   const b=ok?band(pct):low;
   return {key,row,name:row.name,code:row.code||'',type:row.type||'compulsory',full,obt:absent?0:obt,absent,entered,pct,ok,grade:absent?t('mk_ab'):b.grade,gp:ok?b.gp:0,parts};
  });
  const sat=subs.some(v=>v.entered&&!v.absent),main=subs.filter(v=>v.type!=='optional'),opt=subs.filter(v=>v.type==='optional');
  const total=main.reduce((a,v)=>a+v.obt,0),full=main.reduce((a,v)=>a+v.full,0),pct=full>0?total/full*100:0;
  const failed=main.filter(v=>!v.ok),passAll=sat&&failed.length===0&&main.length>0;
  let gpa=null,grade='';
  if(g.gpa){if(passAll){let sum=main.reduce((a,v)=>a+v.gp,0);opt.forEach(v=>{sum+=g.optRule?Math.max(0,v.gp-2):0});gpa=Math.min(5,sum/main.length);gpa=Math.round(gpa*100)/100;
    const gb=bands.slice().sort((a,b)=>b.gp-a.gp).find(b=>gpa>=b.gp)||low;grade=gb.grade}else{gpa=0;grade=low.grade}}
  else grade=passAll?band(pct).grade:low.grade;
  return {s,subs,main,opt,sat,total,full,pct,failed,pass:passAll,gpa,grade,pos:null,optTotal:opt.reduce((a,v)=>a+v.obt,0)};
 });
 const byCls=new Map();rows.forEach(r=>{const c=D.normCls(r.s.cls);if(!byCls.has(c))byCls.set(c,[]);byCls.get(c).push(r)});
 /* position: every student who sat. Regular (passed) first by total; then irregular by number of failed subjects (fewer first), then by total; ties by lower roll */
 byCls.forEach(list=>{list.filter(r=>r.sat).sort((a,b)=>(b.pass-a.pass)||(a.failed.length-b.failed.length)||(b.total-a.total)||((parseFloat(a.s.roll)||0)-(parseFloat(b.s.roll)||0))).forEach((r,i)=>{r.pos=i+1})});
 return {rows,g,any:rows.some(r=>r.sat)};
};
D.grading=grading;D.partsOf=partsOf;D.maxOf=maxOf;D.PLAB=PLAB;
const fmt=n=>n==null?'':(Math.round(n*100)/100).toString();
D.fmt=fmt;

/* ---------- step 13: marks ---------- */
let cur='';   /* selected paper key */
function paperList(x){const ps=D.papers(x);return ps}
function takers(x,p){return D.examinees(x).filter(s=>D.studentSubjects(x,s).some(v=>v.key===p.key))}
function rowOf(x,s,key){const v=D.studentSubjects(x,s).find(q=>q.key===key);return v?v.row:null}
function progress(x){
 const ex=D.examinees(x);let n=0,a=0;ex.forEach(s=>{const mk=(x.marks||{})[s.id]||{};D.studentSubjects(x,s).forEach(({key,row})=>{n++;if(partsOf(row).some(p=>!cellVal((mk[key]||{})[p]).blank))a++})});
 return {n,a};
}
function totalCell(x,s,key){
 const row=rowOf(x,s,key),m=((x.marks||{})[s.id]||{})[key]||{};if(!row)return '';let sum=0,any=false,ab=false,over=false;
 partsOf(row).forEach(p=>{const c=cellVal(m[p]);if(c.n!==undefined){any=true;sum+=c.n;if(c.n>maxOf(row,p)&&maxOf(row,p)>0)over=true}else if(c.ab)ab=true});
 return any?`<b class="${over?'es-badtx':''}">${fmt(sum)}</b>`:ab?`<span class="es-chip warn">${t('mk_ab')}</span>`:'';
}
function marks(){
 const x=St.exam(),ps=paperList(x),ex=D.examinees(x);
 if(!ps.length||!ex.length)return `<div class="es-card"><div class="es-empty"><p>${t('mk_need')}</p></div></div>`;
 if(!ps.some(p=>p.key===cur))cur=ps[0].key;
 const p=ps.find(v=>v.key===cur),list=takers(x,p),pr=progress(x);
 const sample=list.length?rowOf(x,list[0],cur):null,parts=sample?partsOf(sample):['m'];
 const done=list.filter(s=>{const m=((x.marks||{})[s.id]||{})[cur]||{};return parts.some(k=>!cellVal(m[k]).blank)}).length;
 return `<div class="es-card es-noprint"><div class="es-grid2"><div><label class="es-l" for="es-mk-paper" style="margin-top:0">${t('mk_paper')}</label><select class="es-in" id="es-mk-paper">${ps.map(v=>`<option value="${esc(v.key)}" ${v.key===cur?'selected':''}>${esc(D.clsLabel(v.cls))} · ${esc((v.code?v.code+' ':'')+v.name)}</option>`).join('')}</select></div>
    <div class="es-mkprog"><p class="es-mute" id="es-mk-prog">${t('mk_progress',{a:done,n:list.length})}<br>${t('mk_all',{a:pr.a,n:pr.n})}</p></div></div>
   <div class="es-tools" style="margin:16px 0 0"><button type="button" class="es-btn es-slate" data-es="mk-dl">⬇ ${t('mk_dl',{c:esc(D.clsLabel(p.cls))})}</button><button type="button" class="es-btn es-navy" data-es="mk-up">⬆ ${t('mk_up')}</button><div class="es-grow"></div><button type="button" class="es-btn es-red" data-es="mk-clear">${t('mk_clear')}</button><input type="file" id="es-mk-input" accept=".xlsx,.csv" hidden></div></div>
  <div class="es-card"><p class="es-mute">${t('mk_hint')}</p><div class="es-tw"><table class="es-t es-mkt"><thead><tr><th class="es-n">#</th><th>${t('c_students_roll')}</th><th style="min-width:240px">${t('c_students_name')}</th>${parts.map(k=>`<th>${k==='m'?t('mk_marks'):PLAB[k]} (${sample?maxOf(sample,k):''})</th>`).join('')}<th>${t('mk_total')}${sample?' ('+fullOf(sample)+')':''}</th></tr></thead><tbody>
   ${list.map((s,i)=>{const m=((x.marks||{})[s.id]||{})[cur]||{},row=rowOf(x,s,cur);return `<tr><td class="es-n">${i+1}</td><td class="es-pad">${esc(s.roll||'')}</td><td class="es-pad">${esc(s.name)}</td>${parts.map((k,j)=>{const c=cellVal(m[k]),bad=c.bad||(c.n!==undefined&&maxOf(row,k)>0&&c.n>maxOf(row,k));return `<td><input class="es-c es-num es-mki ${bad?'es-bad':''}" data-es-mk="${s.id}|${k}" data-es-r="${i}" data-es-j="${j}" value="${esc(m[k]||'')}" inputmode="decimal" autocomplete="off" aria-label="${esc(s.name)} ${k==='m'?t('mk_marks'):PLAB[k]}"></td>`}).join('')}<td class="es-pad es-dc" data-es-tot="${s.id}">${totalCell(x,s,cur)}</td></tr>`}).join('')}
  </tbody></table></div></div>`;
}
function sheetRows(x,cls){
 const ps=paperList(x).filter(p=>D.normCls(p.cls)===D.normCls(cls)),ex=D.examinees(x).filter(s=>D.normCls(s.cls)===D.normCls(cls));
 const cols=[];ps.forEach(p=>{const s=ex.find(st=>rowOf(x,st,p.key)),row=s?rowOf(x,s,p.key):null,parts=row?partsOf(row):['m'];parts.forEach(k=>cols.push({p,k,h:((p.code?p.code+' ':'')+p.name+(k==='m'?'':' ['+PLAB[k]+']'))}))});
 return {cols,ex};
}
function download(x,cls){
 const {cols,ex}=sheetRows(x,cls),rows=[['Roll','Name',...cols.map(c=>c.h)]];
 ex.forEach(s=>{const mk=(x.marks||{})[s.id]||{};rows.push([s.roll||'',s.name,...cols.map(c=>rowOf(x,s,c.p.key)?((mk[c.p.key]||{})[c.k]||''):'-')])});
 IO.download('marks_'+String(cls||'class').replace(/[^\p{L}\p{N}]+/gu,'_')+'.xlsx',IO.makeXlsx(rows,'Marks'));
}
async function upload(file,cls){
 let data;try{data=await IO.readFile(file)}catch(e){return U.say(t('imp_bad'))}
 const sh=data.sheets.find(s=>s.rows.length>1);if(!sh)return U.say(t('imp_empty'));
 const nz=h=>String(h||'').toLowerCase().replace(/[^\p{L}\p{N}\[\]]+/gu,''),head=sh.rows[0],x=St.exam(),{cols,ex}=sheetRows(x,cls);
 const ri=head.findIndex(h=>/^(roll|rollno|রোল|রোলনং|classroll)$/.test(nz(h)));if(ri<0)return U.say(t('mk_up_noroll'));
 const map=[],unknown=[];head.forEach((h,j)=>{if(j===ri||!h||/^(name|নাম|sl|#)$/.test(nz(h)))return;const c=cols.find(v=>nz(v.h)===nz(h))||cols.find(v=>v.k==='m'&&v.p.code&&nz(h)===nz(v.p.code))||cols.find(v=>v.k==='m'&&nz(h)===nz(v.p.name));if(c)map.push([j,c]);else unknown.push(h)});
 const byRoll=new Map();ex.forEach(s=>{const k=dg(s.roll);if(!byRoll.has(k))byRoll.set(k,[]);byRoll.get(k).push(s)});let n=0;const miss=[];
 const ni=head.findIndex(h=>/^(name|nameofexaminee|studentname|নাম)$/.test(nz(h))),nn=v=>String(v||'').trim().toLowerCase();
 St.update(v=>{v.marks=v.marks||{};sh.rows.slice(1).forEach(r=>{const roll=dg(r[ri]);if(!roll)return;const cand=byRoll.get(roll);if(!cand){miss.push(roll);return}const s=cand.length>1&&ni>=0?(cand.find(c=>nn(c.name)===nn(r[ni]))||cand[0]):cand[0];let any=false;
   map.forEach(([j,c])=>{if(!rowOf(v,s,c.p.key))return;const val=dg(r[j]);if(val==='-')return;v.marks[s.id]=v.marks[s.id]||{};v.marks[s.id][c.p.key]=v.marks[s.id][c.p.key]||{};v.marks[s.id][c.p.key][c.k]=val;any=true});if(any)n++})});
 U.say(t('mk_up_done',{n,r:miss.length?miss.slice(0,8).join(', '):'0',c:unknown.length?unknown.slice(0,5).join(', '):'0'}));
}
/* ---------- step 14: results ---------- */
let rcls='';
function resOut(x){
 const R=D.results(x);if(!R.any)return `<div class="es-card"><div class="es-empty"><p>${t('rs_need')}</p></div></div>`;
 const cl=[...new Set(R.rows.map(r=>r.s.cls||''))];if(rcls&&!cl.includes(rcls))rcls='';
 const rows=R.rows.filter(r=>!rcls||(r.s.cls||'')===rcls),ap=rows.filter(r=>r.sat),ps=ap.filter(r=>r.pass);
 const sorted=rows.slice().sort((a,b)=>(a.pos||1e9)-(b.pos||1e9)||((parseFloat(a.s.roll)||0)-(parseFloat(b.s.roll)||0)));
 return `<div class="es-stats es-stats5"><div class="es-stat"><small>${t('rs_sum_ex')}</small><b>${rows.length}</b></div><div class="es-stat"><small>${t('rs_sum_ap')}</small><b>${ap.length}</b></div><div class="es-stat"><small>${t('rs_sum_pass')}</small><b>${ps.length}</b></div><div class="es-stat"><small>${t('rs_sum_fail')}</small><b>${ap.length-ps.length}</b></div><div class="es-stat"><small>${t('rs_sum_rate')}</small><b>${ap.length?fmt(ps.length/ap.length*100):0}%</b></div></div>
  <div class="es-card">${cl.length>1?`<div class="es-grid3"><div><label class="es-l" for="es-rs-cls" style="margin-top:0">${t('rs_class')}</label><select class="es-in" id="es-rs-cls"><option value="">${t('stu_all')}</option>${cl.map(c=>`<option value="${esc(c)}" ${rcls===c?'selected':''}>${esc(D.clsLabel(c))}</option>`).join('')}</select></div></div><div style="height:14px"></div>`:''}
  <div class="es-tw"><table class="es-t es-ro"><thead><tr><th>${t('rs_c_pos')}</th><th>${t('c_students_roll')}</th><th>${t('c_students_name')}</th><th>${t('rs_class')}</th><th>${t('rs_c_total')}</th><th>${t('rs_c_pct')}</th>${R.g.gpa?`<th>${t('rs_c_gpa')}</th>`:''}<th>${t('rs_c_grade')}</th><th>${t('rs_c_res')}</th><th>${t('rs_c_failed')}</th></tr></thead><tbody>
  ${sorted.map(r=>`<tr><td class="es-dc">${r.pos||''}</td><td>${esc(r.s.roll||'')}</td><td>${esc(r.s.name)}</td><td>${esc(r.s.cls||'')}</td><td>${r.sat?fmt(r.total)+' / '+r.full:''}</td><td>${r.sat?fmt(r.pct):''}</td>${R.g.gpa?`<td>${r.sat?(r.pass?r.gpa.toFixed(2):'—'):''}</td>`:''}<td>${r.sat?esc(r.grade):''}</td><td><span class="es-chip ${!r.sat?'':r.pass?'ok':'bad'}">${!r.sat?t('rs_nosit'):r.pass?t('rs_passed'):t('rs_failed')}</span></td><td>${r.sat&&r.failed.length?esc(r.failed.map(v=>v.code||v.name).join(', ')):''}</td></tr>`).join('')}
  </tbody></table></div></div>`;
}
function results(){
 const x=St.exam(),g=grading(x),chk=(k,lab)=>`<label class="es-check"><input type="checkbox" data-es-gc="${k}" ${g[k]?'checked':''}><span>${lab}</span></label>`;
 return `<div class="es-card es-noprint"><h3>${t('rs_set')}</h3><div class="es-grid3"><div><label class="es-l" for="es-rs-preset">${t('rs_preset')}</label><select class="es-in" id="es-rs-preset">${Object.keys(PRESETS).map(k=>`<option value="${k}" ${g.preset===k?'selected':''}>${t('rs_p_'+k)}</option>`).join('')}</select></div>
    <div><label class="es-l" for="es-rs-pass">${t('rs_pass')}</label><input class="es-in" id="es-rs-pass" inputmode="decimal" data-es-gf="passPct" value="${esc(g.passPct)}" autocomplete="off"></div></div>
   <div class="es-checks" style="margin-top:14px">${chk('gpa',t('rs_gpa'))}${chk('optRule',t('rs_opt'))}${chk('partsPass',t('rs_parts'))}${chk('roundUp',t('rs_round'))}</div>
   <label class="es-l">${t('rs_bands')}</label><div class="es-tw" style="max-width:520px"><table class="es-t"><thead><tr><th>${t('rs_b_min')}</th><th>${t('rs_b_grade')}</th><th>${t('rs_b_point')}</th><th></th></tr></thead><tbody>
    ${g.bands.map((b,i)=>`<tr>${[0,1,2].map(j=>`<td><input class="es-c es-num" data-es-band="${i}:${j}" value="${esc(b[j])}" aria-label="${esc(t(['rs_b_min','rs_b_grade','rs_b_point'][j]))} ${i+1}" autocomplete="off"></td>`).join('')}<td><button type="button" class="es-x" data-es="band-del" data-es-v="${i}" aria-label="${esc(t('row_del'))} ${i+1}">✕</button></td></tr>`).join('')}</tbody></table></div>
   <div class="es-row"><button type="button" class="es-btn es-green" data-es="band-add">+ ${t('rs_b_add')}</button><button type="button" class="es-btn es-slate" data-es="rs-reset">${t('rs_reset')}</button></div><p class="es-mute es-small">${t('rs_note')}</p></div>
  <div id="es-rs-out">${resOut(x)}</div>`;
}
const own=x=>{if(!x.grading||!x.grading.bands)x.grading=grading(x);return x.grading};
const reRes=()=>U.afterPointer(()=>{const o=U.root().querySelector('#es-rs-out');if(o)o.innerHTML=resOut(St.exam())});
const H={
 click(act,b){
  const x=St.exam();
  if(act==='mk-dl'){const p=paperList(x).find(v=>v.key===cur);return p&&download(x,p.cls)}
  if(act==='mk-up'){const i=U.root().querySelector('#es-mk-input');if(i){i.value='';i.click()}return}
  if(act==='mk-clear')return U.ask({title:t('mk_clear'),body:t('mk_clear_b'),yes:t('mk_clear'),cls:'es-red'},()=>St.update(v=>{Object.values(v.marks||{}).forEach(m=>{delete m[cur]})}));
  if(act==='band-add'){St.update(v=>{own(v).bands.push(['','',''])});return}
  if(act==='band-del'){St.update(v=>{own(v).bands.splice(+b.dataset.esV,1)});return}
  if(act==='rs-reset'){St.update(v=>{const p=own(v).preset;v.grading=JSON.parse(JSON.stringify(PRESETS[p]||PRESETS.gpa5))});return}
 },
 input(el){
  const d=el.dataset||{};
  if(d.esMk){const [sid,k]=d.esMk.split('|'),val=dg(el.value).toUpperCase();
   U.silent(x=>{x.marks=x.marks||{};x.marks[sid]=x.marks[sid]||{};x.marks[sid][cur]=x.marks[sid][cur]||{};x.marks[sid][cur][k]=val});
   const x=St.exam(),s=x.students.find(v=>v.id===sid),row=s&&rowOf(x,s,cur),c=cellVal(val);
   el.classList.toggle('es-bad',!!(c.bad||(row&&c.n!==undefined&&maxOf(row,k)>0&&c.n>maxOf(row,k))));
   const tc=U.root().querySelector('[data-es-tot="'+sid+'"]');if(tc&&s)tc.innerHTML=totalCell(x,s,cur);return}
  if(d.esGf){U.silent(x=>{own(x)[d.esGf]=dg(el.value)});reRes();return}
  if(d.esBand){const [i,j]=d.esBand.split(':');U.silent(x=>{own(x).bands[+i][+j]=+j===1?el.value.trim():dg(el.value)});reRes();return}
 },
 change(el){
  const d=el.dataset||{};
  if(el.id==='es-mk-paper'){cur=el.value;return U.render()}
  if(el.id==='es-mk-input'&&el.files&&el.files[0]){const p=paperList(St.exam()).find(v=>v.key===cur);return upload(el.files[0],p?p.cls:'')}
  if(d.esMk){const x=St.exam(),pr=progress(x),p=paperList(x).find(v=>v.key===cur),list=p?takers(x,p):[],done=list.filter(s=>{const m=((x.marks||{})[s.id]||{})[cur]||{};return Object.values(m).some(v=>v!=='')}).length;
   U.afterPointer(()=>{const o=U.root().querySelector('#es-mk-prog');if(o)o.innerHTML=t('mk_progress',{a:done,n:list.length})+'<br>'+t('mk_all',{a:pr.a,n:pr.n})});return}
  if(el.id==='es-rs-preset'){const k=el.value;St.update(x=>{x.grading=JSON.parse(JSON.stringify(PRESETS[k]))});return}
  if(d.esGc){const on=el.checked;U.silent(x=>{own(x)[d.esGc]=on});reRes();return}
  if(el.id==='es-rs-cls'){rcls=el.value;reRes();return}
 },
 key(e){
  const el=e.target;if(!el.dataset||!el.dataset.esMk)return;
  if(e.key==='Enter'||e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const r=+el.dataset.esR+(e.key==='ArrowUp'?-1:1),n=U.root().querySelector('.es-mki[data-es-r="'+r+'"][data-es-j="'+el.dataset.esJ+'"]');if(n){n.focus();n.select()}}
 }
};
window.ESSteps.marks=Object.assign({render:marks},H);
window.ESSteps.results=Object.assign({render:results},H);
})();
