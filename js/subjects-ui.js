/* IATC Subjects — one place for every subject: year, code, names, full marks, pass marks, practical.
   Saved in this browser (localStorage). Other modules can read it through window.IATCSubjects. Needs subjects.js. */
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const BD = '০১২৩৪৫৬৭৮৯';
  const bd = (x) => String(x).replace(/\d/g, (d) => BD[d]);
  const LSK = 'iatc_subjects_v1';
  const PASS_PCT = 0.33;
  const TEACHERS = ['Dulal Miah', 'Nirjan Amin', 'Rubel Ahmed', 'Shahinoor Alam', 'Helal Ahmed', 'Md. Suyeb Miah', 'Koyes Ahmed', 'Bashirul Islam', 'Abidur Rahman Safi'];
  const autoPass = (full) => (full > 0 ? Math.ceil(full * PASS_PCT - 1e-9) : 0);
  const KINDS = { C: 'আবশ্যিক (Compulsory)', T: 'নৈর্বচনিক / ঐচ্ছিক (Trade)', O: 'অন্যান্য (Other)' };
  const YEAR = { '11': '১ম বর্ষ (Class 11)', '12': '২য় বর্ষ (Class 12)' };
  /* class 12 marks that came from an assumption, not from the college: shown with a "check" tag until edited */
  const CONFIRMED = new Set(['21824', '21826']);

  function defaults() {
    const S = window.SUBJ, E = window.IATCResult;
    const fmOf = (c, code) => { const x = E && E.SUBJECTS && (E.SUBJECTS[c] || []).find((s) => s.code === code); return x ? x.fm : 60; };
    const out = [];
    ['11', '12'].forEach((c) => {
      (S.compulsory[c] || []).forEach((s) => out.push(mk(c, s, 'C', fmOf(c, s[0]))));
      ['cas', 'fin', 'dtb'].forEach((k) => { const s = S.trade[k][c]; if (s) out.push(mk(c, s, 'T', fmOf(c, s[0]))); });
    });
    function mk(c, s, kind, full) {
      return { year: c, code: s[0], bn: s[1], en: s[2], kind, full, pass: autoPass(full), prac: '', teacher: '', chk: c === '12' && !CONFIRMED.has(s[0]) };
    }
    return out;
  }
  const order = { C: 0, T: 1, O: 2 };
  const sortList = (l) => l.sort((a, b) => a.year.localeCompare(b.year) || order[a.kind] - order[b.kind] || a.code.localeCompare(b.code));
  function load() {
    try { const v = JSON.parse(localStorage.getItem(LSK) || 'null'); if (Array.isArray(v) && v.length) return sortList(v); } catch (e) {}
    return sortList(defaults());
  }
  const R = { active: false, home: null, year: '11', list: load(), err: '', adding: false };
  const save = () => { try { localStorage.setItem(LSK, JSON.stringify(R.list)); } catch (e) {} };
  const rows = () => R.list.map((s, i) => ({ s, i })).filter(({ s }) => s.year === R.year);

  /* ---- public API for routine / results / duty roster ---- */
  window.IATCSubjects = {
    all(year) { return R.list.filter((s) => !year || s.year === String(year)).map((s) => Object.assign({}, s)); },
    find(code) { const s = R.list.find((x) => x.code === String(code)); return s ? Object.assign({}, s) : null; },
    fullMarks(code) { const s = R.list.find((x) => x.code === String(code)); return s ? s.full : null; },
    passMarks(code) { const s = R.list.find((x) => x.code === String(code)); return s ? s.pass : null; }
  };

  function css() {
    if ($('#sb-css')) return;
    const st = document.createElement('style'); st.id = 'sb-css';
    st.textContent = `
.sb-tabs{display:flex;gap:8px;margin:0 0 14px;flex-wrap:wrap}
.sb-tab{appearance:none;border:1px solid rgba(20,40,80,.12);background:rgba(255,255,255,.7);color:#14213a;font:600 14px/1 inherit;padding:11px 18px;border-radius:999px;cursor:pointer}
.sb-tab.on{color:#fff;border-color:rgba(0,70,180,.5);background:linear-gradient(180deg,#5fb0ff 0,#1c7cf2 52%,#0a64dc 100%)}
.sb-card{padding:14px;margin-bottom:14px}
.sb-card h3{margin:0 0 4px;font-size:15px}
.sb-note{font-size:12.5px;color:#5a6785;margin:0 0 10px}
.sb-wrap{overflow-x:auto}
table.sb{width:100%;border-collapse:collapse;min-width:1180px;font-size:14px}
table.sb th{font-size:12px;text-align:left;color:#5a6785;font-weight:600;padding:6px 6px;border-bottom:1px solid #d9e0ee;white-space:nowrap}
table.sb td{padding:6px 5px;border-bottom:1px solid #edf0f7;vertical-align:middle}
table.sb input,table.sb select,.sb-add input,.sb-add select{width:100%;box-sizing:border-box;padding:8px 9px;border:1px solid #d5dbe8;border-radius:10px;font:inherit;background:#fff}
table.sb input.n{width:78px;text-align:center}
table.sb td:nth-child(4){min-width:260px}table.sb td:nth-child(3){min-width:210px}
table.sb td.k span{display:inline-block;font-size:12px;padding:3px 9px;border-radius:999px;background:#eef2fb;color:#2c3e66;white-space:nowrap}
table.sb td.k span.t{background:#e6f6ef;color:#0a6b4c}
table.sb td.num{width:34px;color:#8a96ad;text-align:center}
.sb-chk{display:inline-block;margin-left:6px;font-size:11px;font-weight:700;color:#9a5b00;background:#fff3d6;border-radius:999px;padding:2px 8px;white-space:nowrap}
.sb-x{appearance:none;border:0;background:transparent;color:#c0392b;font-size:18px;cursor:pointer;padding:4px 8px;border-radius:8px}
.sb-x:hover{background:#fdeaea}
.sb-tot{display:flex;gap:18px;flex-wrap:wrap;padding:12px 14px;font-size:14px}
.sb-tot b{font-size:16px}
.sb-add{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;align-items:end}
.sb-add label{display:block;font-size:12px;color:#5a6785;margin-bottom:3px}
.sb-err{color:#c0392b;font-weight:600;margin:8px 0 0;min-height:1.2em}
@media print{.noprint{display:none!important}}`;
    document.head.appendChild(st);
  }

  function totals() {
    const l = rows().map(({ s }) => s);
    const c = l.filter((s) => s.kind === 'C'), t = l.filter((s) => s.kind === 'T');
    const sc = c.reduce((a, s) => a + (+s.full || 0), 0);
    const tf = t.length ? Math.max(...t.map((s) => +s.full || 0)) : 0;
    return `<div><span>আবশ্যিক ${bd(c.length)}টি বিষয়ের পূর্ণমান</span><br><b>${bd(sc)}</b></div><div><span>নৈর্বচনিক ১টি (সর্বোচ্চ)</span><br><b>${bd(tf)}</b></div><div><span>প্রধান বিষয়ের মোট পূর্ণমান</span><br><b>${bd(sc + tf)}</b></div><div><span>মোট বিষয় (এই বর্ষ)</span><br><b>${bd(l.length)}</b></div>`;
  }

  function tableRows() {
    const r = rows();
    if (!r.length) return '<tr><td colspan="10" style="text-align:center;color:#6a7690;padding:22px">এই বর্ষে কোনো বিষয় নেই। নিচ থেকে যোগ করুন।</td></tr>';
    return r.map(({ s, i }, n) => `<tr>
<td class="num">${bd(n + 1)}</td>
<td style="width:92px"><input data-i="${i}" data-k="code" value="${esc(s.code)}" inputmode="numeric"></td>
<td><input data-i="${i}" data-k="bn" value="${esc(s.bn)}"></td>
<td><input data-i="${i}" data-k="en" value="${esc(s.en)}"></td>
<td class="k"><span class="${s.kind === 'T' ? 't' : ''}">${s.kind === 'C' ? 'আবশ্যিক' : s.kind === 'T' ? 'ট্রেড' : 'অন্যান্য'}</span></td>
<td><input class="n" type="number" min="0" data-i="${i}" data-k="full" value="${esc(s.full)}"></td>
<td><input class="n" type="number" min="0" data-i="${i}" data-k="pass" value="${esc(s.pass)}">${s.chk ? '<span class="sb-chk" title="এই মান অনুমান করা হয়েছে, যাচাই করে নিন">যাচাই করুন</span>' : ''}</td>
<td><input class="n" type="number" min="0" data-i="${i}" data-k="prac" value="${esc(s.prac)}" placeholder="—"></td>
<td style="min-width:150px"><input data-i="${i}" data-k="teacher" list="sb-teachers" value="${esc(s.teacher || '')}" placeholder="ঐচ্ছিক"></td>
<td><button class="sb-x" data-sb="del" data-i="${i}" title="বিষয় মুছুন">✕</button></td></tr>`).join('');
  }

  function render() {
    css();
    document.body.classList.add('rv');
    const tabs = Object.keys(YEAR).map((y) => `<button class="sb-tab ${R.year === y ? 'on' : ''}" data-sb="year" data-y="${y}">${YEAR[y]}</button>`).join('');
    $('#app').innerHTML = `<div class="rv-wrap"><div class="glass rbar noprint"><button class="rb" data-sb="home">&lsaquo; Home</button><div class="rt"><b>Subjects</b><span>বিষয়, পূর্ণমান, পাস মার্ক ও প্র্যাকটিক্যাল</span></div><button class="rb" data-sb="reset">Reset</button></div>
<datalist id="sb-teachers">${TEACHERS.map((t) => `<option value="${esc(t)}">`).join('')}</datalist>
<div class="sb-tabs noprint">${tabs}</div>
<div class="glass sb-card"><h3>${YEAR[R.year]} — বিষয়ের তালিকা</h3>
<p class="sb-note">যে কোনো ঘরে সরাসরি লিখে বদলান, নিজে থেকেই সেভ হবে। পাস মার্ক পূর্ণমানের ৩৩% (উপরের দিকে পূর্ণসংখ্যা)। প্র্যাকটিক্যাল না থাকলে ঘর ফাঁকা রাখুন।</p>
<div class="sb-wrap"><table class="sb"><thead><tr><th>#</th><th>কোড</th><th>বিষয় (বাংলা)</th><th>Subject (English)</th><th>ধরন</th><th>পূর্ণমান</th><th>পাস মার্ক</th><th>প্র্যাকটিক্যাল</th><th>ক্লাস শিক্ষক (ঐচ্ছিক)</th><th></th></tr></thead><tbody id="sb-body">${tableRows()}</tbody></table></div></div>
<div class="glass sb-tot" id="sb-tot">${totals()}</div>
<div class="glass sb-card noprint" style="margin-top:14px"><h3>নতুন বিষয় যোগ করুন (${YEAR[R.year]})</h3>
<div class="sb-add"><div><label>কোড</label><input id="sa-code" inputmode="numeric" placeholder="যেমন 21829"></div><div><label>বিষয় (বাংলা)</label><input id="sa-bn"></div><div><label>Subject (English)</label><input id="sa-en"></div>
<div><label>ধরন</label><select id="sa-kind"><option value="C">${KINDS.C}</option><option value="T">${KINDS.T}</option><option value="O">${KINDS.O}</option></select></div>
<div><label>পূর্ণমান</label><input id="sa-full" type="number" min="0"></div><div><label>পাস মার্ক (ফাঁকা = ৩৩%)</label><input id="sa-pass" type="number" min="0"></div><div><label>প্র্যাকটিক্যাল (থাকলে)</label><input id="sa-prac" type="number" min="0"></div><div><label>ক্লাস শিক্ষক (ঐচ্ছিক)</label><input id="sa-teacher" list="sb-teachers" placeholder="ফাঁকা রাখা যায়"></div>
<div><button class="rb pri" data-sb="add">+ যোগ করুন</button></div></div><p class="sb-err" id="sb-err">${esc(R.err)}</p></div></div>`;
  }
  const refresh = () => { const t = $('#sb-tot'); if (t) t.innerHTML = totals(); };

  document.addEventListener('click', (e) => {
    if (!R.active) return;
    const b = e.target.closest('[data-sb]'); if (!b) return;
    const a = b.dataset.sb;
    if (a === 'home') { R.active = false; document.body.classList.remove('rv'); R.home && R.home(); }
    else if (a === 'year') { R.year = b.dataset.y; R.err = ''; render(); }
    else if (a === 'del') {
      const s = R.list[+b.dataset.i];
      if (s && window.confirm(`"${s.code} ${s.bn}" বিষয়টি মুছে ফেলবেন?`)) { R.list.splice(+b.dataset.i, 1); save(); render(); }
    } else if (a === 'reset') {
      if (window.confirm('সব বিষয় আগের ডিফল্ট মানে ফিরে যাবে। নিশ্চিত?')) { R.list = sortList(defaults()); save(); R.err = ''; render(); }
    } else if (a === 'add') {
      const v = (id) => ($('#' + id).value || '').trim();
      const code = v('sa-code'), bn = v('sa-bn'), en = v('sa-en'), kind = v('sa-kind'), full = parseInt(v('sa-full'), 10);
      if (!code || !bn || !(full >= 0)) { R.err = 'কোড, বিষয়ের নাম (বাংলা) ও পূর্ণমান দিতে হবে।'; return render(); }
      if (R.list.some((s) => s.year === R.year && s.code === code)) { R.err = 'এই বর্ষে এই কোড আগে থেকেই আছে।'; return render(); }
      const pv = v('sa-pass'), pr = v('sa-prac');
      R.list.push({ year: R.year, code, bn, en: en || bn, kind, full, pass: pv === '' ? autoPass(full) : parseInt(pv, 10), prac: pr === '' ? '' : parseInt(pr, 10), teacher: v('sa-teacher'), chk: false });
      sortList(R.list); save(); R.err = ''; render();
    }
  });

  document.addEventListener('input', (e) => {
    if (!R.active) return;
    const t = e.target; if (t.dataset.i === undefined || !t.dataset.k) return;
    const s = R.list[+t.dataset.i], k = t.dataset.k; if (!s) return;
    if (k === 'full' || k === 'pass' || k === 'prac') {
      const n = t.value === '' ? '' : parseInt(t.value, 10);
      if (k === 'full') {
        const wasAuto = s.pass === autoPass(+s.full || 0);
        s.full = n === '' ? 0 : n;
        if (wasAuto) { s.pass = autoPass(s.full); const p = t.closest('tr').querySelector('[data-k="pass"]'); if (p) p.value = s.pass; }
      } else s[k] = n === '' && k === 'pass' ? 0 : n;
      if (k !== 'prac' && s.chk) { s.chk = false; const c = t.closest('tr').querySelector('.sb-chk'); if (c) c.remove(); }
    } else s[k] = t.value;
    save(); refresh();
  });

  window.IATCSubjectsUI = { open(o) { R.home = o && o.home; R.active = true; R.err = ''; window.scrollTo(0, 0); render(); } };
})();
