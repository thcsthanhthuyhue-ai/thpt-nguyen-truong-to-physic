/* =====================================================================
   HÌNH VẼ MINH HOẠ CÂU HỎI VẬT LÍ (SVG, không cần mạng). Gọi trong ngân hàng câu hỏi bằng dòng  % { k: 'tên', … }
   dothi  : đồ thị. x, y: nhãn trục; d: [[x,y],…] đường gấp khúc (hoặc nhiều đường); cong: true nối trơn; X, Y: [nhỏ nhất, lớn nhất, bước]; ghi: nhãn cạnh các điểm
   sin    : đồ thị hình sin. x, y: nhãn; A: biên độ; T: chu kì; pha (rad); X: [lớn nhất, bước]
   mach   : mạch điện một nguồn. nguon: nhãn nguồn; r: ['R₁ = …', …]; kieu: 'nt' | 'ss'
   luc    : hai lực đồng quy, goc: góc (độ); F: ['F₁','F₂']
   nghieng: vật trên mặt phẳng nghiêng   ·  lucTu: đoạn dây trong từ trường   ·  dienTich: hai điện tích điểm
   ===================================================================== */
(() => {
  const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 15}" text-anchor="${o.a || 'middle'}" fill="${o.c || '#222'}" ${o.b ? 'font-weight="700"' : ''} ${o.i ? 'font-style="italic"' : ''}>${esc(t)}</text>`;
  const D = (x1, y1, x2, y2, c = '#222', w = 1.6, ds = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${ds ? `stroke-dasharray="${ds}"` : ''}/>`;
  const MT = (x1, y1, x2, y2, c = '#c62828', w = 3) => { const g = Math.atan2(y2 - y1, x2 - x1), p = a => `${x2 - 12 * Math.cos(g + a)},${y2 - 12 * Math.sin(g + a)}`; return D(x1, y1, x2 - 7 * Math.cos(g), y2 - 7 * Math.sin(g), c, w) + `<polygon points="${x2},${y2} ${p(.4)} ${p(-.4)}" fill="${c}"/>`; };
  const so = v => dec(+(+v).toFixed(4));
  function khung({ x, y, X, Y }, ve) {
    const W = 460, H = 280, l = 62, r = 56, t = 30, b = 44, px = v => l + (v - X[0]) / (X[1] - X[0]) * (W - l - r), py = v => H - b - (v - Y[0]) / (Y[1] - Y[0]) * (H - t - b);
    let s = `<rect width="${W}" height="${H}" fill="#fff"/>`; const y0 = py(Math.max(Y[0], Math.min(0, Y[1]))), x0 = px(Math.max(X[0], 0));
    for (let v = X[0], i = 0; v <= X[1] + 1e-9; v = X[0] + ++i * X[2]) { s += D(px(v), t, px(v), H - b, '#dfe3ec', 1); if (Math.abs(v) > 1e-9) s += T(px(v), y0 + 18, so(v), { s: 13 }); }
    for (let v = Y[0], i = 0; v <= Y[1] + 1e-9; v = Y[0] + ++i * Y[2]) { s += D(l, py(v), W - r, py(v), '#dfe3ec', 1); if (Math.abs(v) > 1e-9) s += T(x0 - 7, py(v) + 5, so(v), { a: 'end', s: 13 }); }
    s += T(x0 - 8, y0 + 16, 'O', { s: 13 }) + MT(l - 6, y0, W - r + 24, y0, '#222', 1.8) + MT(x0, H - b + 6, x0, t - 18, '#222', 1.8) + T(W - r + 26, y0 - 9, x, { i: 1, s: 14 }) + T(x0 + 10, t - 12, y, { i: 1, a: 'start', s: 14 });
    return svgOpen(W, H) + s + ve(px, py) + '</svg>';
  }
  IMGK.dothi = o => khung(o, (px, py) => (Array.isArray(o.d[0][0]) ? o.d : [o.d]).map((d, i) => {
    const P = d.map(([a, b]) => [px(a), py(b)]), mau = ['#6a1070', '#0277bd', '#c62828'][i % 3]; let p = 'M' + P[0].join(' ');
    if (o.cong) for (let j = 0; j < P.length - 1; j++) { const a = P[j - 1] || P[j], b = P[j], c = P[j + 1], e = P[j + 2] || c; p += ` C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; } else p += P.slice(1).map(q => ' L' + q.join(' ')).join('');
    return `<path d="${p}" fill="none" stroke="${mau}" stroke-width="3"/>` + (o.ghi ? P.map((q, j) => o.ghi[j] ? `<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="${mau}"/>` + T(q[0] + 10, q[1] - 8, o.ghi[j], { b: 1, a: 'start' }) : '').join('') : '');
  }).join(''));
  IMGK.sin = o => { const A = o.A, X = [0, o.X[0], o.X[1]]; return khung({ x: o.x, y: o.y, X, Y: [-A, A, A / 2] }, (px, py) => { let p = ''; for (let i = 0; i <= 160; i++) { const t = X[1] * i / 160; p += (i ? ' L' : 'M') + px(t).toFixed(1) + ' ' + py(A * Math.cos(2 * Math.PI * t / o.T + (o.pha || 0))).toFixed(1); } return `<path d="${p}" fill="none" stroke="#6a1070" stroke-width="3"/>`; }); };
  const TRO = (x, y, t) => `<rect x="${x - 32}" y="${y - 11}" width="64" height="22" fill="#fff" stroke="#222" stroke-width="2"/>` + T(x, y - 18, t, { s: 14 });
  IMGK.mach = ({ nguon = 'E, r', r = ['R'], kieu = 'nt' }) => {
    const W = 460, H = kieu === 'ss' ? 220 : 190, d = H - 40, n = r.length; let s = `<rect width="${W}" height="${H}" fill="#fff"/>` + D(50, d, 215, d) + D(243, d, 410, d) + D(221, d - 20, 221, d + 20, '#222', 2) + D(235, d - 10, 235, d + 10, '#222', 5) + T(228, d + 36, nguon, { s: 14 }) + T(208, d - 10, '+') + T(250, d - 10, '−');
    if (kieu === 'nt') { s += D(50, d, 50, 55) + D(410, d, 410, 55) + D(50, 55, 410, 55); r.forEach((t, i) => s += TRO(50 + 360 * (i + 1) / (n + 1), 55, t)); }
    else { s += D(50, d, 50, 75) + D(410, d, 410, 75) + D(50, 75, 120, 75) + D(340, 75, 410, 75) + D(120, 40, 120, 110) + D(340, 40, 340, 110); r.forEach((t, i) => { const y = 40 + 70 * i / Math.max(1, n - 1); s += D(120, y, 340, y) + TRO(230, y, t); }); }
    return svgOpen(W, H) + s + '</svg>';
  };
  IMGK.luc = ({ goc = 90, F = ['F₁', 'F₂'] }) => { const a = goc * Math.PI / 180, x = 130, y = 190, l = 140, c = Math.cos(a), s = Math.sin(a); return svgOpen(440, 230) + `<rect width="440" height="230" fill="#fff"/>` + MT(x, y, x + l, y, '#0277bd') + MT(x, y, x + l * c, y - l * s, '#0277bd') + MT(x, y, x + l + l * c, y - l * s) + D(x + l, y, x + l + l * c, y - l * s, '#888', 1.4, '5 4') + D(x + l * c, y - l * s, x + l + l * c, y - l * s, '#888', 1.4, '5 4') + `<circle cx="${x}" cy="${y}" r="6" fill="#222"/>` + T(x + l, y + 22, F[0], { b: 1 }) + T(x + l * c - 16, y - l * s - 6, F[1], { b: 1 }) + T(x + l + l * c + 14, y - l * s + 4, 'F', { b: 1, c: '#c62828' }) + T(x + 44 * Math.cos(a / 2), y - 34 * Math.sin(a / 2) + 2, goc + '°', { s: 14 }) + '</svg>'; };
  IMGK.nghieng = ({ goc = 30 }) => { const a = goc * Math.PI / 180, x = 60, y = 220, l = 340, h = l * Math.tan(a), cx = x + l * .55, cy = y - l * .55 * Math.tan(a) + h * .1; const X = x + l * .5, Y = y - l * .5 * Math.tan(a), u = [Math.sin(a), Math.cos(a)], G = [X - 20 * u[0], Y - 20 * u[1]]; return svgOpen(460, 260) + `<rect width="460" height="260" fill="#fff"/><polygon points="${x},${y} ${x + l},${y} ${x + l},${y - h}" fill="#eceff1" stroke="#455a64" stroke-width="2"/><g transform="rotate(${-goc} ${G[0]} ${G[1]})"><rect x="${G[0] - 32}" y="${G[1] - 20}" width="64" height="40" fill="#ffcc80" stroke="#e65100" stroke-width="2"/></g>` + MT(G[0], G[1], G[0], G[1] + 95) + T(G[0] + 14, G[1] + 92, 'P', { b: 1, c: '#c62828' }) + MT(G[0], G[1], G[0] - 85 * u[0], G[1] - 85 * u[1], '#0277bd') + T(G[0] - 85 * u[0] - 14, G[1] - 85 * u[1] + 4, 'N', { b: 1, c: '#0277bd' }) + T(x + 62, y - 8, goc + '°') + '</svg>'; };
  IMGK.lucTu = ({ B = 'vao', I = 'len' }) => { let s = `<rect width="360" height="230" fill="#fff"/>`; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const x = 40 + i * 56, y = 34 + j * 54; s += `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#0277bd" stroke-width="1.6"/>` + (B === 'vao' ? D(x - 6, y - 6, x + 6, y + 6, '#0277bd') + D(x - 6, y + 6, x + 6, y - 6, '#0277bd') : `<circle cx="${x}" cy="${y}" r="3" fill="#0277bd"/>`); } s += `<rect x="176" y="10" width="8" height="210" fill="#8d6e63"/>` + (I === 'len' ? MT(180, 170, 180, 70, '#c62828') : MT(180, 70, 180, 170, '#c62828')) + T(198, 125, 'I', { b: 1, c: '#c62828', a: 'start', s: 18 }) + T(345, 20, 'B', { b: 1, c: '#0277bd' }); return svgOpen(360, 230) + s + '</svg>'; };
  IMGK.dienTich = ({ q = ['+', '−'], ten = ['q₁', 'q₂'], r = 'r' }) => { const C = c => c === '+' ? '#c62828' : '#1565c0'; return svgOpen(440, 130) + `<rect width="440" height="130" fill="#fff"/>` + D(90, 55, 350, 55, '#888', 1.4, '5 4') + [90, 350].map((x, i) => `<circle cx="${x}" cy="55" r="20" fill="${C(q[i])}"/>` + T(x, 62, q[i], { c: '#fff', s: 22, b: 1 }) + T(x, 24, ten[i], { b: 1 })).join('') + T(220, 46, r, { i: 1 }) + '</svg>'; };
})();
