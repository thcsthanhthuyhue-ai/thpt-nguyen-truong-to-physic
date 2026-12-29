/* =====================================================================
   CÔNG THỨC TRONG FILE WORD
   - omml2tex: công thức Equation của Word (OMML) → $LaTeX$ để hiện trên web
   - tex2omml: $LaTeX$ → công thức Equation của Word khi xuất đề, trộn đề
   - chiSo:    chữ định dạng số mũ / chỉ số dưới (Ctrl + Shift + =) → ², ⁻⁶, ₀ …
   ===================================================================== */
const CT_TREN = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻', '−': '⁻', '–': '⁻', n: 'ⁿ', o: '°', '°': '°', ' ': ' ' };
const CT_DUOI = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', '+': '₊', '-': '₋', ' ': ' ' };
const CT_HONG = '⟦?⟧'; // chỗ có công thức hoặc hình mà trình duyệt không đọc được
function chiSo(s, tren) {
  const M = tren ? CT_TREN : CT_DUOI; if ([...s].every(c => M[c] !== undefined)) return [...s].map(c => M[c]).join('');
  return `$${tren ? '^' : '_'}{\\text{${s.replace(/[\\{}$]/g, '')}}}$`;
}
/* chữ trong công thức Word → LaTeX */
function ctChu(s, thang) {
  s = s.replace(/[\u2061-\u2064\u200b]/g, '').replace(/\$/g, '');
  if (thang || /[À-ɏḀ-ỿ]/.test(s)) return s.trim() ? `\\text{${s.replace(/[\\{}]/g, '')}}` : s ? '\\,' : '';
  return s.replace(/[\\{}^_~<>]/g, c => ({ '\\': '', '{': '\\{ ', '}': '\\} ', '^': '', _: '', '~': '\\sim ', '<': '\\lt ', '>': '\\gt ' }[c])).replace(/(\d),(?=\d)/g, '$1{,}').replace(/[ \u00a0]+/g, '\\,');
}
/* dọn công thức vừa đọc: dấu phẩy thập phân, dấu chấm nhân (13,8.10^8), chỉ có số thì viết như chữ thường */
function ctGon(s) {
  s = s.replace(/^(\\,)+|(\\,)+$/g, '').replace(/(\d),(?=\d)/g, '$1{,}').replace(/(\d\{,\}\d+)\.(?=\d)|(\d)\.(?=10(?!\d))/g, '$1$2\\cdot ');
  if (!s) return '';
  const so = s.replace(/\{,\}/g, ','); return /^[\d.,+\-−()%/ ]*$/.test(so) ? so : `$${s}$`;
}
function omml2tex(goc) {
  const con = (n, t) => Array.from(n.childNodes).filter(c => c.nodeName === 'm:' + t), mot = (n, t) => con(n, t)[0];
  const tt = (n, pr, t) => { const p = mot(n, pr), x = p && mot(p, t); return x ? x.getAttribute('m:val') : null; };
  const D = n => n ? Array.from(n.childNodes).map(di).join('') : '', o = n => { const s = D(n); return `{${s}}`; };
  function di(n) {
    switch (n.nodeName) {
      case 'm:r': { const p = mot(n, 'rPr'), thang = !!(p && mot(p, 'nor')); return Array.from(n.childNodes).filter(c => c.nodeName === 'm:t' || c.nodeName === 'w:t').map(c => ctChu(c.textContent, thang)).join(''); }
      case 'm:f': { const a = D(mot(n, 'num')), b = D(mot(n, 'den')), k = tt(n, 'fPr', 'type'); return k === 'lin' || k === 'skw' ? `{${a}}/{${b}}` : `\\frac{${a}}{${b}}`; }
      case 'm:sSup': return `${o(mot(n, 'e'))}^${o(mot(n, 'sup'))}`;
      case 'm:sSub': return `${o(mot(n, 'e'))}_${o(mot(n, 'sub'))}`;
      case 'm:sSubSup': return `${o(mot(n, 'e'))}_${o(mot(n, 'sub'))}^${o(mot(n, 'sup'))}`;
      case 'm:sPre': return `{}^${o(mot(n, 'sup'))}_${o(mot(n, 'sub'))}${o(mot(n, 'e'))}`;
      case 'm:rad': { const d = D(mot(n, 'deg')); return `\\sqrt${d ? `[${d}]` : ''}${o(mot(n, 'e'))}`; }
      case 'm:d': { const a = tt(n, 'dPr', 'begChr'), b = tt(n, 'dPr', 'endChr'), c = tt(n, 'dPr', 'sepChr'); return ctChu(a === null ? '(' : a) + con(n, 'e').map(D).join(ctChu(c === null ? '|' : c)) + ctChu(b === null ? ')' : b); }
      case 'm:acc': { const c = tt(n, 'accPr', 'chr'); return `${c === '⃗' || c === '→' || c === '⃑' ? '\\vec' : c === '̅' || c === '¯' || c === '̄' ? '\\overline' : c === '̇' ? '\\dot' : c === '~' || c === '̃' ? '\\tilde' : '\\hat'}${o(mot(n, 'e'))}`; }
      case 'm:bar': return `${tt(n, 'barPr', 'pos') === 'top' ? '\\overline' : '\\underline'}${o(mot(n, 'e'))}`;
      case 'm:groupChr': return /[→⃗]/.test(tt(n, 'groupChrPr', 'chr') || '') ? `\\vec${o(mot(n, 'e'))}` : D(mot(n, 'e'));
      case 'm:func': return `${D(mot(n, 'fName'))}\\,${D(mot(n, 'e'))}`;
      case 'm:limLow': return `${o(mot(n, 'e'))}_${o(mot(n, 'lim'))}`;
      case 'm:limUpp': return /^\s*→\s*$/.test((mot(n, 'lim') || {}).textContent || '') ? `\\vec${o(mot(n, 'e'))}` : `${o(mot(n, 'e'))}^${o(mot(n, 'lim'))}`;
      case 'm:nary': { const a = D(mot(n, 'sub')), b = D(mot(n, 'sup')); return `{${tt(n, 'naryPr', 'chr') || '∫'}}${a ? `_{${a}}` : ''}${b ? `^{${b}}` : ''}${o(mot(n, 'e'))}`; }
      case 'm:eqArr': return con(n, 'e').map(D).join(';\\,');
      case 'm:m': return con(n, 'mr').map(r => con(r, 'e').map(D).join('\\,')).join(';\\,');
      default: return /Pr$/.test(n.nodeName) ? '' : D(n);
    }
  }
  return ctGon(D(goc));
}
/* LaTeX → OMML, đi qua MathML của tex2mml */
function tex2omml(tex) {
  const g = new DOMParser().parseFromString(tex2mml(tex).replace(/&nbsp;/g, '\u00a0'), 'text/html').querySelector('math');
  const r = (t, thang) => t ? `<m:r>${thang ? '<m:rPr><m:nor/></m:rPr>' : ''}<w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/><w:sz w:val="26"/></w:rPr><m:t xml:space="preserve">${xesc(t)}</m:t></m:r>` : '';
  const K = n => Array.from(n.children), all = n => K(n).map(di).join(''), e = (t, n) => `<m:${t}>${n ? di(n) : ''}</m:${t}>`;
  function di(n) {
    const c = K(n), rong = x => !x.textContent.trim(), goc0 = x => rong(x) ? `<m:e>${r('\u200b')}</m:e>` : e('e', x); // chỉ số đứng riêng: tránh ô vuông trống của Word
    switch (n.localName) {
      case 'mn': case 'mi': case 'mo': return r(n.textContent);
      case 'mtext': return r(n.textContent, true);
      case 'mspace': return r(' ', true);
      case 'mfrac': return `<m:f>${e('num', c[0])}${e('den', c[1])}</m:f>`;
      case 'msqrt': return `<m:rad><m:radPr><m:degHide m:val="1"/></m:radPr><m:deg/><m:e>${all(n)}</m:e></m:rad>`;
      case 'mroot': return `<m:rad>${e('deg', c[1])}${e('e', c[0])}</m:rad>`;
      case 'msup': return `<m:sSup>${goc0(c[0])}${e('sup', c[1])}</m:sSup>`;
      case 'msub': return `<m:sSub>${goc0(c[0])}${e('sub', c[1])}</m:sSub>`;
      case 'msubsup': return rong(c[0]) ? `<m:sPre>${e('sub', c[1])}${e('sup', c[2])}<m:e>${r('\u200b')}</m:e></m:sPre>` : `<m:sSubSup>${e('e', c[0])}${e('sub', c[1])}${e('sup', c[2])}</m:sSubSup>`;
      case 'mover': return `<m:acc><m:accPr><m:chr m:val="${{ '→': '⃗', '¯': '̅', '.': '̇', '~': '̃', '^': '̂' }[c[1].textContent] || '̂'}"/></m:accPr>${e('e', c[0])}</m:acc>`;
      case 'munder': return `<m:bar><m:barPr><m:pos m:val="bot"/></m:barPr>${e('e', c[0])}</m:bar>`;
      default: return all(n);
    }
  }
  return g ? `<m:oMath>${di(g)}</m:oMath>` : '';
}
/* \( … \), \[ … \], $$ … $$ (đề có sẵn LaTeX, hoặc MathType chuyển sang LaTeX) → $ … $ */
const ctDau = s => String(s).replace(/\\[()[\]]/g, '$').replace(/\$\$/g, '$');
/* Trình duyệt quá cũ không vẽ được MathML thì phân số 3/2 hiện thành 32: nhận ra rồi dùng kiểu dự phòng trong css/app.css (.mml-cu) */
function thuMathML() {
  const d = document.createElement('div'); d.style.cssText = 'position:absolute;visibility:hidden;font:20px serif;line-height:normal';
  d.innerHTML = '<math><mfrac><mn>3</mn><mn>2</mn></mfrac></math>'; document.body.appendChild(d);
  const [tu, mau] = [...d.querySelectorAll('mn')].map(n => n.getBoundingClientRect().top); d.remove();
  document.documentElement.classList.toggle('mml-cu', mau - tu < 5); // mẫu số không nằm dưới tử số
}
if (typeof document !== 'undefined') { if (document.body) thuMathML(); else document.addEventListener('DOMContentLoaded', thuMathML); }
