/* Exam Session module: the ONLY place that reads and writes exam data.
   Permanent copy = the downloaded exam file. Temporary copy = sessionStorage (this tab only).
   A cloud save can be plugged in here later without changing the steps. */
(function(){
const KEY='es_session_v1',FORMAT='iatc-exam-session',FORMAT_VERSION=1;
/* id, group, piece in which the step is built */
const STEPS=[
 ['institution','setup',2],['classes','setup',2],['subjects','setup',2],['teachers','setup',2],
 ['examsetup','before',3],['routine','before',3],['students','before',4],['seatplan','before',6],
 ['duty','before',6],['admit','before',5],['attendance','before',6],['papers','before',6],
 ['marks','after',7],['results','after',7],['documents','after',8],['close','after',8]
].map(([id,group,piece],i)=>({id,group,piece,no:i+1}));

let cur=null,tempOk=true;
const subs=new Set();
const notify=()=>subs.forEach(f=>{try{f()}catch(e){}});

function blank(){
 return {format:FORMAT,formatVersion:FORMAT_VERSION,
  meta:{id:'es-'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),createdAt:new Date().toISOString(),savedAt:'',saveCount:0},
  settings:{lang:'en'},
  institution:{type:'',name:'',address:'',code:'',headTitle:'',head:'',controller:'',logo:''},
  classes:[],groups:[],sections:[],subjects:[],teachers:[],grading:null,
  exam:{name:'',year:'',session:'',startDate:'',offDays:[],shifts:[]},
  routine:[],students:[],halls:[],seatPlan:[],duties:[],
  admit:{design:''},marks:{},results:{design:''},
  steps:{},columnMaps:{}};
}
/* Fill any key a file lacks, so older files keep opening after the format grows. */
function withDefaults(x){
 const b=blank();
 for(const k in b){
  if(x[k]===undefined||x[k]===null){if(k!=='grading')x[k]=b[k]}
  else if(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&typeof x[k]==='object'&&!Array.isArray(x[k])){for(const j in b[k])if(x[k][j]===undefined)x[k][j]=b[k][j]}
 }
 return x;
}
function persist(){
 try{if(cur)sessionStorage.setItem(KEY,JSON.stringify(cur));else sessionStorage.removeItem(KEY);tempOk=true}
 catch(e){tempOk=false}
}
function restore(){
 try{const s=sessionStorage.getItem(KEY);if(!s)return;const o=JSON.parse(s);
  if(o&&o.exam&&o.exam.format===FORMAT){o.exam=withDefaults(o.exam);cur=o}}catch(e){}
}
function clean(s){return String(s||'').replace(/[\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim().replace(/ /g,'_').slice(0,60)}
function fileName(x){
 const p=n=>String(n).padStart(2,'0'),d=new Date();
 const parts=[clean(x.institution.name)||'Institution',clean(x.exam.name)||'Exam'];
 if(clean(x.exam.year))parts.push(clean(x.exam.year));
 return parts.join('_')+'_v'+p(x.meta.saveCount)+'_'+d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'.exam.json';
}

window.ESStore={
 STEPS,FORMAT,FORMAT_VERSION,
 subscribe(f){subs.add(f);return()=>subs.delete(f)},
 has(){return !!cur},
 exam(){return cur?cur.exam:null},
 state(){return cur?{dirty:cur.dirty,step:cur.step,fileName:cur.fileName,tempOk}:{dirty:false,step:'',fileName:'',tempOk}},
 create(f){const x=blank();x.institution.name=f.institution||'';x.exam.name=f.exam||'';x.exam.year=f.year||'';x.settings.lang=f.lang||'en';
  cur={exam:x,dirty:true,step:'overview',fileName:''};persist();notify()},
 /* returns '' on success, or an error key for ESI18N */
 openText(text,name){
  let x;try{x=JSON.parse(text)}catch(e){return 'err_json'}
  if(!x||typeof x!=='object'||x.format!==FORMAT)return 'err_format';
  if(+x.formatVersion>FORMAT_VERSION)return 'err_newer';
  cur={exam:withDefaults(x),dirty:false,step:'overview',fileName:name||''};persist();notify();return '';
 },
 update(fn){if(!cur)return;fn(cur.exam);cur.dirty=true;persist();notify()},
 setStep(id){if(!cur)return;cur.step=id;persist();notify()},
 stepStatus(id){return cur&&cur.exam.steps[id]||'todo'},
 doneCount(){return cur?STEPS.filter(s=>cur.exam.steps[s.id]==='done').length:0},
 /* builds the file and returns {name,text}; the UI triggers the download */
 buildFile(){
  if(!cur)return null;const x=cur.exam;
  x.meta.saveCount=(+x.meta.saveCount||0)+1;x.meta.savedAt=new Date().toISOString();
  const name=fileName(x),text=JSON.stringify(x,null,1);
  cur.dirty=false;cur.fileName=name;persist();notify();return {name,text};
 },
 close(){cur=null;persist();notify()}
};
restore();
})();
