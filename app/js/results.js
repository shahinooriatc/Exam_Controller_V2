/* IATC Results UI — upload marks -> tabulation, summary, merit, fail list, board-style marksheets. Needs result-engine.js, xlsx-lite.js, subjects.js */
(function () {
  const E = window.IATCResult;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const DEFI = { name_en: 'Imran Ahmad Technical College', address: 'Companigonj, Sylhet', code: '61108', exam: 'Pre-Test Examination', year: '2026', principal: 'Md. Kamal Uddin', controller: 'Shahinoor Alam', held: '' };
  const LSK = 'iatc_inst2';
  function inst() {
    let o = {};
    try { o = JSON.parse(localStorage.getItem(LSK) || '{}'); } catch (e) {}
    return Object.assign({}, DEFI, Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '')));
  }
  function saveInst(k, v) {
    let o = {};
    try { o = JSON.parse(localStorage.getItem(LSK) || '{}'); } catch (e) {}
    o[k] = v;
    try { localStorage.setItem(LSK, JSON.stringify(o)); } catch (e) {}
  }
  const today = () => new Date().toLocaleDateString('en-GB');
  const R = { bw: true, showMarks: true, active: false, home: null, fname: '', err: '', table: null, forceCls: null, data: null, cls: null, detect: null, extras: {}, tab: 'tab', q: '', pub: today(), opts: {} };

  const SHORT = { 21811: 'BAN', 21812: 'ENG', 21813: 'COA', 21814: 'B.MATH', 21815: 'ACC', 21816: 'ECO', 21817: 'BUSI', 21818: 'MARK', 21821: 'BAN', 21822: 'ENG', 21823: 'COA', 21824: 'B.ENG', 21825: 'ACC', 21826: 'OM', 21827: 'BUSI', 21828: 'MARK', 23118: 'CAS', 23218: 'FCS', 23318: 'DTB', 23128: 'CAS', 23228: 'FCS', 23328: 'DTB' };
  const TRADE_NAME = { 31: 'Computerized Accounting Systems', 32: 'Financial Practices', 33: 'Digital Technology in Business' };
  function enName(code, fallback) {
    const S = window.SUBJ; let n = null;
    if (S) {
      ['11', '12'].forEach((c) => {
        (S.compulsory[c] || []).forEach((x) => { if (x[0] === code) n = x[2]; });
        Object.values(S.trade).forEach((t) => { if (t[c] && t[c][0] === code) n = t[c][2]; });
      });
    }
    return n || fallback || code;
  }
  const fmt = (n) => (n == null ? '' : String(Math.round(n * 100) / 100));
  const fx = (n) => Number(n).toFixed(2);
  const chunk = (a, n) => { const o = []; for (let i = 0; i < a.length; i += n) o.push(a.slice(i, i + n)); return o.length ? o : [[]]; };
  const byRoll = (a, b) => String(a.roll).localeCompare(String(b.roll), undefined, { numeric: true });
  const yearLabel = () => (R.cls === 12 ? '2nd Year' : '1st Year');

  // ------------------------------------------------------------ data
  function norm(h) { return String(h || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function run() {
    R.err = '';
    try {
      const { students, detect, cls } = E.studentsFromSheet(R.table, R.forceCls);
      R.detect = detect; R.cls = cls;
      R.data = E.processAll(students, R.opts);
      R.extras = {};
      const H = R.table[0], idx = (re) => H.findIndex((h) => re.test(norm(h)));
      const fa = idx(/^FATHER/), mo = idx(/^MOTHER/), rg = idx(/^REG/), se = idx(/^SESSION/);
      R.table.slice(1).forEach((r) => {
        if (r[detect.roll] === '' || r[detect.roll] == null) return;
        R.extras[String(r[detect.roll])] = { father: fa >= 0 ? r[fa] : '', mother: mo >= 0 ? r[mo] : '', reg: rg >= 0 ? r[rg] : '', session: se >= 0 ? r[se] : '' };
      });
    } catch (e) {
      R.data = null; R.err = e.message === 'Class could not be detected from column names' ? 'Could not tell the class from the column names. Pick 1st Year or 2nd Year below.' : e.message;
      if (R.table && !R.forceCls) R.needCls = true;
    }
  }
  async function loadFile(f) {
    if (!f) return;
    try {
      const sh = await XL.readFile(f);
      const sheets = sh.map((s) => ({ name: s.name, t: XL.toTable(s.rows) })).filter((s) => s.t.headers.length);
      if (!sheets.length) throw new Error('No data found in this file');
      const t = sheets[0].t; // first sheet with data
      R.table = [t.headers].concat(t.rows); R.fname = f.name; R.forceCls = null; R.needCls = false; R.tab = 'tab';
      run();
    } catch (e) { R.err = e.message || String(e); R.table = null; R.data = null; }
    render();
  }

  // ------------------------------------------------------------ documents
  function head(title, sub) {
    const I = inst();
    return `<div class="ph"><img src="assets/logo_A_circular.png" alt=""><div class="pt"><b>${esc(I.name_en.toUpperCase())}</b><span>${esc(I.address)} &middot; Institute Code ${esc(I.code)}</span><em>${title}</em><span>${sub}</span></div><div class="sp"></div></div>`;
  }
  const examLine = () => { const I = inst(); return `${esc(I.exam)} ${esc(I.year)} &middot; HSC (Business Management &amp; Technology) &middot; ${yearLabel()}`; };
  const pfoot = (n, t) => `<div class="pfoot"><span>Printed ${esc(today())}</span><span>Page ${n} of ${t}</span></div>`;
  const wrap = (cls, inner, name) => `<div class="pgwrap"><div class="pg ${cls} ${R.bw ? 'bw' : ''}" data-name="${esc(name || '')}">${inner}</div></div>`;

  function cell(r, code) {
    const s = r.subjects.concat([r.optional]).find((x) => x.code === code);
    if (!s) return '<td class="na">&middot;</td>';
    const isOpt = s === r.optional;
    if (s.absent) return '<td class="ab">AB</td>';
    return `<td class="${!s.pass ? 'f' : ''} ${isOpt ? 'op' : ''}">${fmt(s.marks)}${isOpt ? '<sup>O</sup>' : ''}</td>`;
  }
  function docTab() {
    const res = R.data.results.slice().sort(byRoll);
    const comp = window.IATCResult.SUBJECTS[R.cls].filter((s) => s.kind === 'C').map((s) => s.code);
    const tr = window.IATCResult.SUBJECTS[R.cls].filter((s) => s.kind === 'T').map((s) => s.code);
    const cols = comp.concat(tr);
    const pages = chunk(res, 20), T = pages.length;
    return pages.map((rows, p) => wrap('land tb', `${head('TABULATION SHEET', examLine())}
      <table><tr><th rowspan="2">SL</th><th rowspan="2">Roll</th><th rowspan="2" class="l">Name</th><th rowspan="2">Trade</th>${cols.map((c) => `<th>${SHORT[c]}</th>`).join('')}<th rowspan="2">Total</th><th rowspan="2">%</th><th rowspan="2">GPA</th><th rowspan="2">GPA<br>+Opt</th><th rowspan="2">Result</th><th rowspan="2">Pos.</th></tr>
      <tr>${cols.map((c) => `<th>${window.IATCResult.SUBJECTS[R.cls].find((s) => s.code === c).fm}</th>`).join('')}</tr>
      ${rows.map((r, i) => `<tr><td>${p * 20 + i + 1}</td><td><b>${esc(r.roll)}</b></td><td class="l">${esc(r.name)}</td><td>${r.trade}</td>${cols.map((c) => cell(r, c)).join('')}<td><b>${fmt(r.totalMarks)}</b></td><td>${fmt(r.percent)}</td><td>${r.result === 'PASS' ? fx(r.gpaWithout) : '----'}</td><td>${r.result === 'PASS' ? fx(r.gpaWith) : '----'}</td><td class="${r.result === 'PASS' ? '' : 'f'}">${r.result === 'PASS' ? 'P' : 'F'}</td><td>${r.position || ''}</td></tr>`).join('')}
      </table><div class="pfoot"><span>Trade: 31 Computerized Accounting &middot; 32 Financial Practices &middot; 33 Digital Technology in Business &nbsp;|&nbsp; <sup>O</sup> optional subject &nbsp;|&nbsp; AB absent &nbsp;|&nbsp; Full marks shown under each subject</span><span>Page ${p + 1} of ${T}</span></div>`, 'Tabulation_p' + (p + 1))).join('');
  }
  function docSummary() {
    const res = R.data.results, st = R.data.stats[R.cls];
    const pass = res.filter((r) => r.result === 'PASS').length, fail = res.length - pass;
    const grades = ['A+', 'A', 'A-', 'B', 'C', 'D', 'F'].map((g) => [g, res.filter((r) => r.letter === g).length]);
    const top = res.reduce((m, r) => Math.max(m, r.totalMarks), 0), avg = res.length ? res.reduce((a, r) => a + r.totalMarks, 0) / res.length : 0;
    const trades = [31, 32, 33].map((t) => { const x = res.filter((r) => r.trade === t); const p = x.filter((r) => r.result === 'PASS').length; return [t, x.length, p, x.length - p]; });
    return wrap('', `${head('TOTAL MARKSHEET &mdash; RESULT SUMMARY', examLine())}
      <div class="kv"><div><b>${res.length}</b><span>Published</span></div><div><b>${pass}</b><span>Passed</span></div><div><b>${fail}</b><span>Failed</span></div><div><b>${res.length ? fmt((pass * 100) / res.length) : 0}%</b><span>Pass rate</span></div></div>
      <div class="kv"><div><b>${R.data.notAppeared.length}</b><span>Did not appear</span></div><div><b>${R.data.held.length}</b><span>Result held</span></div><div><b>${fmt(top)}</b><span>Highest total</span></div><div><b>${fmt(avg)}</b><span>Average total</span></div></div>
      <div class="sum2"><div><h4>Overall grade</h4><table><tr><th>Grade</th>${grades.map((g) => `<th>${g[0]}</th>`).join('')}</tr><tr><td>Students</td>${grades.map((g) => `<td>${g[1]}</td>`).join('')}</tr></table></div>
      <div><h4>Trade-wise</h4><table><tr><th class="l">Trade</th><th>Appeared</th><th>Pass</th><th>Fail</th></tr>${trades.map((t) => `<tr><td class="l">${t[0]} &ndash; ${TRADE_NAME[t[0]]}</td><td>${t[1]}</td><td>${t[2]}</td><td>${t[3]}</td></tr>`).join('')}</table></div></div>
      <h4>Subject-wise</h4><table><tr><th>Code</th><th class="l">Subject</th><th>Full</th><th>Appeared</th><th>AB</th><th>Pass</th><th>Fail</th><th>Pass %</th><th>Highest</th><th>Average</th></tr>
      ${Object.values(st).sort((a, b) => a.code.localeCompare(b.code)).map((s) => { const n = s.pass + s.fail; return `<tr><td>${s.code}</td><td class="l">${esc(enName(s.code, s.name))}</td><td>${s.fm}</td><td>${s.appeared}</td><td>${s.absent}</td><td>${s.pass}</td><td>${s.fail}</td><td>${n ? fmt((s.pass * 100) / n) : 0}</td><td>${fmt(s.highest)}</td><td>${fmt(s.average)}</td></tr>`; }).join('')}</table>
      <div class="sigs"><div>Prepared by</div><div>Exam Controller<br>${esc(inst().controller)}</div><div>Principal (Acting)<br>${esc(inst().principal)}</div></div>`, 'Result_Summary');
  }
  function docMerit() {
    const list = R.data.results.filter((r) => r.position).sort((a, b) => a.position - b.position);
    const pages = chunk(list, 32);
    return pages.map((rows, p) => wrap('', `${head('MERIT LIST (SERIAL POSITION)', examLine() + ' &middot; passed students only')}
      <table><tr><th>Position</th><th>Roll</th><th class="l">Name</th><th>Trade</th><th>Total</th><th>%</th><th>GPA</th><th>GPA + Opt</th></tr>
      ${rows.map((r) => `<tr><td><b>${r.position}</b></td><td>${esc(r.roll)}</td><td class="l">${esc(r.name)}</td><td>${r.trade}</td><td>${fmt(r.totalMarks)} / ${r.fullMarks}</td><td>${fmt(r.percent)}</td><td>${fx(r.gpaWithout)}</td><td>${fx(r.gpaWith)}</td></tr>`).join('') || '<tr><td colspan="8">No student passed.</td></tr>'}</table>${pfoot(p + 1, pages.length)}`, 'MeritList_p' + (p + 1))).join('');
  }
  function docFail() {
    const g = R.data.failGroups, rows = [];
    Object.keys(g).map(Number).sort((a, b) => a - b).forEach((k) => {
      rows.push({ sec: `Failed in ${k} subject${k > 1 ? 's' : ''} &mdash; ${g[k].length} student${g[k].length > 1 ? 's' : ''}` });
      g[k].forEach((r) => rows.push({ r }));
    });
    const pages = chunk(rows, 30);
    return pages.map((rs, p) => wrap('', `${head('FAIL LIST (BY NUMBER OF FAILED SUBJECTS)', examLine())}
      <table><tr><th>Roll</th><th class="l">Name</th><th>Trade</th><th class="l">Failed subjects (marks)</th></tr>
      ${rs.map((x) => x.sec ? `<tr class="sec"><td colspan="4">${x.sec}</td></tr>` : `<tr><td><b>${esc(x.r.roll)}</b></td><td class="l">${esc(x.r.name)}</td><td>${x.r.trade}</td><td class="l">${x.r.subjects.filter((s) => !s.pass).map((s) => `${SHORT[s.code]} <span class="${s.absent ? 'ab' : 'f'}">(${s.absent ? 'AB' : fmt(s.marks)})</span>`).join(', ')}</td></tr>`).join('') || '<tr><td colspan="4">No failed student.</td></tr>'}</table>${pfoot(p + 1, pages.length)}`, 'FailList_p' + (p + 1))).join('');
  }
  const GT = [['80 and above', 'A+', '5.0'], ['70 to 79', 'A', '4.0'], ['60 to 69', 'A-', '3.5'], ['50 to 59', 'B', '3.0'], ['40 to 49', 'C', '2.0'], ['33 to 39', 'D', '1.0'], ['0 to 32', 'F', '0.0']];
  // guilloche-style green border (one data-URI, injected once)
  // Border inspired by the BTEB transcript: olive band with a cream lace of hanging arches, diamonds and quatrefoil corners.
  function borderSvg(bw) {
    const band = bw ? '#ffffff' : '#b5ad7f', c = bw ? '#1a1a1a' : '#f6f1d8', ln = bw ? '#000000' : '#6b663b', w = bw ? 0.26 : 0.32;
    const unit = `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">
      <path d="M1.2 1.3Q6 -0.5 10.8 1.3"/><path d="M0.9 9C1.3 5 4.3 3.4 6 1.4C7.7 3.4 10.7 5 11.1 9"/><path d="M3 9C3.3 6.7 4.9 5.5 6 4.3C7.1 5.5 8.7 6.7 9 9"/>
      <path d="M0 7.6C1.6 7.1 2.4 6 2.7 4.7M12 7.6C10.4 7.1 9.6 6 9.3 4.7"/><circle cx="6" cy="6.7" r=".5"/><path d="M0 7.2L.75 8.2 0 9.2-.75 8.2Z"/></g>`;
    const corner = `<g><rect width="9" height="9" fill="${band}"/><g fill="none" stroke="${c}" stroke-width="${w}"><circle cx="3" cy="4.5" r="1.7"/><circle cx="6" cy="4.5" r="1.7"/><circle cx="4.5" cy="3" r="1.7"/><circle cx="4.5" cy="6" r="1.7"/><path d="M1.1 1.1L7.9 7.9M7.9 1.1L1.1 7.9"/></g><circle cx="4.5" cy="4.5" r=".6" fill="${c}"/></g>`;
    let u = '';
    const T = 18, L = 267 / 24, tx = 11 / 12, sy = L / 12;
    for (let i = 0; i < T; i++) {
      u += `<use href="#u" transform="translate(${6 + i * 11},6) scale(${tx},1)"/>`;                          // top: apex outward (up)
      u += `<use href="#u" transform="translate(${6 + (i + 1) * 11},291) rotate(180) scale(${tx},1)"/>`;       // bottom
    }
    for (let i = 0; i < 24; i++) {
      u += `<use href="#u" transform="translate(6,${15 + (i + 1) * L}) rotate(-90) scale(${sy},1)"/>`;         // left
      u += `<use href="#u" transform="translate(204,${15 + i * L}) rotate(90) scale(${sy},1)"/>`;              // right
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" preserveAspectRatio="none"><defs><g id="u">${unit}</g><g id="k">${corner}</g></defs>
      <path fill-rule="evenodd" fill="${band}" d="M6 6h198v285H6z M15 15h180v267H15z"/>
      ${u}<use href="#k" transform="translate(6,6)"/><use href="#k" transform="translate(195,6)"/><use href="#k" transform="translate(6,282)"/><use href="#k" transform="translate(195,282)"/>
      <rect x="6" y="6" width="198" height="285" fill="none" stroke="${ln}" stroke-width=".45"/><rect x="15" y="15" width="180" height="267" fill="none" stroke="${ln}" stroke-width=".45"/><rect x="15.9" y="15.9" width="178.2" height="265.2" fill="none" stroke="${bw ? '#000' : '#e9e3c2'}" stroke-width=".2"/></svg>`;
  }
  function injectBorder() {
    if (document.getElementById('rbd')) return;
    const u = (bw) => `url("data:image/svg+xml;utf8,${encodeURIComponent(borderSvg(bw))}")`;
    const st = document.createElement('style'); st.id = 'rbd';
    st.textContent = `.bt .bd{background:${u(false)} center/100% 100% no-repeat}.bt.bw .bd{background:${u(true)} center/100% 100% no-repeat}`;
    document.head.appendChild(st);
  }
  function one(r, n) {
    const I = inst(), ex = R.extras[String(r.roll)] || {}, ok = r.result === 'PASS', dash = '<em class="nd">&mdash;</em>';
    const sm = R.showMarks, up = (x) => esc(String(x || '').toUpperCase());
    const dist = String(I.address || '').split(',').pop().trim();
    const grow = (s) => `<tr><td>${s.code}</td><td class="l">${esc(enName(s.code, s.name))}</td>${sm ? `<td>${s.fm}</td><td class="${s.absent || !s.pass ? 'f' : ''}">${s.absent ? 'AB' : fmt(s.marks)}</td>` : ''}<td class="${s.pass ? '' : 'f'}">${s.grade}</td><td>${fx(s.gp)}</td></tr>`;
    const o = r.optional, oHas = !o.absent;
    const cg = '<colgroup><col style="width:15mm"><col>' + (sm ? '<col style="width:14mm"><col style="width:18mm">' : '') + '<col style="width:15mm"><col style="width:15mm"></colgroup>';
    const yr = R.cls === 12 ? 'SECOND' : 'FIRST';
    return wrap('bt', `<div class="bd"></div><img class="wm" src="assets/logo_A_circular.png" alt=""><div class="z">
      <div class="hd"><img src="assets/logo_A_circular.png" alt=""><div><h1>${esc(I.name_en)}</h1><div class="at">ACADEMIC MARKSHEET</div></div></div>
      <div class="sl">SL No- IATC<b>${String(n).padStart(4, '0')}</b></div>
      <div class="ex">HSC (BUSINESS MANAGEMENT AND TECHNOLOGY) ${yr} YEAR ${up(I.exam)}, ${esc(I.year)}${I.held ? `<span>Held in ${esc(I.held)}</span>` : ''}</div>
      <div class="mid"><div class="kvv">
        <div><span>Specialization</span><i>:</i><b>${r.trade} - ${TRADE_NAME[r.trade]}</b></div>
        <div><span>Name</span><i>:</i><b>${up(r.name)}</b></div>
        <div><span>Father's Name</span><i>:</i><b>${up(ex.father) || dash}</b></div>
        <div><span>Mother's Name</span><i>:</i><b>${up(ex.mother) || dash}</b></div>
        <div><span>Roll No</span><i>:</i><b>${esc(r.roll)}</b></div>
        <div><span>Registration No</span><i>:</i><b>${esc(ex.reg) || dash}<u>Session</u><i>:</i> ${esc(ex.session) || dash}</b></div>
        <div><span>Institute Name</span><i>:</i><b>${esc(I.code)} - ${esc(I.name_en)}, ${esc(dist)}</b></div></div>
        <table class="gt"><tr><th>Range of Marks<br>(Percentage)</th><th>Grade</th><th>Point</th></tr>${GT.map((g) => `<tr><td>${g[0]}</td><td>${g[1]}</td><td>${g[2]}</td></tr>`).join('')}</table></div>
      <div class="tw"><table class="mt">${cg}<tr><th>Code</th><th class="l">Subjects</th>${sm ? '<th>Full<br>Marks</th><th>Marks<br>Obtained</th>' : ''}<th>Letter<br>Grade</th><th>Grade<br>Point</th></tr>${r.subjects.map(grow).join('')}</table></div>
      <div class="gpa"><span>GPA without optional subject:</span><div>${ok ? fx(r.gpaWithout) : '----'}</div></div>
      <div class="tw op"><table class="mt op">${cg}<tr><th class="l" colspan="${sm ? 6 : 4}">Optional Subject</th></tr>${oHas ? grow(o) : `<tr><td></td><td></td>${sm ? '<td></td><td></td>' : ''}<td></td><td></td></tr>`}</table></div>
      <div class="gpa"><span>GPA with optional subject:</span><div>${ok ? fx(r.gpaWith) : '----'}</div></div>
      <div class="tot">${sm ? `<div><span>Total Marks</span><b>${fmt(r.totalMarks)} / ${r.fullMarks}</b></div><div><span>Percentage</span><b>${fmt(r.percent)}%</b></div>` : ''}<div><span>Merit Position</span><b>${r.position || '&mdash;'}</b></div><div><span>Result</span><b class="${ok ? '' : 'bad'}">${ok ? 'PASSED' : 'FAILED'}</b></div></div>
      <div class="ft"><div class="dt"><div>Date of Publication of Result: ${esc(R.pub)}</div><div>Date of Issue: ${esc(R.pub)}</div></div>
      <div class="sg3"><div>Compared by</div><div>Exam Controller<br>${esc(I.controller)}</div><div>Principal (Acting)<br>${esc(I.principal)}<br>${esc(I.name_en)}</div></div></div></div>`, 'Marksheet_' + r.roll + '_' + String(r.name || '').trim().replace(/\s+/g, '_'));
  }
  function docMarks() {
    const q = R.q.trim().toLowerCase();
    const list = R.data.results.slice().sort(byRoll);
    return list.map((r, i) => ({ r, n: i + 1 })).filter(({ r }) => !q || (String(r.roll) + ' ' + r.name).toLowerCase().includes(q)).map(({ r, n }) => one(r, n)).join('') || '<div class="rnote">No student matches.</div>';
  }
  function docHeld() {
    const h = R.data.held;
    return (h.length ? h.map((x) => `<div class="hcard"><div style="flex:1"><b>${esc(x.roll)} &middot; ${esc(x.name)}</b><small>${esc(x.reason)}</small><div class="hm">${esc(x.message)}</div></div></div>`).join('') : '<div class="rnote">No held result.</div>');
  }
  const DOCS = { tab: docTab, sum: docSummary, merit: docMerit, fail: docFail, ms: docMarks, held: docHeld };

  // ------------------------------------------------------------ UI
  // function uploadCard() {
  //   return `<div class="glass rup"><svg viewBox="0 0 24 24"><path d="M12 16V4m0 0l-4 4m4-4l4 4"/><path d="M4 15v3a2 2 0 002 2h12a2 2 0 002-2v-3"/></svg>
  //     <h2>Upload marks file</h2><p>Excel (.xlsx) or CSV. One row per student, one column per subject (BAN, ENG, COA-1 &hellip;). Stays on this computer.</p>
  //     <label class="rb pri lg" style="display:inline-block"><input type="file" id="rfile" accept=".xlsx,.csv" hidden>Choose file</label>
  //     ${R.table && R.needCls ? `<div style="margin-top:18px"><div class="seg"><button class="sg" data-r="cls11">1st Year</button><button class="sg" data-r="cls12">2nd Year</button></div></div>` : ''}
  //     <div class="rerr">${esc(R.err)}</div></div>`;
  // }


function uploadCard() {
    return `
    <div class="glass rup">
        <svg viewBox="0 0 24 24">
            <path d="M12 16V4m0 0l-4 4m4-4l4 4"/>
            <path d="M4 15v3a2 2 0 002 2h12a2 2 0 002-2v-3"/>
        </svg>

        <h2>Upload marks file</h2>

        <p>
            Excel (.xlsx) or CSV. One row per student,
            one column per subject (BAN, ENG, COA-1 &hellip;).
            Stays on this computer.
        </p>

        <label class="rb pri lg" style="display:inline-block">
            <input type="file" id="rfile" accept=".xlsx,.csv" hidden>
            Choose file
        </label>

        ${R.table && R.needCls ? `
            <div style="margin-top:18px">
                <div class="seg">
                    <button class="sg" data-r="cls11">1st Year</button>
                    <button class="sg" data-r="cls12">2nd Year</button>
                </div>
            </div>
        ` : ''}

        <div class="rerr">${esc(R.err)}</div>
    </div>

    <!-- STUDENT MARKS TABLE -->

    <div class="glass rup marks-preview">

        <h2>STUDENT MARKS SHEET</h2>
        <p>Subject Wise Marks Entry Table Design Template</p>

        <div class="marks-table-wrapper">

            <table class="marks-table">

                <thead>
                    <tr>
                        <th rowspan="2">ROLL</th>
                        <th rowspan="2">STUDENT NAME</th>
                        <th rowspan="2">FATHER'S NAME</th>
                        <th rowspan="2">MOTHER'S NAME</th>
                        <th rowspan="2">REG</th>
                        <th rowspan="2">SESSION</th>
                        <th rowspan="2">TRADE</th>
                       
                       
                    </tr>

                    <tr>
                        <th>BAN</th>
                        <th>ENG</th>
                        <th>COA-1</th>
                        <th>B.MATH</th>
                        <th>ACC</th>
                        <th>ECO</th>
                        <th>BUSI</th>
                        <th>MARK</th>
                        <th>CAS-1</th>
                        <th>FCS</th>
                        <th>DT-1</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>01</td>
                        <td>Student Name</td>
                        <td>Father Name</td>
                        <td>Mother Name</td>
                        <td>123456</td>
                        <td>2025-26</td>
                        <td>Computer</td>
                        <td contenteditable="true">75</td>
                        <td contenteditable="true">68</td>
                        <td contenteditable="true">80</td>
                        <td contenteditable="true">72</td>
                        <td contenteditable="true">78</td>
                        <td contenteditable="true">70</td>
                        <td contenteditable="true">75</td>
                        <td contenteditable="true">80</td>
                        <td contenteditable="true">72</td>
                        <td contenteditable="true">70</td>
                        <td contenteditable="true">85</td>
                        </tr>

                    <tr>
                        <td>02</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td contenteditable="true"></td>
                        <td contenteditable="true"></td>
                        <td contenteditable="true"></td>
                        <td contenteditable="true"></td>
                        <td contenteditable="true"></td>
                        <td contenteditable="true"></td>
                        <td contenteditable="true"></td>
                        <td contenteditable="true"></td>
                        <td contenteditable="true"></td>
                        <td contenteditable="true"></td>
                        <td contenteditable="true"></td>
                        
                    </tr>
                </tbody>

            </table>
        </div>
    </div>

    <style>
        .marks-preview {
            margin-top: 25px;
            padding: 20px;
            overflow: hidden;
        }

        .marks-preview h2 {
            text-align: center;
            color: #ffffff;
        }

        .marks-table-wrapper {
            width: 100%;
            overflow-x: auto;
            margin-top: 20px;
            border: 2px solid #174b8b;
            border-radius: 8px;
            background: #fff;
        }

        .marks-table {
            width: max-content;
            min-width: 100%;
            border-collapse: collapse;
            background: #ffffff;
            color: #172b4d;
        }

        .marks-table th {
            background: #0878d1;
            color: #ffffff;
            border: 1px solid #ffffff;
            outline: 1px solid #07549a;
            padding: 13px 15px;
            text-align: center;
            white-space: nowrap;
            font-size: 13px;
            font-weight: bold;
        }

        .marks-table thead tr:first-child th {
            background: #064b91;
            font-size: 14px;
        }

        .marks-table td {
            border: 1px solid #7896b8;
            padding: 11px 13px;
            min-width: 85px;
            height: 40px;
            text-align: center;
            white-space: nowrap;
            background: #ffffff;
        }

        .marks-table td:nth-child(2),
        .marks-table td:nth-child(3),
        .marks-table td:nth-child(4) {
            min-width: 150px;
            text-align: left;
        }

        .marks-table tbody tr:nth-child(even) td {
            background: #eaf3ff;
        }

        .marks-table tbody tr:hover td {
            background: #fff0b3;
        }

        .marks-table td[contenteditable="true"] {
            cursor: text;
        }

        .marks-table td[contenteditable="true"]:focus {
            outline: 2px solid #ff9800;
            outline-offset: -2px;
            background: #fff5cc !important;
        }
    </style>
    `;
}




  function pill(v, l, c) { return `<div class="glass pill ${c || ''}"><b>${v}</b><span>${l}</span></div>`; }
  function body() {
    const d = R.data, res = d.results, pass = res.filter((r) => r.result === 'PASS').length, I = inst();
    const tabs = [['tab', 'Tabulation'], ['sum', 'Total Marksheet'], ['merit', 'Merit List'], ['fail', 'Fail List'], ['ms', 'Marksheets']];
    const nUn = R.detect.unmatched.length;
    return `<div class="pills">${pill(res.length, 'Published')}${pill(pass, 'Passed', 'grn')}${pill(res.length - pass, 'Failed')}${pill(d.notAppeared.length, 'Did not appear')}${d.held.length ? pill(d.held.length, 'Held', 'red') : ''}</div>
      ${d.held.length ? `<div class="rhold">${d.held.length} result${d.held.length > 1 ? 's' : ''} held &mdash; ${esc(d.held[0].message)}. See the red tab.</div>` : ''}
      <div class="glass rcard"><div class="row">
        <div><label>Class</label><div class="seg"><button class="sg ${R.cls === 11 ? 'act' : ''}" data-r="cls11">1st Year</button><button class="sg ${R.cls === 12 ? 'act' : ''}" data-r="cls12">2nd Year</button></div></div>
        <div class="fld"><label>Exam</label><input type="text" data-rf="exam" value="${esc(I.exam)}"></div>
        <div class="fld" style="flex:0 1 90px"><label>Year</label><input type="text" data-rf="year" value="${esc(I.year)}"></div>
        <div class="fld" style="flex:0 1 130px"><label>Publication date</label><input type="text" data-rf="pub" value="${esc(R.pub)}"></div>
        <div class="fld"><label>Principal</label><input type="text" data-rf="principal" value="${esc(I.principal)}"></div>
        <div class="fld"><label>Exam controller</label><input type="text" data-rf="controller" value="${esc(I.controller)}"></div>
        <div class="fld"><label>Held in (optional)</label><input type="text" data-rf="held" placeholder="e.g. December 2026" value="${esc(I.held || '')}"></div>
        <div><label>Print</label><div class="seg"><button class="sg ${R.bw ? 'act' : ''}" data-r="pm:bw">Black &amp; White</button><button class="sg ${R.bw ? '' : 'act'}" data-r="pm:col">Colour</button></div></div>
        <label class="tg"><input type="checkbox" data-rf="showMarks" ${R.showMarks ? 'checked' : ''}><i></i><span>Marks on marksheet</span></label></div>
        <div class="rnote ${nUn ? 'warn' : ''}">${esc(R.fname)} &middot; class read from column names (${Object.keys(R.detect.map).length} subject columns matched)${nUn ? ' &middot; not matched: ' + esc(R.detect.unmatched.join(', ')) : ''}</div></div>
      <div class="tabs noprint"><div class="seg">${tabs.map(([k, t]) => `<button class="sg ${R.tab === k ? 'act' : ''}" data-r="tab:${k}">${t}</button>`).join('')}${d.held.length ? `<button class="sg red ${R.tab === 'held' ? 'act' : ''}" data-r="tab:held">Held<i>${d.held.length}</i></button>` : ''}</div>
      ${R.tab === 'ms' ? `<div class="fld" style="flex:0 1 220px"><input type="text" id="rq" placeholder="Search roll or name" value="${esc(R.q)}" style="padding:10px 14px;border-radius:999px;border:1px solid rgba(20,40,80,.14);width:100%;font:inherit"></div>` : ''}</div>
      <div class="docs" id="docs">${DOCS[R.tab]()}</div>`;
  }
  function render() {
    injectBorder();
    document.body.classList.add('rv');
    $('#app').innerHTML = `<div class="rv-wrap"><div class="glass rbar noprint"><button class="rb" data-r="home">&lsaquo; Home</button><div class="rt"><b>Results</b><span>Tabulation &middot; Merit &middot; Marksheets</span></div>${R.data ? '<button class="rb" data-r="change">Change file</button><button class="rb pri" data-r="print">Print</button>' : ''}</div>${R.data ? body() : uploadCard()}</div>`;
    fit();
  }
  function renderDocs() { const d = $('#docs'); if (d && R.data) { d.innerHTML = DOCS[R.tab](); fit(); } }
  function fit() {
    const d = $('#docs'); if (!d) return;
    const w = d.clientWidth - 6, pw = R.tab === 'tab' ? 1123 : 794;
    d.style.setProperty('--z', Math.min(1, w / pw).toFixed(3));
  }

  document.addEventListener('click', (e) => {
    if (!R.active) return;
    const b = e.target.closest('[data-r]'); if (!b) return;
    const a = b.dataset.r;
    if (a === 'home') { R.active = false; document.body.classList.remove('rv'); R.home && R.home(); }
    else if (a === 'print') (window.IATCExport ? window.IATCExport.print() : window.print());
    else if (a === 'change') { R.data = null; R.table = null; R.fname = ''; R.err = ''; R.needCls = false; render(); }
    else if (a === 'cls11' || a === 'cls12') { R.forceCls = a === 'cls11' ? 11 : 12; run(); render(); }
    else if (a === 'pm:bw' || a === 'pm:col') { R.bw = a === 'pm:bw'; render(); }
    else if (a.startsWith('tab:')) { R.tab = a.slice(4); render(); }
  });
  document.addEventListener('change', (e) => {
    if (!R.active) return;
    const t = e.target;
    if (t.id === 'rfile') loadFile(t.files[0]);
    else if (t.dataset && t.dataset.rf) {
      if (t.dataset.rf === 'pub') R.pub = t.value; else if (t.dataset.rf === 'showMarks') R.showMarks = t.checked; else saveInst(t.dataset.rf, t.value);
      renderDocs();
    }
  });
  document.addEventListener('input', (e) => { if (R.active && e.target.id === 'rq') { R.q = e.target.value; renderDocs(); } });
  window.addEventListener('resize', () => R.active && fit());
  window.addEventListener('dragover', (e) => R.active && e.preventDefault());
  window.addEventListener('drop', (e) => { if (R.active) { e.preventDefault(); if (e.dataTransfer.files[0]) loadFile(e.dataTransfer.files[0]); } });

  window.IATCResultsUI = { open(o) { R.home = o && o.home; R.active = true; window.scrollTo(0, 0); render(); }, _state: R };
})();
