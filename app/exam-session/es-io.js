/* Exam Session module: file input and output with no libraries.
   Reads .xlsx and .csv, reads a shared Google Sheet as CSV, writes simple .xlsx templates. */
(function(){
const dec=new TextDecoder('utf-8'),enc=new TextEncoder();

/* ---------- zip (read) ---------- */
async function inflate(u8){
 const s=new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
 return new Uint8Array(await new Response(s).arrayBuffer());
}
function unzip(buf){
 const u8=new Uint8Array(buf),dv=new DataView(buf);
 let e=u8.length-22;while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--;
 if(e<0)throw new Error('not-xlsx');
 const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const files={};
 for(let i=0;i<n;i++){
  if(dv.getUint32(p,true)!==0x02014b50)break;
  const method=dv.getUint16(p+10,true),csize=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lho=dv.getUint32(p+42,true);
  files[dec.decode(u8.subarray(p+46,p+46+nl))]={method,csize,lho};p+=46+nl+xl+cl;
 }
 return async name=>{
  const f=files[name];if(!f)return null;
  const nl=dv.getUint16(f.lho+26,true),xl=dv.getUint16(f.lho+28,true),st=f.lho+30+nl+xl,data=u8.subarray(st,st+f.csize);
  return dec.decode(f.method===0?data:await inflate(data));
 };
}
/* ---------- xlsx (read) ---------- */
const unesc=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'")
 .replace(/&#(\d+);/g,(_,d)=>String.fromCodePoint(+d)).replace(/&#x([0-9a-fA-F]+);/g,(_,h)=>String.fromCodePoint(parseInt(h,16))).replace(/&amp;/g,'&');
const tText=x=>{let o='';x.replace(/<rPh\b[\s\S]*?<\/rPh>/g,'').replace(/<t\b[^>]*>([\s\S]*?)<\/t>/g,(_,v)=>{o+=v});return unesc(o)};
const colIdx=ref=>{let n=0;for(const ch of /^([A-Z]+)/.exec(ref)[1])n=n*26+ch.charCodeAt(0)-64;return n-1};
const p2=n=>String(n).padStart(2,'0');
function serialToDate(v){const d=new Date(Math.round((+v-25569)*86400000));return p2(d.getUTCDate())+'/'+p2(d.getUTCMonth()+1)+'/'+d.getUTCFullYear()}
function numText(v){const n=+v;if(!isFinite(n))return v;return String(+n.toFixed(6))}
async function readXlsx(buf){
 const read=unzip(buf);
 const wb=await read('xl/workbook.xml');if(!wb)throw new Error('not-xlsx');
 const rels=await read('xl/_rels/workbook.xml.rels')||'';
 const target={};rels.replace(/<Relationship\b[^>]*>/g,m=>{const id=/Id="([^"]+)"/.exec(m),t=/Target="([^"]+)"/.exec(m);if(id&&t)target[id[1]]=t[1]});
 const ss=[];const sst=await read('xl/sharedStrings.xml');
 if(sst)sst.replace(/<si\b[^>]*>([\s\S]*?)<\/si>|<si\b[^>]*\/>/g,(_,v)=>{ss.push(v?tText(v):'')});
 /* which cell styles are dates */
 const dateStyle=[];const sty=await read('xl/styles.xml');
 if(sty){
  const custom={};sty.replace(/<numFmt\b[^>]*>/g,m=>{const id=/numFmtId="(\d+)"/.exec(m),c=/formatCode="([^"]*)"/.exec(m);if(id&&c)custom[id[1]]=c[1]});
  const xfs=/<cellXfs\b[^>]*>([\s\S]*?)<\/cellXfs>/.exec(sty);
  if(xfs)xfs[1].replace(/<xf\b[^>]*>/g,m=>{const id=+((/numFmtId="(\d+)"/.exec(m)||[])[1]||0);
   const code=custom[id]||'';const isDate=(id>=14&&id<=22)||(id>=45&&id<=47)||(!!code&&/[dmy]/i.test(code.replace(/\[[^\]]*\]|"[^"]*"/g,''))&&!/[#0]/.test(code.replace(/\[[^\]]*\]|"[^"]*"/g,'')));
   dateStyle.push(isDate)});
 }
 const sheets=[];const list=[];
 wb.replace(/<sheet\b[^>]*>/g,m=>{const nm=/name="([^"]*)"/.exec(m),id=/r:id="([^"]+)"/.exec(m);list.push({name:nm?unesc(nm[1]):'Sheet',rid:id?id[1]:''})});
 for(let i=0;i<list.length;i++){
  let t=target[list[i].rid]||('worksheets/sheet'+(i+1)+'.xml');t=t.replace(/^\/?xl\//,'').replace(/^\//,'');
  const xml=await read('xl/'+t);if(!xml)continue;const rows=[];
  xml.replace(/<row\b[^>]*>([\s\S]*?)<\/row>/g,(_,body)=>{const r=[];
   body.replace(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g,(_,attr,inner)=>{
    const ref=/r="([A-Z]+\d+)"/.exec(attr);const j=ref?colIdx(ref[1]):r.length;const ty=(/t="([^"]+)"/.exec(attr)||[])[1]||'';const s=+((/s="(\d+)"/.exec(attr)||[])[1]||0);
    let v='';if(inner){const m=/<v\b[^>]*>([\s\S]*?)<\/v>/.exec(inner);
     if(ty==='s')v=m?(ss[+m[1]]||''):'';else if(ty==='inlineStr')v=tText(inner);else if(ty==='str'||ty==='e')v=m?unesc(m[1]):'';
     else if(ty==='b')v=m&&m[1]==='1'?'TRUE':'FALSE';else if(m)v=dateStyle[s]?serialToDate(m[1]):numText(m[1]);}
    while(r.length<j)r.push('');r[j]=String(v).trim()});
   rows.push(r)});
  sheets.push({name:list[i].name,rows:tidy(rows)});
 }
 return sheets;
}
/* ---------- csv ---------- */
function parseCsv(text){
 text=text.replace(/^﻿/,'');
 const first=text.split(/\r?\n/,1)[0]||'';const cnt=c=>first.split(c).length-1;
 const d=cnt('\t')>cnt(',')&&cnt('\t')>=cnt(';')?'\t':cnt(';')>cnt(',')?';':',';
 const rows=[];let r=[],v='',q=false;
 for(let i=0;i<text.length;i++){const c=text[i];
  if(q){if(c==='"'){if(text[i+1]==='"'){v+='"';i++}else q=false}else v+=c}
  else if(c==='"')q=true;else if(c===d){r.push(v.trim());v=''}
  else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;r.push(v.trim());rows.push(r);r=[];v=''}
  else v+=c}
 if(v!==''||r.length){r.push(v.trim());rows.push(r)}
 return tidy(rows);
}
/* drop empty rows, make every row the same width */
function tidy(rows){
 rows=rows.filter(r=>r.some(c=>c!==''&&c!=null));let w=0;rows.forEach(r=>{for(let i=r.length-1;i>=0;i--)if(r[i]!==''&&r[i]!=null){w=Math.max(w,i+1);break}});
 return rows.map(r=>{const o=[];for(let i=0;i<w;i++)o.push(r[i]==null?'':String(r[i]));return o});
}
/* ---------- public readers: return {sheets:[{name,rows}]} ---------- */
async function readFile(file){
 const name=(file.name||'').toLowerCase(),buf=await file.arrayBuffer();
 const u8=new Uint8Array(buf);const isZip=u8[0]===0x50&&u8[1]===0x4b;
 if(isZip||/\.xlsx$/.test(name))return {sheets:await readXlsx(buf)};
 if(/\.xls$/.test(name))throw new Error('old-xls');
 return {sheets:[{name:file.name||'CSV',rows:parseCsv(dec.decode(u8))}]};
}
function sheetLink(url){
 const m=/\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/.exec(String(url||''));if(!m)return '';
 const g=/[#&?]gid=(\d+)/.exec(url);
 return 'https://docs.google.com/spreadsheets/d/'+m[1]+'/gviz/tq?tqx=out:csv'+(g?'&gid='+g[1]:'');
}
async function readGoogleSheet(url){
 const link=sheetLink(url);if(!link)throw new Error('bad-link');
 let res;try{res=await fetch(link)}catch(e){throw new Error('no-access')}
 if(!res.ok)throw new Error('no-access');const text=await res.text();
 if(/^\s*<(!doctype|html)/i.test(text))throw new Error('no-access');
 return {sheets:[{name:'Google Sheet',rows:parseCsv(text)}]};
}
/* ---------- xlsx (write, stored zip) ---------- */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u8){let c=0xffffffff;for(let i=0;i<u8.length;i++)c=CRC[(c^u8[i])&255]^(c>>>8);return (c^0xffffffff)>>>0}
function zipStore(files){
 const parts=[],central=[];let off=0;
 for(const f of files){
  const nm=enc.encode(f.name),data=enc.encode(f.text),crc=crc32(data);
  const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);
  h.setUint16(10,0,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,nm.length,true);h.setUint16(28,0,true);
  parts.push(new Uint8Array(h.buffer),nm,data);
  const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);
  c.setUint16(12,0,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
  central.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+data.length;
 }
 const csize=central.reduce((a,b)=>a+b.length,0),e=new DataView(new ArrayBuffer(22));
 e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,csize,true);e.setUint32(16,off,true);
 return new Blob([...parts,...central,new Uint8Array(e.buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
const xe=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const colName=i=>{let s='';i++;while(i>0){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=(i-m-1)/26}return s};
/* rows: array of arrays; first row is the header (bold). Everything is written as text. */
function makeXlsx(rows,sheetName){
 const w=rows[0]?rows[0].length:1;
 const cols='<cols>'+Array.from({length:w},(_,i)=>{const len=Math.max(...rows.map(r=>String(r[i]==null?'':r[i]).length),8);return `<col min="${i+1}" max="${i+1}" width="${Math.min(40,len+4)}" customWidth="1"/>`}).join('')+'</cols>';
 const body=rows.map((r,ri)=>`<row r="${ri+1}">`+r.map((v,ci)=>v===''||v==null?'':`<c r="${colName(ci)}${ri+1}" t="inlineStr" s="${ri===0?1:2}"><is><t xml:space="preserve">${xe(v)}</t></is></c>`).join('')+'</row>').join('');
 const H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 return zipStore([
  {name:'[Content_Types].xml',text:H+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'},
  {name:'_rels/.rels',text:H+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'},
  {name:'xl/workbook.xml',text:H+`<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${xe(String(sheetName||'Sheet1').slice(0,31))}" sheetId="1" r:id="rId1"/></sheets></workbook>`},
  {name:'xl/_rels/workbook.xml.rels',text:H+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'},
  {name:'xl/styles.xml',text:H+'<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0B1F3A"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="49" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyNumberFormat="1"/><xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs></styleSheet>'},
  {name:'xl/worksheets/sheet1.xml',text:H+`<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${cols}<sheetData>${body}</sheetData></worksheet>`}
 ]);
}
function download(name,blob){
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
window.ESIO={readFile,readGoogleSheet,parseCsv,makeXlsx,download,sheetLink};
})();
