/* IATC Routine — exam routine (Bangla). Needs subjects.js. Opens from the "Routine" tile. */
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const LSK = 'iatc_routine';
  const BD = '০১২৩৪৫৬৭৮৯';
  const bd = (x) => String(x).replace(/\d/g, (d) => BD[d]);
  const WD = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];

  /* subject code -> Bangla name, read from subjects.js */
  const NAME = {};
  const S = window.SUBJ;
  if (S) {
    ['11', '12'].forEach((c) => {
      (S.compulsory[c] || []).forEach((x) => { NAME[x[0]] = x[1]; });
      Object.values(S.trade).forEach((t) => { if (t[c]) NAME[t[c][0]] = t[c][1]; });
    });
  }

  /* default day plan: same order as the previous exam. c11/c12 = subject codes */
  const PLAN = [
    ['2026-11-29', '13:00', ['21811'], ['21821']],
    ['2026-11-30', '13:00', ['21812'], ['21822']],
    ['2026-12-01', '12:00', ['21813'], ['21823']],
    ['2026-12-02', '13:00', ['21814'], ['21824']],
    ['2026-12-03', '13:00', ['21815'], ['21825']],
    ['2026-12-05', '13:00', ['21816'], ['21826']],
    ['2026-12-06', '13:00', ['21817'], ['21827']],
    ['2026-12-07', '13:00', ['21818'], ['21828']],
    ['2026-12-08', '13:00', ['23118', '23218'], ['23128', '23228']],
    ['2026-12-09', '13:00', ['23318'], ['23328']]
  ];
  const DEF = () => ({
    college: 'ইমরান আহমদ টেকনিক্যাল কলেজ',
    addr: 'কোম্পানীগঞ্জ, সিলেট',
    exam: 'প্রাক-নির্বাচনি পরীক্ষা-২০২৬',
    pub: '2026-11-10',
    ctrl: 'শাহিনুর আলম',
    ctrlT: 'পরীক্ষা নিয়ন্ত্রক',
    prin: 'মো. কামাল উদ্দিন',
    prinT: 'ভারপ্রাপ্ত অধ্যক্ষ',
    days: PLAN.map((p) => ({ d: p[0], s: '10:00', e: p[1], a: p[2], b: p[3] }))
  });
  function load() {
    try { const o = JSON.parse(localStorage.getItem(LSK) || 'null'); if (o && o.days && o.days.length) return Object.assign(DEF(), o); } catch (e) {}
    return DEF();
  }
  const R = { active: false, home: null, cfg: load() };
  const save = () => { try { localStorage.setItem(LSK, JSON.stringify(R.cfg)); } catch (e) {} };

  const parts = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? { y: +m[1], m: +m[2], d: +m[3] } : null; };
  const fmtDate = (iso) => { const p = parts(iso); return p ? bd(String(p.d).padStart(2, '0') + '/' + String(p.m).padStart(2, '0') + '/' + p.y) : ''; };
  const wday = (iso) => { const p = parts(iso); return p ? WD[new Date(p.y, p.m - 1, p.d).getDay()] : ''; };
  function fmtTime(t) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(t || ''); if (!m) return '';
    const h = +m[1], mi = m[2];
    const word = h < 12 ? 'সকাল' : h < 16 ? 'দুপুর' : h < 18 ? 'বিকাল' : 'সন্ধ্যা';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return word + ' ' + bd(h12) + ':' + bd(mi);
  }
  const subj = (codes) => codes.map((c) => `<div>${esc(NAME[c] || c)} <small>(${bd(c)})</small></div>`).join('');

  function css() {
    if ($('#rt-css')) return;
    const st = document.createElement('style'); st.id = 'rt-css';
    st.textContent = `
.rt-set{padding:14px;margin-bottom:14px}
.rt-set h3{margin:0 0 10px;font-size:15px}
.rt-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
.rt-set label{display:block;font-size:12px;color:#5a6785;margin-bottom:3px}
.rt-set input{width:100%;box-sizing:border-box;padding:9px 10px;border:1px solid #d5dbe8;border-radius:10px;font:inherit;background:#fff}
.rt-day{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:8px;align-items:end;padding:8px 0;border-top:1px solid #e6eaf3}
.rt-day .wd{font-size:12px;color:#14213a;grid-column:1/-1}
.rt-day .wd b.fr{color:#c0392b}
.rt-doc{display:block}
.rt-page{page:rt;width:794px;min-height:1000px;box-sizing:border-box;margin:0 auto;background:#fff;color:#000;padding:36px 44px;box-shadow:0 6px 28px rgba(20,33,58,.16);font-family:"Nirmala UI","Kalpurush","SolaimanLipi",serif}
.rt-head{text-align:center;position:relative}
.rt-head img{position:absolute;left:0;top:0;width:78px;height:78px}
.rt-head h1{margin:0;font-size:27px}
.rt-head .ad{font-size:14px;margin-top:2px}
.rt-head .ex{font-size:18px;font-weight:700;margin-top:6px}
.rt-head .rt{display:inline-block;margin-top:6px;padding:3px 26px;border:1.5px solid #000;border-radius:20px;font-weight:700;font-size:17px}
.rt-pub{text-align:right;font-size:13px;margin:10px 0 6px}
table.rt-t{width:100%;border-collapse:collapse;font-size:14px}
table.rt-t th,table.rt-t td{border:1.2px solid #000;padding:8px 8px;text-align:center;vertical-align:middle}
table.rt-t th{background:#eee;font-size:14px}
table.rt-t td.dt{white-space:nowrap}
table.rt-t td small{color:#333}
table.rt-t td div+div{margin-top:5px;padding-top:5px;border-top:1px dashed #666}
.rt-sg{display:flex;justify-content:space-between;margin-top:64px;font-size:14px;text-align:center}
.rt-sg div{min-width:190px;border-top:1.2px solid #000;padding-top:4px}
@page rt{size:A4 portrait;margin:10mm}
@media print{
 .rt-page{box-shadow:none;width:auto;min-height:0;padding:0;margin:0}
 .rt-doc{zoom:1!important}
}`;
    document.head.appendChild(st);
  }

  function page() {
    const c = R.cfg;
    const rows = c.days.map((d) => `<tr><td class="dt">${fmtDate(d.d)}<br>${wday(d.d)}</td><td>${fmtTime(d.s)}<br>থেকে<br>${fmtTime(d.e)}</td><td>${subj(d.a)}</td><td>${subj(d.b)}</td></tr>`).join('');
    return `<div class="rt-page"><div class="rt-head"><img src="assets/logo_A_circular.png" alt=""><h1>${esc(c.college)}</h1><div class="ad">${esc(c.addr)}</div><div class="ex">${esc(c.exam)}</div><div class="rt">রুটিন</div></div>
<div class="rt-pub">প্রকাশের তারিখ: ${fmtDate(c.pub)}</div>
<table class="rt-t"><thead><tr><th>তারিখ ও বার</th><th>সময়</th><th>একাদশ শ্রেণি</th><th>দ্বাদশ শ্রেণি</th></tr></thead><tbody>${rows}</tbody></table>
<div class="rt-sg"><div>${esc(c.ctrl)}<br>${esc(c.ctrlT)}</div><div>${esc(c.prin)}<br>${esc(c.prinT)}</div></div></div>`;
  }

  function fit() {
    const d = $('#rt-doc'); if (!d) return;
    d.style.zoom = Math.min(1, (d.parentElement.clientWidth - 8) / 794).toFixed(3);
  }
  function fld(k, label, type) {
    return `<div><label>${label}</label><input type="${type || 'text'}" data-f="${k}" value="${esc(R.cfg[k])}"></div>`;
  }
  function render() {
    css();
    document.body.classList.add('rv');
    const c = R.cfg;
    $('#app').innerHTML = `<div class="rv-wrap"><div class="glass rbar noprint"><button class="rb" data-rt="home">&lsaquo; Home</button><div class="rt"><b>Routine</b><span>Exam dates, times and subjects</span></div><button class="rb" data-rt="print">Print / PDF</button></div>
<div class="glass rt-set noprint"><h3>Heading</h3><div class="rt-g">${fld('college', 'কলেজের নাম')}${fld('addr', 'ঠিকানা')}${fld('exam', 'পরীক্ষার নাম')}${fld('pub', 'প্রকাশের তারিখ', 'date')}${fld('ctrl', 'পরীক্ষা নিয়ন্ত্রকের নাম')}${fld('ctrlT', 'পদবি')}${fld('prin', 'অধ্যক্ষের নাম')}${fld('prinT', 'পদবি')}</div></div>
<div class="glass rt-set noprint"><h3>Exam days (${bd(c.days.length)})</h3>${c.days.map((d, i) => `<div class="rt-day"><div class="wd" id="wd${i}"></div><div><label>তারিখ</label><input type="date" data-i="${i}" data-k="d" value="${esc(d.d)}"></div><div><label>শুরু</label><input type="time" data-i="${i}" data-k="s" value="${esc(d.s)}"></div><div><label>শেষ</label><input type="time" data-i="${i}" data-k="e" value="${esc(d.e)}"></div></div>`).join('')}
<div style="margin-top:10px"><button class="rb" data-rt="reset">Reset to default</button></div></div>
<div id="rt-wrap"><div class="rt-doc" id="rt-doc">${page()}</div></div></div>`;
    days();
    fit();
  }
  function days() {
    R.cfg.days.forEach((d, i) => {
      const e = $('#wd' + i); if (!e) return;
      const w = wday(d.d);
      e.innerHTML = `দিন ${bd(i + 1)}: <b class="${w === 'শুক্রবার' ? 'fr' : ''}">${w}${w === 'শুক্রবার' ? ' (শুক্রবার — সাধারণত ছুটি)' : ''}</b>`;
    });
  }
  function redoc() { const d = $('#rt-doc'); if (d) { d.innerHTML = page(); days(); fit(); } }

  document.addEventListener('click', (e) => {
    if (!R.active) return;
    const b = e.target.closest('[data-rt]'); if (!b) return;
    const a = b.dataset.rt;
    if (a === 'home') { R.active = false; document.body.classList.remove('rv'); R.home && R.home(); }
    else if (a === 'print') window.print();
    else if (a === 'reset') { R.cfg = DEF(); save(); render(); }
  });
  document.addEventListener('input', (e) => {
    if (!R.active) return;
    const t = e.target;
    if (t.dataset.f) { R.cfg[t.dataset.f] = t.value; save(); redoc(); }
    else if (t.dataset.k) { R.cfg.days[+t.dataset.i][t.dataset.k] = t.value; save(); redoc(); }
  });
  window.addEventListener('resize', () => R.active && fit());

  window.IATCRoutineUI = { open(o) { R.home = o && o.home; R.active = true; window.scrollTo(0, 0); render(); } };
})();
