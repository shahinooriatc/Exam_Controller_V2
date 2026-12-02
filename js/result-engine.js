/* IATC Result Engine v0.1 — pure calculation, no UI. Works in browser (window.IATCResult) and Node. */
(function (root) {
  'use strict';

  // ---- Subject config (codes from requirements doc) ----
  // fm = exam full marks. kind: 'C' compulsory, 'T' trade subject.
  const SUBJECTS = {
    11: [
      { code: '21811', bn: 'বাংলা-১', fm: 60, kind: 'C' },
      { code: '21812', bn: 'ইংরেজি-১', fm: 60, kind: 'C' },
      { code: '21813', bn: 'কম্পিউটার অফিস অ্যাপ্লিকেশন-১', fm: 30, kind: 'C' },
      { code: '21814', bn: 'ব্যবসায় গণিত ও পরিসংখ্যান', fm: 45, kind: 'C' },
      { code: '21815', bn: 'হিসাববিজ্ঞান নীতি ও প্রয়োগ-১', fm: 45, kind: 'C' },
      { code: '21816', bn: 'অর্থনীতি ও বাণিজ্যিক ভূগোল', fm: 60, kind: 'C' },
      { code: '21817', bn: 'ব্যবসায় সংগঠন ও ব্যবস্থাপনা-১', fm: 60, kind: 'C' },
      { code: '21818', bn: 'মার্কেটিং নীতি ও প্রয়োগ-১', fm: 60, kind: 'C' },
      { code: '23118', bn: 'Computerized Accounting System-I', fm: 60, kind: 'T' },
      { code: '23218', bn: 'Financial Customer Services-I', fm: 60, kind: 'T' },
      { code: '23318', bn: 'Digital Technology in Business-I', fm: 60, kind: 'T' }
    ],
    12: [
      { code: '21821', bn: 'বাংলা-২', fm: 60, kind: 'C' },
      { code: '21822', bn: 'ইংরেজি-২', fm: 60, kind: 'C' },
      { code: '21823', bn: 'কম্পিউটার অফিস অ্যাপ্লিকেশন-২', fm: 30, kind: 'C' },
      { code: '21824', bn: 'বিজনেস ইংলিশ অ্যান্ড কমিউনিকেশন', fm: 45, kind: 'C' },
      { code: '21825', bn: 'হিসাববিজ্ঞান নীতি ও প্রয়োগ-২', fm: 45, kind: 'C' },
      { code: '21826', bn: 'অফিস ম্যানেজমেন্ট', fm: 45, kind: 'C' },
      { code: '21827', bn: 'ব্যবসায় সংগঠন ও ব্যবস্থাপনা-২', fm: 60, kind: 'C' },
      { code: '21828', bn: 'মার্কেটিং নীতি ও প্রয়োগ-২', fm: 60, kind: 'C' },
      { code: '23128', bn: 'Computerized Accounting System-II', fm: 60, kind: 'T' },
      { code: '23228', bn: 'Financial Customer Services-II', fm: 60, kind: 'T' },
      { code: '23328', bn: 'Digital Technology in Business-II', fm: 60, kind: 'T' }
    ]
  };

  // trade code -> [elective suffix key, optional suffix key] ; keys: CAS / FCS / DTB
  const TRADES = {
    31: { name: 'Computerized Accounting Systems', elective: 'CAS', optional: 'DTB' },
    32: { name: 'Financial Practices', elective: 'FCS', optional: 'DTB' },
    33: { name: 'Digital Technology in Business', elective: 'DTB', optional: 'FCS' }
  };
  const TRADE_SUBJ = { 11: { CAS: '23118', FCS: '23218', DTB: '23318' }, 12: { CAS: '23128', FCS: '23228', DTB: '23328' } };

  const PASS_PCT = 33;
  const GRADES = [
    [80, 'A+', 5.0], [70, 'A', 4.0], [60, 'A-', 3.5], [50, 'B', 3.0], [40, 'C', 2.0], [33, 'D', 1.0], [0, 'F', 0.0]
  ];

  function gradeOf(pct) {
    for (const [min, g, gp] of GRADES) if (pct >= min) return { grade: g, gp };
    return { grade: 'F', gp: 0 };
  }
  const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

  function isAbsent(v) {
    if (v === null || v === undefined) return true;
    const s = String(v).trim().toLowerCase();
    return s === '' || s === 'ab' || s === 'a' || s === 'absent' || s === '-';
  }

  function subjectMap(cls) {
    const m = {};
    SUBJECTS[cls].forEach((s) => (m[s.code] = s));
    return m;
  }

  /** Subjects a given trade student sits: 8 compulsory + elective (main) + optional. */
  function subjectsFor(cls, trade) {
    const t = TRADES[trade];
    if (!t) throw new Error('Unknown trade: ' + trade);
    const comp = SUBJECTS[cls].filter((s) => s.kind === 'C');
    const map = subjectMap(cls);
    const el = map[TRADE_SUBJ[cls][t.elective]];
    const op = map[TRADE_SUBJ[cls][t.optional]];
    return { main: comp.concat([el]), optional: op };
  }

  /**
   * student: { roll, name, cls (11|12), trade (31|32|33), marks: { [subjectCode]: number|'Ab'|'' } }
   * opts: { includeOptionalInTotal: false }
   */
  function evaluateStudent(student, opts) {
    opts = opts || {};
    const { main, optional } = subjectsFor(student.cls, student.trade);
    const warnings = [];

    function one(sub) {
      const raw = student.marks[sub.code];
      if (isAbsent(raw)) {
        return { code: sub.code, name: sub.bn, fm: sub.fm, marks: null, absent: true, pct: 0, grade: 'F', gp: 0, pass: false };
      }
      const marks = Number(raw);
      if (Number.isNaN(marks) || marks < 0 || marks > sub.fm) {
        warnings.push(`${sub.code}: invalid marks "${raw}" (0-${sub.fm})`);
        return { code: sub.code, name: sub.bn, fm: sub.fm, marks: null, absent: true, invalid: true, pct: 0, grade: 'F', gp: 0, pass: false };
      }
      const pct = (marks / sub.fm) * 100;
      const g = gradeOf(pct);
      return { code: sub.code, name: sub.bn, fm: sub.fm, marks, absent: false, pct: round2(pct), grade: g.grade, gp: g.gp, pass: g.grade !== 'F' };
    }

    const mainRes = main.map(one);
    const optRes = one(optional);
    const failed = mainRes.filter((r) => !r.pass);
    const passed = failed.length === 0;

    const totalMarks = mainRes.reduce((a, r) => a + (r.marks || 0), 0) + (opts.includeOptionalInTotal ? optRes.marks || 0 : 0);
    const fullMarks = main.reduce((a, s) => a + s.fm, 0) + (opts.includeOptionalInTotal ? optional.fm : 0);
    const sumGP = mainRes.reduce((a, r) => a + r.gp, 0);
    const optBonus = Math.max(0, optRes.gp - 2);
    const gpaWithout = passed ? Math.min(5, round2(sumGP / main.length)) : 0;
    const gpaWith = passed ? Math.min(5, round2((sumGP + optBonus) / main.length)) : 0;

    return {
      roll: student.roll, name: student.name, cls: student.cls, trade: student.trade,
      subjects: mainRes, optional: optRes,
      totalMarks, fullMarks, percent: round2((totalMarks / fullMarks) * 100),
      result: passed ? 'PASS' : 'FAIL',
      failedCount: failed.length,
      failedSubjects: failed.map((r) => ({ code: r.code, name: r.name })),
      gpaWithout, gpaWith,
      letter: passed ? gradeFromGPA(gpaWith) : 'F',
      position: null, warnings
    };
  }

  function gradeFromGPA(gpa) {
    if (gpa >= 5) return 'A+';
    if (gpa >= 4) return 'A';
    if (gpa >= 3.5) return 'A-';
    if (gpa >= 3) return 'B';
    if (gpa >= 2) return 'C';
    if (gpa >= 1) return 'D';
    return 'F';
  }

  /** Position: per class, PASS only, by total marks desc, tie -> lower roll first. */
  function assignPositions(results) {
    [11, 12].forEach((cls) => {
      results
        .filter((r) => r.cls === cls && r.result === 'PASS')
        .sort((a, b) => b.totalMarks - a.totalMarks || String(a.roll).localeCompare(String(b.roll), undefined, { numeric: true }))
        .forEach((r, i) => (r.position = i + 1));
    });
    return results;
  }

  /** Fail list grouped by number of failed subjects: { 1: [...], 2: [...], ... } */
  function failGroups(results) {
    const g = {};
    results.filter((r) => r.result === 'FAIL').forEach((r) => {
      (g[r.failedCount] = g[r.failedCount] || []).push(r);
    });
    Object.keys(g).forEach((k) => g[k].sort((a, b) => String(a.roll).localeCompare(String(b.roll), undefined, { numeric: true })));
    return g;
  }

  /** Subject-wise stats for tabulation footer: appeared, pass, fail, highest, average. */
  function subjectStats(results, cls) {
    const stats = {};
    results.filter((r) => r.cls === cls).forEach((r) => {
      r.subjects.concat([r.optional]).forEach((s) => {
        const st = (stats[s.code] = stats[s.code] || { code: s.code, name: s.name, fm: s.fm, appeared: 0, pass: 0, fail: 0, absent: 0, highest: 0, sum: 0 });
        if (s.absent) { st.absent++; st.fail++; return; }
        st.appeared++; st.sum += s.marks; st.highest = Math.max(st.highest, s.marks);
        s.pass ? st.pass++ : st.fail++;
      });
    });
    Object.values(stats).forEach((s) => (s.average = s.appeared ? round2(s.sum / s.appeared) : 0));
    return stats;
  }

  /** True if the student has no marks at all (did not sit the exam -> excluded, not "fail"). */
  function hasNoMarks(st) { return Object.values(st.marks || {}).every(isAbsent); }

  /**
   * Infer trade from which trade-subject columns hold marks (CAS is read ONLY by trade 31).
   * Returns 31/32/33, or null if the marks alone cannot decide.
   */
  function inferTrade(st) {
    const m = st.marks, c = st.cls;
    const has = (k) => !isAbsent(m[TRADE_SUBJ[c][k]]);
    const cas = has('CAS'), fcs = has('FCS'), dtb = has('DTB');
    if (cas && !fcs) return 31;                 // CAS (+ optional DTB) -> accounting
    if (cas && fcs) return null;                // impossible combination -> needs a human
    if (fcs && !dtb) return 32;                 // only FCS -> Financial Practices
    return null;                                // DTB alone, or FCS+DTB -> 32 or 33
  }

  const HOLD_MSG = 'ট্রেড ও নম্বরের সমস্যার কারণে ফলাফল প্রকাশ (Published) করা হয়নি';

  /** Trade is the priority. Marks in a trade-subject column the student's trade does NOT read => problem. */
  function tradeConflict(st) {
    const t = TRADES[st.trade];
    if (!t) return null;
    const c = st.cls, allowed = [TRADE_SUBJ[c][t.elective], TRADE_SUBJ[c][t.optional]];
    const bad = Object.values(TRADE_SUBJ[c]).filter((code) => !allowed.includes(code) && !isAbsent(st.marks[code]));
    if (!bad.length) return null;
    const nm = subjectMap(c);
    return 'ট্রেড (' + t.name + ') অনুযায়ী এই বিষয়ে নম্বর থাকার কথা নয়: ' + bad.map((x) => nm[x].bn).join(', ');
  }

  function processAll(students, opts) {
    const notAppeared = [], held = [];
    const hold = (s, reason) => held.push({ roll: s.roll, name: s.name, cls: s.cls, trade: s.trade, reason, message: HOLD_MSG });
    students = students.filter((s) => {
      if (hasNoMarks(s)) { notAppeared.push(s); return false; }
      if (!TRADES[s.trade]) {                       // no trade written -> decide from the subjects
        const t = inferTrade(s);
        if (t) { s.trade = t; s.tradeInferred = true; }
        else { hold(s, 'ট্রেড লেখা নেই এবং নম্বর দেখে ট্রেড নির্ধারণ করা যায়নি'); return false; }
      }
      const cf = tradeConflict(s);                  // trade written -> trust it, check the marks
      if (cf) { hold(s, cf); return false; }
      return true;
    });
    const results = students.map((s) => { const r = evaluateStudent(s, opts); if (s.tradeInferred) r.tradeInferred = true; return r; });
    assignPositions(results);
    return { results, notAppeared, held, failGroups: failGroups(results), stats: { 11: subjectStats(results, 11), 12: subjectStats(results, 12) } };
  }


  // ---- Header detection: columns decide the class, NOT the file name ----
  // key -> [class-11 code, class-12 code]
  const COLS = {
    BAN: ['21811', '21821'], BANGLA: ['21811', '21821'], ENG: ['21812', '21822'], ENGLISH: ['21812', '21822'],
    COA: ['21813', '21823'], BMATH: ['21814', null], BENG: [null, '21824'], BUSINESSENGLISH: [null, '21824'],
    ACC: ['21815', '21825'], ACCOUNTING: ['21815', '21825'], ECO: ['21816', null], ECONOMICS: ['21816', null],
    OM: [null, '21826'], OFFICEMGT: [null, '21826'], OFFICEMANAGEMENT: [null, '21826'],
    BUSI: ['21817', '21827'], BUS: ['21817', '21827'], BO: ['21817', '21827'], MARK: ['21818', '21828'], MARKETING: ['21818', '21828'],
    CAS: ['23118', '23128'], FCS: ['23218', '23228'], DT: ['23318', '23328'], DTB: ['23318', '23328']
  };
  const norm = (h) => String(h == null ? '' : h).toUpperCase().replace(/[^A-Z0-9]/g, '');

  /** returns { key, suffixCls } for a header, or null. suffixCls: 11 / 12 / null (no suffix). */
  function parseHeader(h) {
    const n = norm(h);
    if (COLS[n]) return { key: n, suffixCls: null };
    let m = /^([A-Z]+?)(C?[12])$/.exec(n);
    if (m && COLS[m[1]]) return { key: m[1], suffixCls: m[2].endsWith('1') ? 11 : 12 };
    m = /^([A-Z]+?)II$/.exec(n);
    if (m && COLS[m[1]]) return { key: m[1], suffixCls: 12 };
    return null;
  }

  function detectColumns(headers, forceCls) {
    const votes = { 11: 0, 12: 0 }, parsed = [];
    let roll = -1, name = -1, trade = -1;
    headers.forEach((h, i) => {
      const n = norm(h);
      if (/^(ROLL|ROLLNO|ROLLNUMBER)$/.test(n)) return (roll = i);
      if (/^(NAME|STUDENTNAME|NAMEOFSTUDENT)$/.test(n)) return (name = i);
      if (/^(TRADE|TECHNOLOGY|DEPARTMENT)$/.test(n)) return (trade = i);
      const p = parseHeader(h);
      if (!p) return;
      parsed.push({ i, h, p });
      if (p.suffixCls) votes[p.suffixCls]++;
      else if (COLS[p.key][1] === null) votes[11]++;   // B.MATH / ECO exist only in 1st year
      else if (COLS[p.key][0] === null) votes[12]++;   // Business English / Office Mgt only in 2nd year
    });
    let cls = null;
    if (votes[11] && !votes[12]) cls = 11; else if (votes[12] && !votes[11]) cls = 12;
    const detected = cls;
    if (forceCls) cls = forceCls;
    const conflict = votes[11] > 0 && votes[12] > 0;
    const map = {}, unmatched = [];
    parsed.forEach(({ i, h, p }) => {
      const code = cls ? COLS[p.key][cls === 11 ? 0 : 1] : null;
      if (code) map[i] = code; else unmatched.push(h);
    });
    headers.forEach((h, i) => { if (![roll, name, trade].includes(i) && !map[i] && !unmatched.includes(h) && norm(h)) unmatched.push(h); });
    return { cls, detected, conflict, votes, roll, name, trade, map, unmatched };
  }

  /** Convert 2-D sheet rows (first row = headers) to student objects. Class comes from the columns. */
  function studentsFromSheet(rows, forceCls) {
    const d = detectColumns(rows[0], forceCls);
    const cls = forceCls || d.cls;
    if (!cls) throw new Error('Class could not be detected from column names');
    const tradeOf = (t) => {
      const x = String(t || '').toLowerCase();
      if (/digital/.test(x)) return 33; if (/comput/.test(x)) return 31; if (/financ/.test(x)) return 32; return null;
    };
    const students = rows.slice(1).filter((r) => r[d.roll] != null && r[d.roll] !== '').map((r) => {
      const marks = {};
      Object.entries(d.map).forEach(([i, code]) => (marks[code] = r[i]));
      return { roll: r[d.roll], name: d.name >= 0 ? r[d.name] : '', cls, trade: d.trade >= 0 ? tradeOf(r[d.trade]) : null, marks };
    });
    return { students, detect: d, cls };
  }

  const api = { HOLD_MSG, tradeConflict, detectColumns, studentsFromSheet, parseHeader, isAbsent, inferTrade, SUBJECTS, TRADES, GRADES, PASS_PCT, gradeOf, subjectsFor, evaluateStudent, assignPositions, failGroups, subjectStats, processAll };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.IATCResult = api;
})(typeof window !== 'undefined' ? window : globalThis);
