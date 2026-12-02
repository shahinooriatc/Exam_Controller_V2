/* Exam Session module: screens. Piece 1 = shell, exam file (new / open / save),
   temporary copy, step list, English / Bangla switch.
   Uses only its own classes (es-*) and its own attributes (data-es*), so the
   IATC pages and their global click handlers are not affected. */
(function(){
const I=window.ESI18N,St=window.ESStore,t=(k,v)=>I.t(k,v);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const GROUPS=[['setup','g_setup'],['before','g_before'],['after','g_after']];
const ICON={institution:'🏫',classes:'🧩',subjects:'📚',teachers:'👩‍🏫',examsetup:'⚙️',routine:'📅',students:'🧑‍🎓',seatplan:'💺',duty:'🗂️',admit:'🎫',attendance:'📝',papers:'📦',marks:'✍️',results:'📊',documents:'🏆',close:'✅'};
let root=null,goHome=null,view='start',err='',modal=false,dlg=null,toast='',toastTimer=0,quiet=false;
let ptr=false,after=[];
const mod=()=>{const s=St.state();return St.has()&&window.ESSteps[s.step]||null};

function fmt(iso){if(!iso)return '';const d=new Date(iso),p=n=>String(n).padStart(2,'0');return p(d.getDate())+'-'+p(d.getMonth()+1)+'-'+d.getFullYear()+' '+p(d.getHours())+':'+p(d.getMinutes())}

function bar(){
 const has=St.has(),s=St.state();
 return `<header class="es-bar es-noprint">
  <div class="es-brand"><span class="es-logo">ES</span><b>${t('brand')}</b></div>
  <div class="es-grow"></div>
  <div class="es-lang" role="group"><button type="button" class="${I.lang==='en'?'on':''}" data-es="lang" data-es-v="en">${t('lang_en')}</button><button type="button" class="${I.lang==='bn'?'on':''}" data-es="lang" data-es-v="bn">${t('lang_bn')}</button></div>
  ${has?`<button type="button" class="es-btn es-green" data-es="save"><span class="es-dot ${s.dirty?'on':''}" data-es-live="dot"></span>${t('save')}</button>`:''}
  <button type="button" class="es-btn es-ghost" data-es="home">‹ ${t('home')}</button>
 </header>`;
}
function start(){
 return `<section class="es-wrap">
  <div class="es-hero"><h1>${t('start_title')}</h1><p>${t('start_sub')}</p></div>
  ${err?`<div class="es-alert" role="alert">${esc(t(err))}</div>`:''}
  <div class="es-two">
   <button type="button" class="es-big es-g1" data-es="new"><span class="es-bi">✨</span><b>${t('new')}</b><small>${t('new_d')}</small></button>
   <button type="button" class="es-big es-g2" data-es="pick"><span class="es-bi">📂</span><b>${t('open')}</b><small>${t('open_d')}</small></button>
  </div>
  <input type="file" id="es-file" accept=".json,application/json" hidden>
  <div class="es-card es-how"><h3>${t('how_title')}</h3><ol><li>${t('how_1')}</li><li>${t('how_2')}</li><li>${t('how_3')}</li></ol></div>
 </section>`;
}
function newForm(){
 return `<section class="es-wrap es-narrow"><div class="es-card">
  <h2>${t('new')}</h2><p class="es-mute">${t('details_hint')}</p>
  ${err?`<div class="es-alert" role="alert">${esc(t(err))}</div>`:''}
  <label class="es-l" for="es-n-inst">${t('f_inst')}</label><input class="es-in" id="es-n-inst" placeholder="${esc(t('ph_inst'))}" autocomplete="off">
  <label class="es-l" for="es-n-exam">${t('f_exam')}</label><input class="es-in" id="es-n-exam" placeholder="${esc(t('ph_exam'))}" autocomplete="off">
  <label class="es-l" for="es-n-year">${t('f_year')}</label><input class="es-in es-short" id="es-n-year" value="${new Date().getFullYear()}" autocomplete="off">
  <div class="es-row"><button type="button" class="es-btn es-green es-xl" data-es="create">${t('create')}</button><button type="button" class="es-btn es-slate es-xl" data-es="cancelnew">${t('cancel')}</button></div>
 </div></section>`;
}
function side(){
 const s=St.state();
 return `<aside class="es-side es-noprint">
  <button type="button" class="es-si ${s.step==='overview'?'on':''}" data-es="step" data-es-v="overview"><i>🏠</i><span>${t('overview')}</span></button>
  ${GROUPS.map(([g,k])=>`<div class="es-sg">${t(k)}</div>`+St.STEPS.filter(x=>x.group===g).map(x=>{const st=St.stepStatus(x.id);
   return `<button type="button" class="es-si ${s.step===x.id?'on':''} ${st}" data-es="step" data-es-v="${x.id}"><i>${st==='done'?'✓':x.no}</i><span>${t('s_'+x.id)}</span></button>`}).join('')).join('')}
 </aside>`;
}
function overview(){
 const x=St.exam(),s=St.state(),n=St.STEPS.length,d=St.doneCount();
 return `<div class="es-card">
   <h2 data-es-live="title">${esc(x.exam.name||t('untitled'))}</h2>
   <p class="es-mute" data-es-live="sub">${esc([x.institution.name,x.exam.year].filter(Boolean).join(' · '))}</p>
   <div class="es-stats">
    <div class="es-stat"><small>${t('ov_file')}</small><b>${x.meta.saveCount?t('version',{n:x.meta.saveCount}):t('never')}</b><em>${esc(s.fileName||'')}</em></div>
    <div class="es-stat"><small>${t('ov_last')}</small><b>${x.meta.savedAt?fmt(x.meta.savedAt):t('never')}</b></div>
    <div class="es-stat"><small>${t('ov_status')}</small><b class="es-chip ${s.dirty?'warn':'ok'}" data-es-live="status">${t(s.dirty?'dirty':'clean')}</b></div>
    <div class="es-stat"><small>${t('ov_progress')}</small><b>${t('progress',{d,n})}</b><div class="es-prog"><i style="width:${Math.round(d/n*100)}%"></i></div></div>
   </div>
   <p class="es-note ${s.tempOk?'':'bad'}">${t(s.tempOk?'temp_ok':'temp_bad')}</p>
   <div class="es-row"><button type="button" class="es-btn es-green es-xl" data-es="save">${t('save')}</button><button type="button" class="es-btn es-slate es-xl" data-es="close">${t('close')}</button></div>
  </div>
  <div class="es-card"><h3>${t('details')}</h3><p class="es-mute">${t('details_hint')}</p>
   <label class="es-l" for="es-d-inst">${t('f_inst')}</label><input class="es-in" id="es-d-inst" data-es-field="institution.name" value="${esc(x.institution.name)}" autocomplete="off">
   <label class="es-l" for="es-d-exam">${t('f_exam')}</label><input class="es-in" id="es-d-exam" data-es-field="exam.name" value="${esc(x.exam.name)}" autocomplete="off">
   <label class="es-l" for="es-d-year">${t('f_year')}</label><input class="es-in es-short" id="es-d-year" data-es-field="exam.year" value="${esc(x.exam.year)}" autocomplete="off">
  </div>`;
}
function stepPage(id){
 const x=St.STEPS.find(s=>s.id===id);if(!x)return overview();
 const m=window.ESSteps[id],st=St.stepStatus(id);
 const foot=`<div class="es-sfoot es-noprint"><button type="button" class="es-btn es-slate" data-es="prev">‹ ${t('back')}</button><div class="es-grow"></div>${m?`<button type="button" class="es-btn ${st==='done'?'es-slate':'es-navy'}" data-es="done">${st==='done'?t('reopen'):'✓ '+t('mark_done')}</button>`:''}${x.no<St.STEPS.length?`<button type="button" class="es-btn es-green" data-es="next">${t('next')} ›</button>`:''}</div>`;
 if(!m)return `<div class="es-card es-step"><span class="es-tag">${t('step_no',{n:x.no,t:St.STEPS.length})}</span>
  <div class="es-sticon">${ICON[id]||''}</div><h2>${t('s_'+id)}</h2><p class="es-mute">${t('d_'+id)}</p>
  <p class="es-soon">${t('soon',{n:x.piece})}</p></div>`+foot;
 return `<div class="es-shead"><span class="es-tag">${t('step_no',{n:x.no,t:St.STEPS.length})}</span>${st==='done'?`<span class="es-chip ok">✓ ${t('st_done')}</span>`:''}<h2>${ICON[id]||''} ${t('s_'+id)}</h2><p class="es-mute">${t('d_'+id)}</p></div>`+m.render()+foot;
}
function session(){
 const s=St.state();
 return `<div class="es-layout">${side()}<section class="es-main">${s.step==='overview'||!s.step?overview():stepPage(s.step)}</section></div>`;
}
function modalHtml(){
 if(dlg)return `<div class="es-mask"><div class="es-modal" role="dialog" aria-modal="true"><h3>${esc(dlg.title)}</h3><p>${esc(dlg.body||'')}</p>
  <div class="es-row"><button type="button" class="es-btn ${dlg.cls||'es-green'}" data-es="dlg-yes">${esc(dlg.yes)}</button><button type="button" class="es-btn es-slate" data-es="dlg-no">${t('cancel')}</button></div></div></div>`;
 return modal?`<div class="es-mask"><div class="es-modal" role="dialog" aria-modal="true"><h3>${t('m_title')}</h3><p>${t('m_body')}</p>
  <div class="es-row"><button type="button" class="es-btn es-green" data-es="m-save">${t('m_save')}</button><button type="button" class="es-btn es-red" data-es="m-discard">${t('m_discard')}</button><button type="button" class="es-btn es-slate" data-es="m-cancel">${t('cancel')}</button></div></div></div>`:'';
}
function render(){
 if(!root||!root.isConnected)return;
 root.lang=I.lang==='bn'?'bn':'en';
 root.className='es-root'+(I.lang==='bn'?' es-bn':'');
 root.innerHTML=bar()+(St.has()?session():view==='new'?newForm():start())+modalHtml()+(toast?`<div class="es-toast" role="status">${esc(toast)}</div>`:'');
 fit();
}
/* shrink a one-page document that is too tall (many subjects) so it still prints on one page */
function fit(){
 if(!root)return;
 root.querySelectorAll('[data-es-fit]').forEach(el=>{const lim=+el.dataset.esFit*3.7795,keep=el.dataset.esMin;
  el.style.zoom='';el.style.width='';el.style.minHeight=keep?lim+'px':'';
  const h=el.getBoundingClientRect().height;if(h<=lim+1)return;
  const full=el.getBoundingClientRect().width;let z=lim/h;
  for(let k=0;k<3;k++){el.style.zoom=z;el.style.width='';el.style.minHeight='';
   /* browsers differ on how zoom treats width, so measure and correct it */
   const w=el.getBoundingClientRect().width;if(w>0&&Math.abs(w-full)>1)el.style.width=(full/w*100)+'%';
   const h2=el.getBoundingClientRect().height;if(h2<=lim+1)break;z*=lim/h2*0.995}
  if(keep){const h3=el.getBoundingClientRect().height;if(h3<lim-1)el.style.minHeight=(lim/(h3/el.offsetHeight||z))+'px'}});
}
function live(){
 if(!root)return;const x=St.exam(),s=St.state();if(!x)return;
 const q=k=>root.querySelector('[data-es-live="'+k+'"]');
 const a=q('title'),b=q('sub'),c=q('status'),d=q('dot');
 if(a)a.textContent=x.exam.name||t('untitled');
 if(b)b.textContent=[x.institution.name,x.exam.year].filter(Boolean).join(' · ');
 if(c){c.textContent=t(s.dirty?'dirty':'clean');c.className='es-chip '+(s.dirty?'warn':'ok')}
 if(d)d.className='es-dot '+(s.dirty?'on':'');
}
function say(msg){toast=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast='';render()},4500);render()}
function download(){
 const f=St.buildFile();if(!f)return;
 const url=URL.createObjectURL(new Blob([f.text],{type:'application/json'})),a=document.createElement('a');
 a.href=url;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
 say(t('toast_saved',{f:f.name}));
}
function onClick(e){
 const b=e.target.closest('[data-es]');if(!b||!root.contains(b))return;
 const act=b.dataset.es,v=b.dataset.esV;
 if(act==='lang'){I.set(v);if(St.has()){quiet=true;St.update(x=>{x.settings.lang=I.lang});quiet=false}return render()}
 if(act==='home'){if(goHome)goHome();return}
 if(act==='new'){view='new';err='';render();const i=root.querySelector('#es-n-inst');if(i)i.focus();return}
 if(act==='cancelnew'){view='start';err='';return render()}
 if(act==='pick'){err='';const f=root.querySelector('#es-file');if(f)f.click();return}
 if(act==='create'){
  const g=id=>(root.querySelector(id)||{}).value||'';const exam=g('#es-n-exam').trim();
  if(!exam){err='need_exam';render();const i=root.querySelector('#es-n-exam');if(i)i.focus();return}
  err='';view='start';St.create({institution:g('#es-n-inst').trim(),exam,year:g('#es-n-year').trim(),lang:I.lang});return}
 if(act==='step'){St.setStep(v);window.scrollTo(0,0);return}
 if(act==='save')return download();
 if(act==='close'){if(St.state().dirty){modal=true;return render()}view='start';return St.close()}
 if(act==='m-cancel'){modal=false;return render()}
 if(act==='m-save'){modal=false;download();view='start';return St.close()}
 if(act==='m-discard'){modal=false;view='start';return St.close()}
 if(act==='dlg-no'){dlg=null;return render()}
 if(act==='dlg-yes'){const f=dlg&&dlg.fn;dlg=null;render();if(f)f();return}
 if(act==='prev'||act==='next'){const i=St.STEPS.findIndex(x=>x.id===St.state().step),n=St.STEPS[i+(act==='next'?1:-1)];St.setStep(n?n.id:'overview');window.scrollTo(0,0);return}
 if(act==='done'){const id=St.state().step;St.update(x=>{x.steps[id]=x.steps[id]==='done'?'todo':'done'});return}
 const m=mod();if(m&&m.click)m.click(act,b,e);
}
function onInput(e){
 const el=e.target,f=el.dataset&&el.dataset.esField;if(!f){const m=mod();if(m&&m.input)m.input(el,e);return}
 const [a,k]=f.split('.');quiet=true;St.update(x=>{x[a][k]=el.value});quiet=false;live();
}
function onChange(e){
 const el=e.target;if(el.id!=='es-file'){const m=mod();if(m&&m.change)m.change(el,e);return}
 if(!el.files||!el.files[0])return;
 const file=el.files[0],r=new FileReader();
 r.onload=()=>{const bad=St.openText(String(r.result||''),file.name);
  if(bad){err=bad;render()}else{err='';const l=St.exam().settings.lang;if(l==='bn'||l==='en')I.set(l);render()}};
 r.onerror=()=>{err='err_json';render()};
 r.readAsText(file,'utf-8');
}
function onKey(e){
 if(e.key==='Enter'&&view==='new'&&!St.has()&&e.target.classList&&e.target.classList.contains('es-in')){const b=root.querySelector('[data-es="create"]');if(b)b.click()}
 if(e.key==='Escape'&&(modal||dlg)){modal=false;dlg=null;render()}
 const m=mod();if(m&&m.key)m.key(e);
}
window.ESSteps=window.ESSteps||{};
/* run fn now, or after the current mouse press ends, so a layout change never eats a click */
window.addEventListener('pointerup',()=>{ptr=false;if(after.length){const a=after;after=[];setTimeout(()=>a.forEach(f=>{try{f()}catch(e){}}),40)}},true);
window.ESUI={t,esc,render,say,fit,root:()=>root,afterPointer(fn){ptr?after.push(fn):fn()},
 silent(fn){quiet=true;try{St.update(fn)}finally{quiet=false}live()},
 ask(o,fn){dlg={title:o.title,body:o.body,yes:o.yes,cls:o.cls,fn};render()}};
St.subscribe(()=>{if(!quiet)render()});
window.addEventListener('beforeunload',e=>{if(St.has()&&St.state().dirty){e.preventDefault();e.returnValue=''}});

window.ExamSessionUI={
 open(o){
  goHome=o&&o.home||null;err='';modal=false;if(!St.has())view='start';
  const app=document.getElementById('app');app.innerHTML='<div class="es-root"></div>';root=app.firstChild;
  root.addEventListener('pointerdown',()=>{ptr=true},true);root.addEventListener('click',onClick);root.addEventListener('input',onInput);root.addEventListener('change',onChange);root.addEventListener('keydown',onKey);
  render();window.scrollTo(0,0);
 }
};
})();
