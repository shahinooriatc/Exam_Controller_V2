(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const NAV=[
 {id:'home',t:'Home'},
 {id:'admit',t:'Admit Card',on:true},
 {id:'reg',t:'Registration Card'},
 {id:'routine',t:'Routine'},
 {id:'subjects',t:'Subjects',on:true},
 {id:'seat',t:'Seat Plan'},
 {id:'duty',t:'Duty Roster'},
 {id:'attend',t:'Attendance'},
 {id:'marks',t:'Marksheet',on:true}];
const TILES=[
 {id:'admit',t:'Admit Card',d:'Board-style A4 admit cards with photo and QR',i:'🎫',c:'b-green',on:true},
 {id:'reg',t:'Registration Card',d:'Student registration cards',i:'🪪',c:'b-blue'},
 {id:'routine',t:'Routine',d:'Exam dates, times and subjects',i:'📅',c:'b-purple',on:true},
 {id:'subjects',t:'Subjects',d:'Subjects, full marks, pass marks, practical and teacher',i:'📚',c:'b-teal',on:true},
 {id:'seat',t:'Seat Plan',d:'Hall and bench arrangement',i:'💺',c:'b-orange'},
 {id:'duty',t:'Duty Roster',d:'Teacher hall duty list',i:'👩‍🏫',c:'b-teal'},
 {id:'attend',t:'Attendance Sheet',d:'Printable hall attendance sheets',i:'📝',c:'b-red'},
 {id:'marks',t:'Marksheet',d:'Tabulation, merit list, fail list and board-style marksheets',i:'🏆',c:'b-navy',on:true},
 {id:'es',t:'Exam Session',d:'Run a full exam for any institution, from setup to marksheets',i:'🧭',c:'es-tile',on:true}];
const INST_FIELDS=[['name_en','Institute name (English)'],['address','Address (English)'],['code','Institute code'],['center','Center code and name (blank = same as institute)'],['exam','Exam name (English)'],['year','Exam year'],['curr','Curriculum code'],['principal','Principal name'],['controller','Exam controller name'],['session','Session (used when the sheet has no Session column)'],['cls','Class for all students: 11 = 1st year, 12 = 2nd year (used when the sheet has no Class column)']];
const DEF_INST={name_en:'Imran Ahmad Technical College',address:'Companigonj, Sylhet',code:'61108',center:'',exam:'Pre-Selection Examination',year:'2026',session:'2026-27',cls:'11',curr:'44',principal:'Md. Kamal Uddin',controller:'Shahinoor Alam'};
const F0={q:'',gender:'',cls:'',trade:'',village:'',exam:'',type:'',check:''};
const S={view:'login',fname:'',sheets:[],pick:new Set(),headers:[],rows:[],cols:new Set(),sel:new Set(),photos:new Map(),f:Object.assign({},F0),err:'',show:false,
 inst:Object.assign({},DEF_INST,Object.fromEntries(Object.entries(JSON.parse(LS.get('iatc_inst2','{}'))).filter(([k,v])=>v!=='')))};

async function hash(p){
  const s='iatc|'+p;
  try{if(crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}}catch(e){}
  let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}
  return 'f'+(h1>>>0).toString(16)+(h2>>>0).toString(16);
}
const STEPS=['Upload','Columns','Students','Cards'];
const stepOf={upload:0,cols:1,preview:1,pick:2,admit:3};
function stepper(){
  const n=stepOf[S.view];if(n===undefined)return'';
  return `<div class="stepper noprint">${STEPS.map((t,i)=>`<div class="st ${i<n?'done':i===n?'now':''}"><i>${i<n?'✓':i+1}</i><span>${t}</span></div>`).join('<b></b>')}</div>`;
}
function shell(inner,foot){
  let nav='';
  if(S.view!=='login'){
    const adm=['upload','cols','preview','pick','admit'].includes(S.view);
    nav=`<nav class="nav noprint"><div class="brand"><img src="assets/logo_A_circular.png" alt=""><span>IATC <b>Exam Controller</b></span></div>
    <div class="menu">${NAV.map(n=>{const act=n.id==='home'?S.view==='home':(n.id==='admit'&&adm);
      return n.id==='home'||n.on?`<button class="mi ${act?'act':''}" data-nav="${n.id}">${n.t}</button>`:`<span class="mi off" title="Coming soon">${n.t}<em>Soon</em></span>`}).join('')}</div>
    <button class="btn b-slate sm" data-act="logout">Logout</button></nav>`;
  }
  $('#app').innerHTML=nav+(S.view==='login'?inner:`<main>${stepper()}${inner}</main>`)+(foot||'');
}
function strength(p){let s=0;if(p.length>=4)s++;if(p.length>=8)s++;if(/[A-Z]/.test(p)&&/[a-z]/.test(p))s++;if(/\d/.test(p)&&/[^A-Za-z0-9]/.test(p))s++;return s}
function login(){
  const first=!LS.get('iatc_pw','');
  const eye='<button type="button" class="eye" data-act="eye" title="Show / hide">👁</button>';
  shell(`<div class="auth"><aside class="side"><div class="sc"><img src="assets/logo_A_circular.png" alt=""><h1>Imran Ahmad<br>Technical College</h1><p>Exam &amp; Student Document Management</p>
   <ul><li>Admit cards in minutes</li><li>Works fully offline</li><li>Your data stays on this computer</li></ul></div></aside>
   <section class="panel"><div class="box"><div class="hi">${first?'Create your admin password':'Welcome back'}</div><p class="sub">${first?'You will use this password every time you open the app.':'Sign in to continue to your dashboard.'}</p>
   <label class="f">Password</label><div class="pw"><input type="${S.show?'text':'password'}" id="pw" placeholder="${first?'Choose a password':'Enter your password'}" autofocus>${eye}</div>
   ${first?`<div class="meter"><i id="mt"></i></div><small id="mtx" class="sub">Use at least 4 characters. Longer is stronger.</small><label class="f">Confirm password</label><div class="pw"><input type="${S.show?'text':'password'}" id="pw2" placeholder="Type it again"></div>`:''}
   <p class="err" id="err">${esc(S.err)}</p>
   <button class="btn b-navy xl" style="width:100%" data-act="${first?'setpw':'login'}">${first?'Create Password':'Sign In'}</button>
   <p class="fine">Offline app &middot; no internet needed</p></div></section></div>`);
}
function home(){
  shell(`<div class="hero"><div><h2>Welcome back, Admin</h2><p>Choose what you want to create today.</p></div><img src="assets/logo_A_circular.png" alt=""></div>
  <div class="tiles">${TILES.map(t=>`<button class="tile ${t.c} ${t.on?'':'off'}" ${t.on?`data-nav="${t.id}"`:'disabled'}><span class="ti">${t.i}</span><b>${t.t}</b><small>${t.d}</small>${t.on?'':'<em>Coming soon</em>'}</button>`).join('')}</div>`);
}
function upload(){
  const multi=S.sheets.length>1;
  shell(`<div class="card up"><div class="upi">📂</div><h2>Upload student data</h2><p class="sub">Excel (.xlsx) or CSV file. It stays on this computer and is never saved.</p>
  <label class="btn b-green xl bigbtn" id="drop"><input type="file" id="file" accept=".xlsx,.csv" hidden>Choose File</label>
  <p class="sub">or drag and drop your file here</p><p class="err" id="err">${esc(S.err)}</p></div>
  ${S.fname?`<div class="card"><div class="row"><b>📄 ${esc(S.fname)}</b></div>${multi?`<p class="sub" style="margin:6px 0 4px">Tick the sheets you want to use:</p>`:''}
   ${S.sheets.map((s,i)=>`<label class="row sheet"><input type="checkbox" data-sheet="${i}" ${S.pick.has(i)?'checked':''}> <span>${esc(s.name)}</span> <span class="tag">${s.table.rows.length} students &middot; ${s.table.headers.length} columns</span></label>`).join('')}
   <div class="row" style="margin-top:14px"><button class="btn b-blue xl" data-act="tocols" ${S.pick.size?'':'disabled'}>Continue</button><button class="btn b-red xl" data-act="clear">Remove file</button></div></div>`:''}`);
  const dz=document.body,fi=$('#file');
  fi.onchange=()=>load(fi.files[0]);
  window.ondragover=e=>e.preventDefault();window.ondrop=e=>{e.preventDefault();if(S.view==='upload'&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])};
}
function canon(h){const t=String(h||'').trim();
  const R=[[/^roll no|^roll$|^ক্লাস রোল/i,'roll'],[/^name of (the )?examinee|^name \(english\)/i,'name_en'],[/^father'?s? name|^father \(english\)/i,'father_en'],[/^mother'?s? name|^mother \(english\)/i,'mother_en'],[/^date of birth|^জন্ম তারিখ/i,'dob'],[/^registration no/i,'board_reg_no'],[/^session$/i,'session'],[/^type$/i,'student_type'],[/^trade$|^ট্রেড \(কোড/i,'trade'],[/^নাম \(বাংলা\)/,'name_bn']];
  for(const [re,k] of R)if(re.test(t))return k;return t}
async function load(f){
  if(!f)return;S.err='';
  try{
    const sh=await XL.readFile(f);
    S.sheets=sh.map(s=>({name:s.name,table:XL.toTable(s.rows)})).filter(s=>s.table.headers.length);
    S.sheets.forEach(s=>{s.table.headers=s.table.headers.map(canon)});
    if(!S.sheets.length)throw new Error('No data found in this file');
    S.fname=f.name;const rs=S.sheets.map((x,i)=>x.table.headers.includes('roll')?i:-1).filter(i=>i>=0);S.pick=new Set(rs.length?rs:S.sheets.map((_,i)=>i));
  }catch(e){S.err=e.message||String(e);S.sheets=[];S.fname=''}
  upload();
}
function merge(){
  const headers=[];
  for(const i of S.pick)for(const h of S.sheets[i].table.headers)if(h&&!headers.includes(h))headers.push(h);
  const rows=[];
  for(const i of S.pick){const t=S.sheets[i].table;const idx=headers.map(h=>t.headers.indexOf(h));
    for(const r of t.rows)rows.push(idx.map(k=>k<0?'':r[k]))}
  S.headers=headers;S.rows=rows;
  S.cols=new Set(headers.map((_,j)=>j).filter(j=>rows.some(r=>r[j]!=='')));
}
function cols(){
  const n=S.rows.length;
  const stat=S.headers.map((h,j)=>{let c=0,sm='';for(const r of S.rows){if(r[j]!==''){c++;if(!sm)sm=r[j]}}return{c,sm}});
  shell(`<div class="top"><button class="btn b-slate lg" data-act="toupload">‹ Back</button><div><h2>Choose columns</h2><p class="sub">${n} students, ${S.headers.length} columns. Untick the columns you do not need.</p></div></div>
  <div class="card"><b>Institute details</b><div class="two">${INST_FIELDS.map(([k,l])=>`<div><label class="f">${l}</label><input type="text" data-inst="${k}" value="${esc(S.inst[k]||'')}"></div>`).join('')}</div></div>
  <div class="card"><div class="row" style="margin-bottom:10px"><button class="btn b-teal" data-act="all">Select all</button><button class="btn b-orange" data-act="none">Deselect all</button><button class="btn b-purple" data-act="filled">Filled columns only</button></div>
  <div class="scroll"><table><tr><th></th><th>Column</th><th>Filled</th><th>Sample</th></tr>${S.headers.map((h,j)=>`<tr data-c="${j}"><td><input type="checkbox" data-col="${j}" ${S.cols.has(j)?'checked':''}></td><td><b>${esc(h)}</b></td><td><div class="bar2"><i style="width:${n?Math.round(stat[j].c*100/n):0}%"></i></div><span class="tag">${stat[j].c}/${n}</span></td><td class="sample">${esc(stat[j].sm)}</td></tr>`).join('')}</table></div></div>`,
  `<div class="foot noprint"><span id="cnt">${S.cols.size} columns selected</span><button class="btn b-blue xl" data-act="preview">Review</button></div>`);
}
function preview(){
  const js=[...S.cols].sort((a,b)=>a-b);
  shell(`<div class="top"><button class="btn b-slate lg" data-act="tocols">‹ Back</button><div><h2>Review selected data</h2><p class="sub">First 5 students &middot; ${js.length} columns &middot; ${S.rows.length} students in total.</p></div></div>
  <div class="card"><div class="scroll"><table><tr>${js.map(j=>`<th>${esc(S.headers[j])}</th>`).join('')}</tr>${S.rows.slice(0,5).map(r=>`<tr>${js.map(j=>`<td>${esc(r[j])}</td>`).join('')}</tr>`).join('')}</table></div></div>
  <div class="card"><b>${esc(S.inst.name_en)}</b><br><span class="sub">${esc(S.inst.address)} &middot; Code ${esc(S.inst.code)}<br>${esc(S.inst.exam)} ${esc(S.inst.year)}</span></div>`,
  `<div class="foot noprint"><span></span><button class="btn b-green xl" data-act="topick">Next: Choose Students</button></div>`);
}
function H(n){return S.headers.indexOf(n)}
function val(r,n){const j=H(n);const v=j<0||!S.cols.has(j)?'':(r[j]||'');return n==='class'&&!v?String(S.inst.cls||''):v}
const gOf=r=>{const g=(val(r,'gender')||'').trim().toLowerCase();return g.startsWith('m')||g.startsWith('ছ')?'M':g.startsWith('f')||g.startsWith('ম')?'F':''};
const CLS={'11':'1st Year','12':'2nd Year'};
function pickInit(){
  S.sel=new Set();
  S.rows.forEach((r,i)=>{if(val(r,'exam_status').toLowerCase()!=='no'&&(val(r,'name_en')||val(r,'father_en')||val(r,'mother_en')))S.sel.add(i)});
  S.f=Object.assign({},F0);
}
function visible(){
  const f=S.f,q=f.q.trim().toLowerCase();
  return S.rows.map((r,i)=>({r,i})).filter(({r})=>{
    if(f.gender&&gOf(r)!==f.gender)return false;
    if(f.cls&&val(r,'class')!==f.cls)return false;
    if(f.trade&&SUBJ.tradeKey(val(r,'trade'))!==f.trade)return false;
    if(f.village&&val(r,'village')!==f.village)return false;
    if(f.exam){const e=val(r,'exam_status').toLowerCase();if(f.exam==='blank'?e!=='':e!==f.exam)return false}
    if(f.type){const t=val(r,'student_type').toLowerCase();if(f.type==='blank'?t!=='':t!==f.type)return false}
    if(f.check==='incomplete'){const m=missingOf(r);if(!m.crit.length&&!m.soft.length)return false}
    if(f.check==='nophoto'&&photoUrl(r))return false;
    if(q&&!(val(r,'roll')+' '+val(r,'name_bn')+' '+val(r,'name_en')+' '+val(r,'village')).toLowerCase().includes(q))return false;
    return true;
  });
}
function counts(){let m=0,f=0;S.rows.forEach(r=>{const g=gOf(r);if(g==='M')m++;else if(g==='F')f++});return{m,f}}
function pickTable(){
  const v=visible(),c=counts();
  const body=v.map(({r,i})=>{const tk=SUBJ.tradeKey(val(r,'trade')),g=gOf(r);
    return `<tr data-i="${i}" class="${S.sel.has(i)?'on':''}"><td><input type="checkbox" data-sel="${i}" ${S.sel.has(i)?'checked':''}></td><td><b>${esc(val(r,'roll'))}</b></td><td>${esc(val(r,'name_bn')||val(r,'name_en'))}</td><td>${esc(CLS[val(r,'class')]||val(r,'class'))}</td><td>${g==='M'?'Male':g==='F'?'Female':''}</td><td>${tk?esc(SUBJ.tradeLabel[tk][1]):'<span class="warn">No trade</span>'}</td><td>${esc(val(r,'village'))}</td><td>${val(r,'name_en')?'':'<span class="warn">No English name</span> '}${val(r,'exam_status')===''?'<span class="tag">Exam: not set</span>':''}</td></tr>`}).join('');
  $('#ptable').innerHTML=`<table><tr><th></th><th>Roll</th><th>Name</th><th>Class</th><th>Gender</th><th>Trade</th><th>Village</th><th>Notes</th></tr>${body||'<tr><td colspan="8" class="sub" style="padding:24px;text-align:center">No students match these filters.</td></tr>'}</table>`;
  infoLine(v.length);
}
function infoLine(n){
  const c=counts();
  if(n===undefined)n=visible().length;
  $('#info').innerHTML=`Showing <b>${n}</b> of ${S.rows.length} &nbsp;&middot;&nbsp; Selected <b>${S.sel.size}</b> &nbsp;&middot;&nbsp; Male ${c.m} &middot; Female ${c.f}`;
  $('#cnt').textContent=S.sel.size+' students selected';
}
function opt(v,l,cur){return `<option value="${esc(v)}" ${cur===v?'selected':''}>${esc(l)}</option>`}
function pick(){
  const f=S.f,c=counts();
  const classes=[...new Set(S.rows.map(r=>val(r,'class')).filter(Boolean))].sort();
  const vill={};S.rows.forEach(r=>{const v=val(r,'village');if(v)vill[v]=(vill[v]||0)+1});
  shell(`<div class="top"><button class="btn b-slate lg" data-act="preview">‹ Back</button><div><h2>Choose students</h2><p class="sub">Only ticked students will get an admit card. Students with exam status "No" start unticked.</p></div></div>
  <div class="card"><div class="filters">
   <div><label class="f">Search</label><input type="text" data-f="q" placeholder="Roll, name or village" value="${esc(f.q)}"></div>
   <div><label class="f">Gender</label><select data-f="gender">${opt('','All',f.gender)}${opt('M','Male ('+c.m+')',f.gender)}${opt('F','Female ('+c.f+')',f.gender)}</select></div>
   <div><label class="f">Class</label><select data-f="cls">${opt('','All',f.cls)}${classes.map(x=>opt(x,CLS[x]||x,f.cls)).join('')}</select></div>
   <div><label class="f">Trade</label><select data-f="trade">${opt('','All',f.trade)}${Object.entries(SUBJ.tradeLabel).map(([k,v])=>opt(k,v[1],f.trade)).join('')}</select></div>
   <div><label class="f">Village</label><select data-f="village">${opt('','All villages',f.village)}${Object.keys(vill).sort().map(k=>opt(k,k+' ('+vill[k]+')',f.village)).join('')}</select></div>
   <div><label class="f">Exam status</label><select data-f="exam">${opt('','All',f.exam)}${opt('yes','Yes',f.exam)}${opt('no','No',f.exam)}${opt('blank','Not set',f.exam)}</select></div>
   <div><label class="f">Student type</label><select data-f="type">${opt('','All',f.type)}${opt('regular','Regular',f.type)}${opt('irregular','Irregular',f.type)}${opt('blank','Not set',f.type)}</select></div>
   <div><label class="f">Data check</label><select data-f="check">${opt('','All',f.check)}${opt('incomplete','Incomplete info',f.check)}${opt('nophoto','Missing photo',f.check)}</select></div>
  </div>
  <div class="row" style="margin:14px 0 6px"><button class="btn b-green" data-act="selvis">Select shown</button><button class="btn b-orange" data-act="unselvis">Deselect shown</button><button class="btn b-teal" data-act="selall">Select all</button><button class="btn b-red" data-act="unselall">Deselect all</button><button class="btn b-purple" data-act="invert">Invert</button><button class="btn b-slate" data-act="resetf">Reset filters</button></div>
  <div class="row" style="margin:10px 0"><label class="btn b-blue" style="cursor:pointer">Choose Photo Folder<input type="file" id="photos" webkitdirectory multiple hidden></label><span class="tag" id="pcnt">${S.photos.size?Math.round(S.photos.size/2)+' photos found':'No photo folder selected: photo boxes stay empty'}</span></div>
  <p class="info" id="info"></p><div class="scroll" id="ptable"></div></div>`,
  `<div class="foot noprint"><span id="cnt"></span><button class="btn b-green xl" data-act="admit">Generate Admit Cards</button></div>`);
  pickTable();
}
function photoUrl(r){
  const f=(val(r,'photo_file')||val(r,'roll')+'.jpg').toLowerCase();
  if(S.photos.has(f))return S.photos.get(f);
  const base=f.replace(/\.[^.]+$/,'');
  return S.photos.get('@'+base)||'';
}

const DASH='----------';
function missingOf(r){
  const crit=[],soft=[];
  if(!val(r,'roll'))crit.push('roll');
  if(!val(r,'name_en'))crit.push('name');
  if(!SUBJ.tradeKey(val(r,'trade')))crit.push('trade');
  if(!val(r,'father_en'))soft.push("father's name");if(!val(r,'mother_en'))soft.push("mother's name");
  if(!val(r,'dob'))soft.push('DOB');
  return{crit,soft};
}
function fmtDob(d){
  d=String(d==null?'':d).trim().replace(/[\u09E6-\u09EF]/g,c=>c.charCodeAt(0)-0x09E6);
  if(/^\d{5}$/.test(d)){const t=new Date(Date.UTC(1899,11,30)+ +d*864e5),p=n=>String(n).padStart(2,'0');return `${p(t.getUTCDate())}/${p(t.getUTCMonth()+1)}/${t.getUTCFullYear()}`}
  let m=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(d);if(m)return `${m[3].padStart(2,'0')}/${m[2].padStart(2,'0')}/${m[1]}`;
  m=/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/.exec(d);if(m)return `${m[1].padStart(2,'0')}/${m[2].padStart(2,'0')}/${m[3]}`;
  return d}
function today(){const d=new Date(),p=n=>String(n).padStart(2,'0');return `${p(d.getDate())}-${p(d.getMonth()+1)}-${d.getFullYear()}`}
function card(r){
  const I=S.inst,cls=val(r,'class'),yr=cls==='12'?'2nd Year':cls==='11'?'1st Year':'';
  const tk=SUBJ.tradeKey(val(r,'trade')),subs=SUBJ.list(cls,val(r,'trade'));
  const up=v=>esc((v||'').toUpperCase());
  const roll=val(r,'roll');
  const serial=roll?`${I.code}${String(I.year).slice(-2)}${roll}`:'';
  const qrText=['IATC',I.code,roll,(val(r,'name_en')||'').toUpperCase(),cls,val(r,'session')].join('|');
  const ph=photoUrl(r);
  const line=(l,v)=>`<div class="ln"><span class="lb">${l}</span><span class="cl">:</span><span class="vl">${v}</span></div>`;
  const box=(l,v,c)=>`<div class="bx ${c}"><span class="lb">${l} :</span><span class="vb">${esc(v)}</span></div>`;
  const inst=`${esc(I.code)} ${esc(I.name_en)}`;
  return `<section class="a4${window.__paper?' paper':''}" data-name="AdmitCard_${esc(roll||'')}_${esc((val(r,'name_en')||'').trim().replace(/\s+/g,'_'))}"><div class="meta"><span>Print Date: ${today()}</span><span>${serial?'Serial No: '+esc(serial):''}</span></div>
  <div class="hd"><img src="assets/logo_A_circular.png" alt=""><div class="t"><div class="n1">${esc(I.name_en)}</div><div class="n2">HSC (Business Management and Technology) ${esc(I.exam)}, ${esc(I.year)}</div></div></div>
  <div class="yr">${yr?`<b>${yr}</b>`:''}${I.curr?`<b>Curriculum Code: ${esc(I.curr)}</b>`:''}</div>
  <div class="mid"><div class="qr">${QRLite.svg(qrText,110)}</div><div class="ac"><span>Admit Card</span></div><div class="ph">${ph?`<img src="${ph}" alt="">`:'Photo'}</div></div>
  <div class="fl">
   ${line('Center Code and Name',esc(I.center||'')||inst)}${line('Institute Code and Name',inst)}${line('Name of the Examinee',up(val(r,'name_en'))||DASH)}${line("Father's Name",up(val(r,'father_en'))||DASH)}${line("Mother's Name",up(val(r,'mother_en'))||DASH)}${line('Date of Birth',esc(fmtDob(val(r,'dob')))||'--/--/----')}
  </div>
  <div class="bxs">${box('Roll No',roll||DASH,'a')}${box('Reg No',esc(val(r,'board_reg_no'))||'\u00D7\u00D7\u00D7\u00D7\u00D7\u00D7\u00D7\u00D7\u00D7\u00D7','b')}${box('Type',val(r,'student_type')||'Regular','a')}${box('Session',val(r,'session')||I.session||'2026-27','b')}</div>
  <div class="fl">${line('Trade Code and Name',tk?`${SUBJ.tradeCode[tk]} ${esc(SUBJ.tradeLabel[tk][1])}`:(esc(val(r,'trade'))||DASH))}</div>
  <div class="sl">Subjects Code and Name:</div>
  <div class="sb">${subs.map(s=>`<div>${s.code} ${esc(s.en)}</div>`).join('')}</div>
  <div class="sig"><div><i class="gap"></i><p><b>${esc(I.principal)}</b><br>Signature and Seal of<br>Head of the Institute<br>Principal (Acting)<br>${esc(I.name_en)}<br>${esc(I.address)}</p></div>
  <div><i class="gap"></i><p><b>${esc(I.controller)}</b><br>Controller of Examinations<br>${esc(I.name_en)}</p></div></div>
  <div class="dr"><b>Directions:</b><ol><li>The examinee must bring the Registration Card along with the Admit Card in the examination hall.</li><li>The examinee must sign the attendance sheet for each subject, otherwise the examinee will be marked absent in that subject.</li><li>It is the responsibility of the examinee to be informed about the examination schedule.</li><li>Examinee must abide by the rules and instructions of the examination hall.</li></ol></div></section>`;
}

function warnBox(list){
  const crit=[],soft=[];
  list.forEach(r=>{const m=missingOf(r);const id=val(r,'roll')||'?';if(m.crit.length)crit.push(`${id} (${m.crit.join(', ')})`);else if(m.soft.length)soft.push(id)});
  const cut=a=>a.slice(0,12).join(', ')+(a.length>12?' ... and '+(a.length-12)+' more':'');
  let h='';
  if(crit.length)h+=`<div class="card alert red"><b>Essential data missing: ${crit.length} student${crit.length>1?'s':''}</b><br>${esc(cut(crit))}<br><span class="sub">Do not print cards without name, roll and trade. Fix the file and upload again.</span></div>`;
  if(soft.length)h+=`<div class="card alert amber"><b>Some data missing: ${soft.length} student${soft.length>1?'s':''}</b><br>${esc(cut(soft))}<br><span class="sub">Empty fields print as hyphens (----------, --/--/----); a missing Reg No prints as crosses.</span></div>`;
  if(!h)h='<div class="card alert ok"><b>All selected students have complete data</b></div>';
  return h;
}
function admit(){
  const list=[...S.sel].sort((a,b)=>a-b).map(i=>S.rows[i]);
  shell(`<div class="noprint"><div class="top"><button class="btn b-slate lg" data-act="topick">‹ Back</button><div><h2>Admit cards &middot; ${list.length} student${list.length===1?'':'s'}</h2><p class="sub">Format 1 &middot; A4, one card per page. In the print window choose Save as PDF or your printer, and set Margins to None.</p></div></div>${warnBox(list)}<button class="btn b-slate xl" data-act="paper">${window.__paper?'Paper: Textured (colour)':'Paper: Plain'}</button> <button class="btn b-green xl" data-act="print">Print / Save PDF</button></div><div class="pages">${list.map(card).join('')}</div>`);
}
function go(v){S.view=v;window.scrollTo(0,0);({login,home,upload,cols,preview,pick,admit})[v]()}
function navTo(id){
  LS.set('iatc_last',id);
  if(id==='home')return go('home');
  if(id==='admit')return go(S.rows.length&&S.cols.size?'pick':'upload');
  if(id==='subjects'){S.view='subjects';return window.IATCSubjectsUI.open({home:()=>go('home')})}
  if(id==='routine'){S.view='routine';return window.IATCRoutineUI.open({home:()=>go('home')})}
  if(id==='marks'){S.view='results';return window.IATCResultsUI.open({home:()=>go('home')})}
  if(id==='es'){S.view='es';return window.ExamSessionUI.open({home:()=>go('home')})}
}
function toggleRow(i,on){on?S.sel.add(i):S.sel.delete(i);const tr=document.querySelector(`tr[data-i="${i}"]`);if(tr){tr.classList.toggle('on',on);const cb=tr.querySelector('input');if(cb)cb.checked=on}
  infoLine()}
document.addEventListener('click',async e=>{
  const nv=e.target.closest('[data-nav]');if(nv){navTo(nv.dataset.nav);return}
  const tr=e.target.closest('tr[data-i]');
  if(tr&&!e.target.closest('a')){const i=+tr.dataset.i;if(e.target.tagName==='INPUT'){return}toggleRow(i,!S.sel.has(i));return}
  const trc=e.target.closest('tr[data-c]');
  if(trc&&!e.target.closest('[data-act]')&&e.target.tagName!=='INPUT'){const j=+trc.dataset.c;S.cols.has(j)?S.cols.delete(j):S.cols.add(j);const cb=trc.querySelector('input');cb.checked=S.cols.has(j);$('#cnt').textContent=S.cols.size+' columns selected';return}
  const a=e.target.closest('[data-act]');if(!a)return;const act=a.dataset.act;
  if(act==='eye'){S.show=!S.show;const p=$('#pw'),p2=$('#pw2');if(p)p.type=S.show?'text':'password';if(p2)p2.type=S.show?'text':'password';return}
  if(act==='setpw'){const p=$('#pw').value,p2=$('#pw2').value;if(p.length<4){S.err='Use at least 4 characters';return login()}if(p!==p2){S.err='The two passwords do not match';return login()}LS.set('iatc_pw',await hash(p));LS.set('iatc_in','1');S.err='';go('home')}
  else if(act==='login'){if(await hash($('#pw').value)===LS.get('iatc_pw','')){LS.set('iatc_in','1');LS.set('iatc_last','home');S.err='';go('home')}else{S.err='Incorrect password';login()}}
  else if(act==='logout'){LS.set('iatc_in','0');LS.set('iatc_last','home');S.sheets=[];S.fname='';S.rows=[];S.headers=[];S.cols=new Set();S.sel=new Set();S.err='';go('login')}
  else if(act==='clear'){S.sheets=[];S.fname='';S.rows=[];S.headers=[];S.cols=new Set();go('upload')}
  else if(act==='tocols'){if(S.view==='upload'){merge();if(['roll','name_en','father_en','mother_en','dob','trade'].every(h=>S.headers.includes(h))){pickInit();return go('pick')}}go('cols')}
  else if(act==='toupload')go('upload');
  else if(act==='all'){S.cols=new Set(S.headers.map((_,j)=>j));cols()}
  else if(act==='none'){S.cols=new Set();cols()}
  else if(act==='filled'){S.cols=new Set(S.headers.map((_,j)=>j).filter(j=>S.rows.some(r=>r[j]!=='')));cols()}
  else if(act==='preview')go('preview');
  else if(act==='topick'){if(S.view==='preview')pickInit();go('pick')}
  else if(act==='admit')go('admit');
  else if(act==='print')window.print();else if(act==='paper'){window.__paper=!window.__paper;document.querySelectorAll('.a4').forEach(x=>x.classList.toggle('paper',window.__paper));a.textContent=window.__paper?'Paper: Textured (colour)':'Paper: Plain'}
  else if(act==='selvis'){visible().forEach(({i})=>S.sel.add(i));pickTable()}
  else if(act==='unselvis'){visible().forEach(({i})=>S.sel.delete(i));pickTable()}
  else if(act==='selall'){S.rows.forEach((_,i)=>S.sel.add(i));pickTable()}
  else if(act==='unselall'){S.sel=new Set();pickTable()}
  else if(act==='invert'){S.rows.forEach((_,i)=>S.sel.has(i)?S.sel.delete(i):S.sel.add(i));pickTable()}
  else if(act==='resetf'){S.f=Object.assign({},F0);pick()}
});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.dataset.f!==undefined){S.f[t.dataset.f]=t.value;pickTable()}
  if(t.id==='pw'&&!LS.get('iatc_pw','')){const s=strength(t.value),m=$('#mt');if(m){m.style.width=(s*25)+'%';m.style.background=['#ef4444','#ef4444','#f59e0b','#22c55e','#16a34a'][s];$('#mtx').textContent=['Too short','Weak','Okay','Good','Strong'][s]}}
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.sheet!==undefined){const i=+t.dataset.sheet;t.checked?S.pick.add(i):S.pick.delete(i);upload()}
  if(t.dataset.col!==undefined){const j=+t.dataset.col;t.checked?S.cols.add(j):S.cols.delete(j);$('#cnt').textContent=S.cols.size+' columns selected'}
  if(t.dataset.sel!==undefined){toggleRow(+t.dataset.sel,t.checked)}
  if(t.dataset.inst){S.inst[t.dataset.inst]=t.value;LS.set('iatc_inst2',JSON.stringify(S.inst))}
  if(t.id==='photos'){S.photos.forEach(u=>URL.revokeObjectURL(u));S.photos=new Map();
    for(const f of t.files){if(!/^image\//.test(f.type))continue;const u=URL.createObjectURL(f),n=f.name.toLowerCase();S.photos.set(n,u);S.photos.set('@'+n.replace(/\.[^.]+$/,''),u)}
    $('#pcnt').textContent=Math.round(S.photos.size/2)+' photos found';pickTable()}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&S.view==='login'){const b=document.querySelector('.box .btn');b&&b.click()}});
document.addEventListener('DOMContentLoaded',function(){
  const ok=LS.get('iatc_in','0')==='1'&&LS.get('iatc_pw','');
  if(!ok){go('login');return}
  const l=LS.get('iatc_last','home');
  if(l==='home'){go('home');return}
  try{navTo(l)}catch(e){go('home')}
});
})();
