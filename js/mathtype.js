/* =====================================================================
   ĐỌC CÔNG THỨC MATHTYPE / EQUATION EDITOR 3.0 TRONG FILE WORD
   Mỗi công thức là một đối tượng OLE (word/embeddings/oleObjectN.bin), dữ liệu nằm ở luồng
   "Equation Native" theo định dạng MTEF (bản 5: MathType 4 trở lên; bản 3: Equation Editor 3.0).
   Công thức chỉ còn ảnh WMF thì lấy dữ liệu MTEF mà MathType giấu trong ảnh.
   - mathtype2tex(bytes): bytes của oleObject.bin hoặc ảnh .wmf → "$LaTeX$"; đọc không trọn vẹn → null
     (để máy báo cho giáo viên, không đoán bừa).
   ===================================================================== */
function mtLuongOLE(u8, ten) { // lấy một luồng trong file OLE (Compound File)
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), u32 = p => dv.getUint32(p, true), HET = 0xFFFFFFFA;
  if (u8.length < 512 || u32(0) !== 0xE011CFD0) return null;
  const S = 1 << dv.getUint16(30, true), s = 1 << dv.getUint16(32, true), vt = k => (k + 1) * S, fat = [], ds = [];
  for (let i = 0; i < 109; i++) { const k = u32(76 + 4 * i); if (k < HET) ds.push(k); }
  for (let k = u32(68), n = 0; k < HET && n < 1000; n++) { for (let i = 0; i < S / 4 - 1; i++) { const x = u32(vt(k) + 4 * i); if (x < HET) ds.push(x); } k = u32(vt(k) + S - 4); }
  ds.forEach(k => { for (let i = 0; i < S / 4; i++) fat.push(vt(k) + 4 * i + 4 <= u8.length ? u32(vt(k) + 4 * i) : 0xFFFFFFFF); });
  const noi = (k, bang, kho, lay, co) => { const a = []; for (let n = 0; k !== undefined && k < HET && n <= bang.length; n++) { a.push(...kho.subarray(lay(k), lay(k) + co)); k = bang[k]; } return Uint8Array.from(a); };
  const chuoi = k => noi(k, fat, u8, vt, S), dir = chuoi(u32(48)), dd = new DataView(dir.buffer); let goc = null, tim = null;
  for (let p = 0; p + 128 <= dir.length; p += 128) {
    let nm = ''; for (let i = 0; i < dd.getUint16(p + 64, true) / 2 - 1 && i < 32; i++) nm += String.fromCharCode(dd.getUint16(p + 2 * i, true));
    const e = { dau: dd.getUint32(p + 116, true), co: dd.getUint32(p + 120, true) }; if (dir[p + 66] === 5) goc = e; else if (nm === ten) tim = e;
  }
  if (!tim || !goc) return null;
  if (tim.co >= u32(56)) return chuoi(tim.dau).subarray(0, tim.co);
  const mf = chuoi(u32(60)), md = new DataView(mf.buffer), nho = Array.from({ length: mf.length / 4 }, (_, i) => md.getUint32(4 * i, true)), kho = chuoi(goc.dau);
  return noi(tim.dau, nho, kho, k => k * s, s).subarray(0, tim.co);
}
function mtTrongWMF(u8) { // MTEF nằm trong các bản ghi chú thích "AppsMFCC" của ảnh WMF
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), D = [...'AppsMFCC'].map(c => c.charCodeAt(0)), a = []; let tong = 0;
  for (let i = 0; i + 18 < u8.length; i++) {
    if (!D.every((c, k) => u8[i + k] === c)) continue;
    tong = dv.getUint32(i + 10, true); const n = dv.getUint32(i + 14, true); let p = i + 18; while (p < u8.length && u8[p]) p++;
    a.push(...u8.subarray(p + 1, p + 1 + n)); i = p + n; if (a.length >= tong) break;
  }
  return a.length && a.length >= tong ? Uint8Array.from(a) : null;
}
/* MTEF → cây: {k:'c'|'t'|'l'|'p'|'m', …} */
function mtefCay(b) {
  let p = 0; const by = () => { if (p >= b.length) throw new Error('MTEF: thiếu dữ liệu'); return b[p++]; }, w = () => by() | by() << 8, z = () => { while (by()); }, uint = () => { const x = by(); return x === 255 ? w() : x; };
  const v = by(); p = 5; if (v !== 3 && v !== 5) throw new Error('MTEF: phiên bản ' + v); if (v === 5) { z(); by(); }
  const nudge = o => { if (o & 8) { const x = by(), y = by(); if (x === 128 && y === 128) { w(); w(); } } }, thuoc = () => { for (let n = by(); n > 0; n--) { by(); w(); } };
  let co = 10; // cỡ chữ đang dùng: 10 thường, 11 và 12 là cỡ chỉ số
  const ds = () => { const L = []; for (;;) { if (p >= b.length) return L; const r = mot(); if (r === 0) return L; if (r) L.push(r); } };
  function mot() {
    const x = by(), t = v === 3 ? x & 15 : x; if (t === 0) return 0;
    if (t >= 100) { const n = uint(); p += n; return null; }
    const o = v === 3 ? x >> 4 : t <= 6 || t === 16 || t === 18 ? by() : 0;
    switch (t) {
      case 1: { nudge(o); if (o & 4) w(); if (o & 2) { if (b[p] === 7) p++; thuoc(); } return { k: 'l', c: o & 1 ? [] : ds() }; }
      case 2: { nudge(o); const f = by() - 128, r = { k: 'c', f, u: 0, e: [], co }; if (v === 3) r.u = w(); else { if (!(o & 32)) r.u = w(); if (o & 4) by(); else if (o & 16) w(); } if (o & (v === 3 ? 2 : 1)) r.e = ds().map(e => e.e); return r; }
      case 3: { nudge(o); const s = by(); let q = by(); if (v === 5 && q & 128) q = q & 127 | by() << 8; by(); return { k: 't', s, q, c: ds() }; }
      case 4: { nudge(o); by(); by(); if (o & 2) { if (b[p] === 7) p++; thuoc(); } return { k: 'p', c: ds() }; }
      case 5: { nudge(o); by(); by(); by(); const h = by(), c = by(); p += Math.ceil((h + 1) / 4) + Math.ceil((c + 1) / 4); return { k: 'm', h, n: c, c: ds() }; }
      case 6: { nudge(o); const e = by(); if (v === 3) by(); return { k: 'e', e }; }
      case 7: thuoc(); return null;
      case 8: if (v === 3) { by(); by(); z(); } else { uint(); by(); } return null;
      case 9: { const s = by(); if (s === 101) w(); else if (s === 100) { by(); w(); } else by(); return null; }
      case 10: case 11: case 12: case 13: case 14: co = t; return null;
      case 15: uint(); return null;
      case 16: p += o & 1 ? 8 : 6; if (o & 4) z(); return null;
      case 17: uint(); z(); return null;
      case 18: { for (let l = 0; l < 2; l++) { let n = by(), cao = true, x2 = 0; const nua = () => { if (cao) { x2 = by(); cao = false; return x2 >> 4; } cao = true; return x2 & 15; }; for (; n > 0; n--) { nua(); while (nua() !== 15); } } for (let n = by(); n > 0; n--) if (by()) by(); return null; }
      case 19: z(); return null;
      default: throw new Error('MTEF: bản ghi ' + t);
    }
  }
  return { v, c: ds() };
}
/* mẫu công thức của bản 3 (Equation Editor 3.0) → tên chung */
const MT_MAU5 = 'ngoac ngoac ngoac ngoac ngoac ngoac ngoac ngoac ngoac ngoac can phan gachduoi gachtren muiten lon lon lon lon lon lon lon lon lim nhom nhom chia duoi tren duoitren dirac vecto nga mu cung chinh gach khung'.split(' ');
const mtTen = (v, s, q) => v === 5 ? MT_MAU5[s] : s <= 12 ? 'ngoac' : s === 13 ? 'can' : s === 14 || s === 41 ? 'phan' : s === 15 || s === 44 ? ['tren', 'duoi', 'duoitren'][q] : s === 16 ? 'gachduoi' : s === 17 ? 'gachtren' : s <= 20 ? 'muiten' : s <= 26 ? 'lon' : s <= 28 ? 'nhom' : s <= 38 || s === 42 || s === 43 ? 'lon' : s === 39 ? 'lim' : s === 40 ? 'chia' : s === 45 ? 'dirac' : s <= 47 ? 'vecto' : 'khung';
const MT_NGOAC = ['⟨⟩', '()', '{}', '[]', '||', '‖‖', '⌊⌋', '⌈⌉'], MT_NGOAC3 = ['[[', ']]', '][', '[)', '(]'];
const MT_DAU = { 2: '\\dot', 3: '\\dot', 8: '\\tilde', 9: '\\hat', 11: '\\vec', 12: '\\vec', 13: '\\vec', 14: '\\vec', 15: '\\vec', 17: '\\overline', 19: '\\hat', 29: '\\underline' }, MT_PHAY = { 5: '′', 6: '″', 18: '‴' };
function mtefTex(b) {
  const { v, c } = mtefCay(b), nhom = s => `{${s}}`;
  const kt = n => { // mã kí tự → chữ; mã riêng của MathType: khoảng trắng thì đổi, mã lạ thì báo không đọc được
    const u = n.u; if (n.f === 24 || u >= 0xEF00 && u <= 0xEF20) return u === 0xEF00 || u === 0xEF01 ? '' : ' ';
    if (u === 0xEC07 || u === 0xEC08) return '|';
    if (!u || u >= 0xE000 && u <= 0xF8FF || u === 0xFFFD) throw new Error('MTEF: kí tự lạ ' + u.toString(16));
    return u < 32 ? '' : String.fromCharCode(u);
  };
  const dong = L => {
    const CO = L.filter(n => n.k === 'c' && n.f !== 24).map(n => n.co); if (CO.includes(10) && CO.some(x => x === 11 || x === 12)) throw new Error('MTEF: chỉ số gõ bằng cỡ chữ nhỏ'); // b² gõ thu nhỏ bằng tay: không đoán
    let s = '', chu = '', goc = false; const xa = () => { if (chu) { s += ctChu(chu, true); chu = ''; } };
    for (const n of L) {
      if (n.k === 'c') {
        const g = kt(n); if (!g) continue;
        if (!n.e.length && (n.f === 1 || n.f === 2 && /\p{L}/u.test(g) || chu && g === ' ')) { chu += g; goc = g !== ' '; continue; }
        xa(); let t = ctChu(g); goc = /[\p{L}\p{N}∞)\]}|⟩]/u.test(g);
        n.e.forEach(e => { if (MT_PHAY[e]) t += MT_PHAY[e]; else if (e === 10) t = { '=': '\\ne ' }[g] || t + '\u0338'; else if (e === 16 && g === 'h') t = 'ℏ'; else if (MT_DAU[e]) t = `${MT_DAU[e]}{${t}}`; else throw new Error('MTEF: dấu ' + e); });
        s += t; continue;
      }
      xa();
      if (n.k !== 't') { s += khoi(n); goc = true; continue; }
      const ten = mtTen(v, n.s, n.q);
      if (/^(tren|duoi|duoitren)$/.test(ten)) { // chỉ số trên, dưới: gắn vào kí hiệu đứng trước; không có thì đứng riêng (hạt nhân)
        const D = n.c.filter(x => x.k !== 'c').map(khoi), d = D.length > 1 ? D[0] : ten === 'duoi' ? D[0] : '', t = D.length > 1 ? D[1] : ten === 'tren' ? D[0] : '';
        const truoc = v === 3 ? n.s === 44 : n.q & 1; s += (truoc || !goc ? '{}' : '') + (d ? `_{${d}}` : '') + (t ? `^{${t}}` : ''); goc = !truoc; continue;
      }
      s += mau(n, ten); goc = true;
    }
    xa(); return s;
  };
  const khoi = n => n.k === 'l' ? dong(n.c) : n.k === 'p' ? n.c.map(khoi).filter(Boolean).join(';\\,') : n.k === 'm' ? Array.from({ length: n.h }, (_, i) => n.c.slice(i * n.n, (i + 1) * n.n).map(khoi).join('\\,')).join(';\\,') : dong([n]);
  function mau(n, ten) {
    const D = n.c.filter(x => x.k !== 'c').map(khoi), K = n.c.filter(x => x.k === 'c').map(x => ({ 0x2329: '⟨', 0x232A: '⟩', 0x3008: '⟨', 0x3009: '⟩'} [x.u] || (x.u >= 0xE000 && x.u <= 0xF8FF && /^(ngoac|lon|muiten|nhom)$/.test(ten) ? '' : kt(x)))), a = D[0] || '', lim = (d, t) => (d ? `_{${d}}` : '') + (t ? `^{${t}}` : '');
    switch (ten) {
      case 'ngoac': {
        const cap = v === 5 ? MT_NGOAC[n.s] || '[]' : n.s < 8 ? MT_NGOAC[n.s] : MT_NGOAC3[n.s - 8], khoang = v === 5 ? n.s === 9 : n.s >= 6, trai = khoang || (v === 5 ? n.q & 1 : n.q !== 2), phai = khoang || (v === 5 ? n.q & 2 : n.q !== 1);
        return (trai ? ctChu(K[0] || cap[0]) : '') + a + (phai ? ctChu((trai ? K[1] : K[K.length - 1]) || cap[1]) : '');
      }
      case 'can': return `\\sqrt${D[1] ? `[${D[1]}]` : ''}${nhom(a)}`;
      case 'phan': return (v === 5 ? n.q & 2 : n.s === 41) ? `{${a}}/{${D[1] || ''}}` : `\\frac{${a}}{${D[1] || ''}}`;
      case 'gachduoi': return `\\underline{${a}}`;
      case 'gachtren': return `\\overline{${a}}`;
      case 'muiten': return nhom(ctChu(K[0] || (v === 5 ? n.q & 1 ? '⇄' : n.q & 16 ? '←' : '→' : n.s === 18 ? '←' : n.s === 20 ? '↔' : '→'))) + lim(D[1], a);
      case 'lon': return nhom(K.join('') || D[3] || (v === 5 ? { 15: '∫∬∭'[(n.q & 3 || 1) - 1], 16: '∑', 17: '∏', 18: '∐', 19: '⋃', 20: '⋂' }[n.s] : n.s <= 26 ? '∫∬∭'[(n.s - 21) % 3] : n.s <= 30 ? '∑' : n.s <= 32 ? '∏' : '') || '') + lim(D[1], D[2]) + nhom(a);
      case 'lim': return nhom(a) + lim(D[1], D[2]);
      case 'nhom': return nhom(a) + ((v === 5 ? n.q & 1 : n.s === 27) ? lim('', D[1]) : lim(D[1], ''));
      case 'dirac': return '⟨' + D.filter(Boolean).join('|') + '⟩';
      case 'vecto': return `\\vec{${a}}`;
      case 'nga': return `\\tilde{${a}}`;
      case 'mu': case 'cung': return `\\hat{${a}}`;
      case 'chinh': case 'gach': case 'khung': return nhom(a);
      default: throw new Error('MTEF: mẫu ' + n.s);
    }
  }
  if (!c.length) throw new Error('MTEF: rỗng');
  return ctGon(c.map(khoi).filter(Boolean).join(';\\,'));
}
function mathtype2tex(u8) {
  try {
    let b; const o = mtLuongOLE(u8, 'Equation Native');
    if (o) b = o.subarray(o[0] | o[1] << 8); else if (!(b = mtTrongWMF(u8))) return null;
    return mtefTex(b);
  } catch (e) { return null; }
}
/* trường EQ cũ của Word: EQ \f(3,2) là phân số, \r là căn, \s\up, \s\do là số mũ, chỉ số */
function eq2tex(src) {
  let s = src.replace(/^\s*eq\s*/i, ''), i = 0;
  const doc = dung => { let t = ''; while (i < s.length && !dung.includes(s[i])) { if (s[i] === '\\') t += lenh(); else { let c = ''; while (i < s.length && s[i] !== '\\' && !dung.includes(s[i])) { if (s[i] === '(') { i++; c += ctChu('('); t += ctChu(c.slice(0, -1)) + '(' + doc(')') + ')'; c = ''; i++; } else c += s[i++]; } t += ctChu(c); } } return t; };
  const thamSo = () => { const A = []; while (s[i] === ' ') i++; if (s[i] !== '(') throw 0; const con = s.slice(i), dau = /;/.test(con) ? ';)' : ',)'; do { i++; A.push(doc(dau)); } while (i < s.length && s[i] !== ')'); if (s[i] !== ')') throw 0; i++; return A; };
  function lenh() {
    i++; if (!/[a-z]/i.test(s[i] || '')) return ctChu(s[i++] || '');
    const m = s.slice(i).match(/^[a-z]+/i)[0].toLowerCase(); i += m.length; let kieu = '', ngoac = ['(', ')'], x;
    while ((x = s.slice(i).match(/^\s*\\(up|do|ac|al|ar|le|to|bo|lc|rc|bc|co|vs|hs|in|su|pr|fo|ba|li)(\d*)(?:\\(.))?\s*/i))) { const k = x[1].toLowerCase(); kieu += k + ' '; if (x[3]) { const DOI = { '(': ')', '[': ']', '{': '}', '|': '|' }; if (k === 'lc') ngoac = [x[3], '']; else if (k === 'rc') ngoac[1] = x[3]; else if (k === 'bc') ngoac = [x[3], DOI[x[3]] || x[3]]; } i += x[0].length; }
    const A = thamSo();
    if (m === 'f') return `\\frac{${A[0]}}{${A[1] || ''}}`;
    if (m === 'r') return A.length > 1 ? `\\sqrt${A[0] ? `[${A[0]}]` : ''}{${A[1]}}` : `\\sqrt{${A[0]}}`;
    if (m === 's') return A.length > 1 ? `^{${A[0]}}_{${A[1]}}` : /do/.test(kieu) ? `_{${A[0]}}` : `^{${A[0]}}`;
    if (m === 'x') return /to/.test(kieu) ? `\\overline{${A[0]}}` : `{${A[0]}}`;
    if (m === 'b') return ctChu(ngoac[0]) + A.join(',') + ctChu(ngoac[1]);
    if (m === 'a') return A.join(';\\,');
    if (m === 'o' && A.length === 2 && /^[\s→\\,]*$/.test(A[1])) return `\\vec{${A[0]}}`;
    throw 0;
  }
  try { const t = doc(''); return ctGon(t); } catch (_) { return null; }
}
