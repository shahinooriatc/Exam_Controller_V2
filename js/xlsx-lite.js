/* Minimal offline .xlsx / .csv reader (no libraries). */
(function (root) {
  const dec = new TextDecoder('utf-8');
  async function inflateRaw(u8) {
    const ds = new DecompressionStream('deflate-raw');
    const s = new Blob([u8]).stream().pipeThrough(ds);
    return new Uint8Array(await new Response(s).arrayBuffer());
  }
  async function unzip(buf) {
    const u8 = new Uint8Array(buf), dv = new DataView(buf);
    let e = u8.length - 22;
    while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('এটি সঠিক Excel (.xlsx) ফাইল নয়');
    const n = dv.getUint16(e + 10, true);
    let p = dv.getUint32(e + 16, true);
    const files = {};
    for (let i = 0; i < n; i++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true);
      const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
      const lho = dv.getUint32(p + 42, true);
      const name = dec.decode(u8.subarray(p + 46, p + 46 + nl));
      files[name] = { method, csize, lho };
      p += 46 + nl + xl + cl;
    }
    return async function read(name) {
      const f = files[name];
      if (!f) return null;
      const nl = dv.getUint16(f.lho + 26, true), xl = dv.getUint16(f.lho + 28, true);
      const start = f.lho + 30 + nl + xl;
      const data = u8.subarray(start, start + f.csize);
      const out = f.method === 0 ? data : await inflateRaw(data);
      return dec.decode(out);
    };
  }
  const unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&amp;/g, '&');
  const texts = x => { let o = ''; x.replace(/<t\b[^>]*>([\s\S]*?)<\/t>/g, (_, t) => { o += t; }); return unesc(o); };
  const colIdx = ref => { const m = /^([A-Z]+)/.exec(ref)[1]; let n = 0; for (const ch of m) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };
  const attr = (a, k) => { const m = new RegExp('\\b' + k + '="([^"]*)"').exec(a); return m ? unesc(m[1]) : null; };

  async function readXlsx(buf) {
    const read = await unzip(buf);
    const wb = await read('xl/workbook.xml');
    if (!wb) throw new Error('এটি সঠিক Excel (.xlsx) ফাইল নয়');
    const rels = (await read('xl/_rels/workbook.xml.rels')) || '';
    const relMap = {};
    rels.replace(/<Relationship\b([^>]*?)\/?>/g, (_, a) => { relMap[attr(a, 'Id')] = attr(a, 'Target'); });
    let shared = [];
    const ss = await read('xl/sharedStrings.xml');
    if (ss) ss.replace(/<si\b[^>]*>([\s\S]*?)<\/si>/g, (_, x) => { shared.push(texts(x.replace(/<rPh\b[\s\S]*?<\/rPh>/g, ''))); });
    const sheets = [];
    const list = [];
    wb.replace(/<sheet\b([^>]*?)\/?>/g, (_, a) => list.push({ name: attr(a, 'name'), rid: attr(a, 'r:id') }));
    for (const sh of list) {
      let t = relMap[sh.rid] || '';
      t = t.startsWith('/') ? t.slice(1) : 'xl/' + t;
      const xml = await read(t);
      if (!xml) continue;
      const rows = [];
      xml.replace(/<row\b[^>]*?(?:\/>|>([\s\S]*?)<\/row>)/g, (_, body) => {
        const r = [];
        (body || '').replace(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g, (_, a, inner) => {
          const ref = attr(a, 'r'), ty = attr(a, 't');
          let v = '';
          inner = inner || '';
          if (ty === 'inlineStr') v = texts(inner);
          else {
            const m = /<v>([\s\S]*?)<\/v>/.exec(inner);
            if (m) v = ty === 's' ? (shared[+m[1]] || '') : ty === 'b' ? (m[1] === '1' ? 'TRUE' : 'FALSE') : unesc(m[1]);
          }
          r[ref ? colIdx(ref) : r.length] = v;
        });
        rows.push(Array.from(r, x => x === undefined ? '' : x));
      });
      sheets.push({ name: sh.name, rows });
    }
    return sheets;
  }

  function readCsv(text) {
    if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
    const rows = []; let r = [], f = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ',') { r.push(f); f = ''; }
      else if (c === '\n') { r.push(f); rows.push(r); r = []; f = ''; }
      else if (c !== '\r') f += c;
    }
    if (f !== '' || r.length) { r.push(f); rows.push(r); }
    return [{ name: 'CSV', rows }];
  }

  /* rows -> {headers, rows} ; first non-empty row is the header */
  function toTable(rows) {
    const clean = rows.filter(r => r.some(x => String(x).trim() !== ''));
    if (!clean.length) return { headers: [], rows: [] };
    const headers = clean[0].map(h => String(h).trim());
    const body = clean.slice(1).map(r => headers.map((_, i) => String(r[i] === undefined ? '' : r[i]).trim()));
    return { headers, rows: body };
  }

  async function readFile(file) {
    const name = file.name.toLowerCase();
    if (name.endsWith('.xlsx')) return readXlsx(await file.arrayBuffer());
    if (name.endsWith('.csv')) return readCsv(dec.decode(await file.arrayBuffer()));
    throw new Error('শুধু .xlsx বা .csv ফাইল দিন');
  }
  root.XL = { readFile, readXlsx, readCsv, toTable };
})(typeof window !== 'undefined' ? window : globalThis);
