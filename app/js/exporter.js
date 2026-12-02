/* IATC page exporter: tick pages, then Print / PDF / Image (PNG).
   Works on any A4 page element (.pg or .a4) inside #app. No libraries, fully offline.
   Page needs data-name (used for the file name). Add new modules by just rendering .a4 / .pg pages. */
(function () {
  'use strict';
  const SEL = '#app .pg, #app .a4';
  const keys = new Set();
  const opt = { sep: false, hd: false };
  let bar = null, busy = false;

  /* ---------- styles ---------- */
  const css = `
.pk{position:absolute;top:9px;left:9px;z-index:6;width:30px;height:30px;cursor:pointer;display:block;margin:0}
.pk input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;margin:0;z-index:2}
.pk i{position:absolute;inset:0;border-radius:9px;background:rgba(255,255,255,.72);border:1.5px solid rgba(40,60,100,.35);box-shadow:0 2px 8px rgba(20,40,80,.18);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:.15s}
.pk:hover i{border-color:#0a84ff}
.pk input:checked+i{background:#0a84ff;border-color:#0a84ff}
.pk input:checked+i::after{content:"";position:absolute;left:10px;top:5px;width:7px;height:13px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(45deg)}
.pg.sel,.a4.sel{outline:4px solid #0a84ff;outline-offset:-3px}
.xbar{position:fixed;left:0;right:0;margin:0 auto;width:max-content;bottom:14px;z-index:9999;display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap;justify-content:center;padding:8px 10px 8px 16px;border-radius:26px;background:rgba(255,255,255,.66);backdrop-filter:blur(24px) saturate(1.7);-webkit-backdrop-filter:blur(24px) saturate(1.7);border:1px solid rgba(255,255,255,.75);box-shadow:0 12px 40px rgba(20,40,80,.24),inset 0 1px 0 rgba(255,255,255,.9);font:600 13px/1.2 "Segoe UI",system-ui,Arial,sans-serif;color:#1d2433;max-width:calc(100vw - 20px)}
.xbar[hidden]{display:none}
.xbar label{display:inline-flex;align-items:center;gap:6px;cursor:pointer;user-select:none;font-weight:600}
.xbar input[type=checkbox]{width:16px;height:16px;accent-color:#0a84ff;margin:0}
.xbar .xn{color:#51607a;font-weight:600;min-width:104px}
.xbar .xsp{width:1px;height:20px;background:rgba(40,60,100,.18)}
.xbar button{font:inherit;border:1px solid rgba(40,60,100,.16);background:rgba(255,255,255,.8);color:#1d2433;padding:8px 14px;border-radius:999px;cursor:pointer;transition:.15s}
.xbar button:hover{background:#fff;box-shadow:0 2px 10px rgba(20,40,80,.14)}
.xbar button.pri{background:#0a84ff;border-color:#0a84ff;color:#fff}
.xbar button.pri:hover{background:#2a94ff}
.xbar button:disabled{opacity:.45;cursor:default;box-shadow:none}
.xbar .xs{color:#0a6adf}
.xbar .xs.err{color:#d93025}
body.xb{padding-bottom:92px}
@media print{.pk,.xbar{display:none!important}body.xb{padding-bottom:0}.pg.sel,.a4.sel{outline:none}
body.psel #app .pg:not(.sel),body.psel #app .a4:not(.sel){display:none!important}
body.psel .pgwrap:not(:has(.sel)){display:none!important}
.plast{break-after:auto!important;page-break-after:auto!important}}`;
  const st = document.createElement('style'); st.id = 'x-style'; st.textContent = css; document.head.appendChild(st);

  /* ---------- helpers ---------- */
  const pages = () => [...document.querySelectorAll(SEL)].filter((p) => !p.closest('[data-xhost]'));
  const chosen = () => pages().filter((p) => keys.has(p.dataset.name));
  const safe = (s) => String(s).replace(/[\\/:*?"<>|\r\n]+/g, ' ').replace(/\s+/g, '_').replace(/^_+|_+$/g, '').slice(0, 90) || 'page';
  const tick = () => new Promise((r) => setTimeout(r, 0));

  /* ---------- selection UI ---------- */
  function mount() {
    const ps = pages();
    if (!ps.length) { if (bar) bar.hidden = true; document.body.classList.remove('xb'); keys.clear(); return; }
    const seen = new Set();
    ps.forEach((p, i) => {
      let n = p.dataset.name || ('Page_' + String(i + 1).padStart(2, '0'));
      if (seen.has(n)) n += '_' + (i + 1);
      seen.add(n); p.dataset.name = n;
      let k = p.querySelector(':scope > .pk');
      if (!k) { k = document.createElement('label'); k.className = 'pk'; k.title = 'Select this page'; k.innerHTML = '<input type="checkbox"><i></i>'; p.appendChild(k); }
      const on = keys.has(n);
      p.classList.toggle('sel', on); k.firstChild.checked = on;
    });
    buildBar(); bar.hidden = false; document.body.classList.add('xb'); refresh();
  }
  function buildBar() {
    if (bar) return;
    bar = document.createElement('div'); bar.className = 'xbar'; bar.hidden = true;
    bar.innerHTML = `<label><input type="checkbox" id="x-all"><span>Select all</span></label><span class="xn" id="x-n"></span><button data-x="clear">Clear</button><span class="xsp"></span>
<label title="PDF: save every page as its own file (zipped)"><input type="checkbox" id="x-sep"><span>Separate files</span></label><label title="Sharper, larger files"><input type="checkbox" id="x-hd"><span>HD</span></label><span class="xsp"></span>
<button data-x="print">Print</button><button class="pri" data-x="pdf">PDF</button><button class="pri" data-x="img">Image</button><span class="xs" id="x-s"></span>`;
    document.body.appendChild(bar);
  }
  function refresh() {
    if (!bar) return;
    const ps = pages(), c = chosen().length;
    bar.querySelector('#x-n').textContent = c ? `${c} of ${ps.length} selected` : `${ps.length} page${ps.length > 1 ? 's' : ''}`;
    const all = bar.querySelector('#x-all'); all.checked = c === ps.length && c > 0; all.indeterminate = c > 0 && c < ps.length;
  }
  function status(msg, err) { const s = bar && bar.querySelector('#x-s'); if (s) { s.textContent = msg || ''; s.className = 'xs' + (err ? ' err' : ''); } }
  function lock(b) { busy = b; bar.querySelectorAll('button').forEach((x) => (x.disabled = b)); }

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.closest && t.closest('.pk')) {
      const p = t.closest('.pg,.a4'), n = p.dataset.name;
      if (t.checked) keys.add(n); else keys.delete(n);
      p.classList.toggle('sel', t.checked); refresh();
    } else if (t.id === 'x-all') {
      pages().forEach((p) => { if (t.checked) keys.add(p.dataset.name); else keys.delete(p.dataset.name); });
      mount();
    } else if (t.id === 'x-sep') opt.sep = t.checked;
    else if (t.id === 'x-hd') opt.hd = t.checked;
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-x]'); if (!b || busy) return;
    const a = b.dataset.x;
    if (a === 'clear') { keys.clear(); mount(); status(''); }
    else if (a === 'print') print();
    else if (a === 'pdf') exportPdf();
    else if (a === 'img') exportImages();
  });

  /* ---------- print ---------- */
  function print() {
    const c = chosen(), ps = pages();
    if (c.length) { document.body.classList.add('psel'); c[c.length - 1].classList.add('plast'); }
    const done = () => { document.body.classList.remove('psel'); ps.forEach((p) => p.classList.remove('plast')); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
  }

  /* ---------- page -> canvas ---------- */
  const SVGP = ['fill', 'fill-opacity', 'fill-rule', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'opacity', 'display', 'visibility', 'color'];
  function ctext(el, pseudo) { const cs = getComputedStyle(el, pseudo); let t = ''; for (let i = 0; i < cs.length; i++) { const k = cs[i]; t += k + ':' + cs.getPropertyValue(k) + ';'; } return t; }
  function ptext(el, pseudo) { const cs = getComputedStyle(el, pseudo); let t = ''; for (let i = 0; i < cs.length; i++) { const k = cs[i]; t += k + ':' + cs.getPropertyValue(k) + ';'; } return t; }
  function svgText(el) { const cs = getComputedStyle(el); return SVGP.map((k) => k + ':' + cs.getPropertyValue(k)).join(';'); }

  const blobToData = (b) => new Promise((res, rej) => { const f = new FileReader(); f.onload = () => res(f.result); f.onerror = rej; f.readAsDataURL(b); });
  async function inlineImages(root) {
    for (const im of root.querySelectorAll('img')) {
      const s = im.getAttribute('src') || '';
      try {
        if (/logo_A_circular\.png/i.test(s) && window.IATC_LOGO) im.setAttribute('src', window.IATC_LOGO);
        else if (s.startsWith('data:')) { /* ok */ }
        else if (s.startsWith('blob:')) im.setAttribute('src', await blobToData(await (await fetch(s)).blob()));
        else {
          const c = document.createElement('canvas'); const t = new Image(); t.src = im.src; await t.decode();
          c.width = t.naturalWidth; c.height = t.naturalHeight; c.getContext('2d').drawImage(t, 0, 0); im.setAttribute('src', c.toDataURL('image/png'));
        }
      } catch (err) { im.removeAttribute('src'); }
    }
  }

  async function pageCanvas(p, scale) {
    const holder = p.closest('.docs,.pages');
    const host = document.createElement('div');
    host.className = holder ? holder.className : ''; host.setAttribute('data-xhost', '1');
    host.style.cssText = 'position:fixed;left:-40000px;top:0;--z:1;width:max-content;height:auto;display:block;background:none';
    (holder ? holder.parentNode : document.body).appendChild(host);
    try {
      const src = p.parentElement.classList.contains('pgwrap') ? p.parentElement : p;
      const copy = src.cloneNode(true);
      copy.querySelectorAll('.pk').forEach((x) => x.remove());
      host.appendChild(copy);
      const pg = copy.matches('.pg,.a4') ? copy : copy.querySelector('.pg,.a4');
      pg.classList.remove('sel');
      await inlineImages(pg);
      // wait for layout
      await new Promise((r) => requestAnimationFrame(() => r()));
      const r0 = pg.getBoundingClientRect();
      const w = Math.round(r0.width), h = Math.round(r0.height);
      // pseudo elements -> real nodes
      const all = [pg, ...pg.querySelectorAll('*')];
      const plan = all.map((el) => {
        const inSvg = el.ownerSVGElement && el !== el.ownerSVGElement;
        const o = { el, t: inSvg ? svgText(el) : ctext(el), pre: [], post: [] };
        if (!(el instanceof SVGElement)) {
          for (const ps of ['::before', '::after']) {
            const cs = getComputedStyle(el, ps), c = cs.content;
            if (c && c !== 'none' && c !== 'normal') {
              const txt = /^["']/.test(c) ? c.slice(1, -1).replace(/\\(.)/g, '$1') : '';
              o[ps === '::before' ? 'pre' : 'post'].push({ t: ptext(el, ps), txt });
            }
          }
        }
        return o;
      });
      for (const o of plan) {
        o.el.setAttribute('style', o.t);
        o.pre.forEach((x) => { const s = document.createElement('span'); s.setAttribute('style', x.t); s.textContent = x.txt; o.el.insertBefore(s, o.el.firstChild); });
        o.post.forEach((x) => { const s = document.createElement('span'); s.setAttribute('style', x.t); s.textContent = x.txt; o.el.appendChild(s); });
      }
      pg.style.cssText += `;margin:0;box-shadow:none;position:relative;left:0;top:0;width:${w}px;height:${h}px;transform:none;zoom:1`;
      const wrap = document.createElement('div');
      wrap.setAttribute('style', `width:${w}px;height:${h}px;margin:0;padding:0;overflow:hidden;background:#fff`);
      wrap.appendChild(pg);
      const xml = new XMLSerializer().serializeToString(wrap);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject x="0" y="0" width="${w}" height="${h}">${xml}</foreignObject></svg>`;
      const img = new Image();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      await img.decode();
      const cv = document.createElement('canvas'); cv.width = Math.round(w * scale); cv.height = Math.round(h * scale);
      const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height);
      cx.drawImage(img, 0, 0, cv.width, cv.height);
      return { cv, w, h };
    } finally { host.remove(); }
  }
  const toBytes = (cv, type, q) => new Promise((res, rej) => cv.toBlob((b) => (b ? b.arrayBuffer().then((a) => res(new Uint8Array(a))) : rej(new Error('Canvas export failed'))), type, q));

  /* ---------- PDF / ZIP writers ---------- */
  function makePdf(list) {
    const enc = new TextEncoder(), parts = [], offs = []; let off = 0;
    const push = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); off += b.length; };
    push(new Uint8Array([37, 80, 68, 70, 45, 49, 46, 52, 10, 37, 226, 227, 207, 211, 10]));
    const obj = (id, fn) => { offs[id] = off; push(id + ' 0 obj\n'); fn(); push('\nendobj\n'); };
    const n = list.length;
    obj(1, () => push('<< /Type /Catalog /Pages 2 0 R >>'));
    obj(2, () => push('<< /Type /Pages /Count ' + n + ' /Kids [' + list.map((_, i) => (3 + 3 * i) + ' 0 R').join(' ') + '] >>'));
    list.forEach((p, i) => {
      const W = (p.w * 0.75).toFixed(2), H = (p.h * 0.75).toFixed(2), pid = 3 + 3 * i, cid = pid + 1, iid = pid + 2;
      obj(pid, () => push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${iid} 0 R >> >> /Contents ${cid} 0 R >>`));
      const cs = `q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`;
      obj(cid, () => push(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
      obj(iid, () => { push(`<< /Type /XObject /Subtype /Image /Width ${p.cw} /Height ${p.ch} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpg.length} >>\nstream\n`); push(p.jpg); push('\nendstream'); });
    });
    const xr = off, total = 3 + 3 * n;
    let x = 'xref\n0 ' + total + '\n0000000000 65535 f \n';
    for (let i = 1; i < total; i++) x += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
    push(x + `trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
  }
  const crcT = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { let c = ~0; for (let i = 0; i < b.length; i++) c = crcT[(c ^ b[i]) & 255] ^ (c >>> 8); return (~c) >>> 0; }
  function makeZip(files) {
    const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
    files.forEach((f) => {
      const nm = enc.encode(f.name), crc = crc32(f.data), sz = f.data.length;
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(12, 0x21, true);
      lh.setUint32(14, crc, true); lh.setUint32(18, sz, true); lh.setUint32(22, sz, true); lh.setUint16(26, nm.length, true);
      parts.push(new Uint8Array(lh.buffer), nm, f.data);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(14, 0x21, true);
      ch.setUint32(16, crc, true); ch.setUint32(20, sz, true); ch.setUint32(24, sz, true); ch.setUint16(28, nm.length, true); ch.setUint32(42, off, true);
      cen.push(new Uint8Array(ch.buffer), nm);
      off += 30 + nm.length + sz;
    });
    const cs = cen.reduce((a, b) => a + b.length, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cs, true); e.setUint32(16, off, true);
    return new Blob([...parts, ...cen, new Uint8Array(e.buffer)], { type: 'application/zip' });
  }
  function save(blob, name) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }

  /* ---------- export actions ---------- */
  function baseName(c) { return c.length === 1 ? safe(c[0].dataset.name) : 'IATC_' + safe(c[0].dataset.name.split('_')[0]) + '_' + c.length + 'pages'; }
  async function run(kind) {
    if (busy) return;
    const c = chosen();
    if (!c.length) { status('Tick the pages you want first', true); return; }
    lock(true); status('');
    const scale = opt.hd ? 3 : 2;
    try {
      const out = [];
      for (let i = 0; i < c.length; i++) {
        status(`Preparing ${i + 1} / ${c.length}…`); await tick();
        const { cv, w, h } = await pageCanvas(c[i], scale);
        const item = { name: safe(c[i].dataset.name), w, h, cw: cv.width, ch: cv.height };
        if (kind === 'img') item.png = await toBytes(cv, 'image/png');
        else item.jpg = await toBytes(cv, 'image/jpeg', opt.hd ? 0.95 : 0.9);
        out.push(item);
      }
      const base = baseName(c);
      if (kind === 'img') {
        if (out.length === 1) save(new Blob([out[0].png], { type: 'image/png' }), out[0].name + '.png');
        else save(makeZip(out.map((o) => ({ name: o.name + '.png', data: o.png }))), base + '_images.zip');
      } else if (opt.sep && out.length > 1) {
        const files = []; const pdfB = await Promise.all(out.map((o) => makePdf([o]).arrayBuffer()));
        out.forEach((o, i) => files.push({ name: o.name + '.pdf', data: new Uint8Array(pdfB[i]) }));
        save(makeZip(files), base + '_pdf.zip');
      } else save(makePdf(out), base + '.pdf');
      status(`Done — ${out.length} page${out.length > 1 ? 's' : ''}`);
    } catch (err) { console.error(err); status('Export failed: ' + (err && err.message || err), true); }
    lock(false);
  }
  const exportPdf = () => run('pdf');
  const exportImages = () => run('img');

  /* ---------- watch #app ---------- */
  let raf = 0;
  const mo = new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(mount); });
  const app = document.getElementById('app');
  if (app) mo.observe(app, { childList: true, subtree: true });
  mount();

  window.IATCExport = { mount, print, exportPdf, exportImages, selected: () => chosen().map((p) => p.dataset.name), _keys: keys };
})();
