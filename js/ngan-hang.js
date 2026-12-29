/* =====================================================================
   NGÂN HÀNG CÂU HỎI VẬT LÍ THPT – đọc các file lop10/chuong1.js, lop11/…, lop12/…
   Mỗi file gọi: chuong({ lop, so, ten, oChu }, String.raw`…nội dung…`). Cách viết nội dung:
     @4 🧭 Tên bài | mô tả ngắn | dong-hoc     bắt đầu Bài 4 (mô phỏng có thể bỏ trống)
     * một ý tóm tắt kiến thức trọng tâm
     ? B|H|V câu hỏi nhiều lựa chọn      dưới đó:  + phương án đúng   - ba phương án sai   ! lời giải
     # tình huống của câu đúng/sai        dưới đó 4 ý:  Đ B mệnh đề đúng ! giải thích    S H mệnh đề sai ! giải thích
     = V 12,5 | câu hỏi trả lời ngắn ! lời giải      (đáp án tối đa 4 kí tự: chữ số, dấu phẩy, dấu trừ)
     % { k: 'dothi', … }                 hình vẽ cho câu ngay phía trên (các loại hình: js/hinh-vat-li.js)
   B = Biết, H = Hiểu, V = Vận dụng. Công thức đặt giữa hai dấu $ theo kiểu LaTeX.
   Thêm câu mới thì viết NỐI VÀO CUỐI bài để bài cũ của học sinh xem lại vẫn đúng câu.
   ===================================================================== */
const TOM_TAT = {}; // mã bài → các ý tóm tắt
const LOP_VL = [10, 11, 12];
const maBai = (lop, n) => `L${lop}B${n}`;
function chuong(c, txt) {
  const nn = s => L(s, s, s), so = c.lop * 10 + c.so, bai = []; // 101…107, 111…114, 121…124
  let B = null, q = null, M = null; const tach = s => { const i = s.indexOf(' ! '); return i < 0 ? [s, ''] : [s.slice(0, i).trim(), s.slice(i + 3).trim()]; };
  txt.split('\n').map(x => x.trim()).filter(Boolean).forEach((d, dong) => {
    const r = d.slice(1).trim(); let m;
    const loi = t => { throw new Error(`lop${c.lop}/chuong${c.so}.js: ${t} – “${d.slice(0, 80)}”`); };
    if (d[0] === '@') {
      if (!(m = r.match(/^(\d+)\s+(\S+)\s+(.*)$/))) loi('dòng @ sai mẫu');
      const [ten, mo, lab] = m[3].split('|').map(x => x.trim()), id = maBai(c.lop, m[1]);
      bai.push({ id, lop: c.lop, bai: +m[1], icon: m[2], name: nn(`Vật lí ${c.lop} – Bài ${m[1]}. ${ten}`), ngan: `Bài ${m[1]}. ${ten}`, desc: nn(mo || ''), moPhong: lab || '', lab: 'bai-hoc.html?b=' + id });
      B = BANKS[id] = { mc: [], tf: [], sa: [] }; M = TOM_TAT[id] = []; q = null; return;
    }
    if (!B) loi('chưa có dòng @ mở bài');
    if (d[0] === '*') M.push(r);
    else if (d[0] === '?') { if (!(m = r.match(/^([BHV]) (.*)$/))) loi('thiếu mức độ B, H, V'); q = { lv: m[1], q: nn(m[2]), o: [], e: nn(''), a: 0 }; B.mc.push(q); }
    else if (d[0] === '+') q.o.unshift(nn(r));
    else if (d[0] === '-') q.o.push(nn(r));
    else if (d[0] === '!') q.e = nn(r);
    else if (d[0] === '#') { q = { ctx: nn(r), s: [] }; B.tf.push(q); }
    else if ((d[0] === 'Đ' || d[0] === 'S') && (m = d.match(/^([ĐS]) ([BHV]) (.*)$/))) { const [s, e] = tach(m[3]); q.s.push([nn(s), m[1] === 'Đ', m[2], nn(e)]); }
    else if (d[0] === '=') { if (!(m = r.match(/^([BHV]) (\S+) \| (.*)$/))) loi('câu trả lời ngắn sai mẫu'); const [s, e] = tach(m[3]); q = { lv: m[1], type: 'num', a: m[2], q: nn(s), e: nn(e) }; B.sa.push(q); }
    else if (d[0] === '%') q.img = Function('return (' + r + ')')();
    else loi('không hiểu dòng này');
  });
  const ds = bai.map(b => b.bai);
  CH_TITLE[so] = nn(c.ten); (window.OCHU = window.OCHU || {}); if (c.oChu) OCHU[so] = c.oChu;
  bai.forEach(b => TOPICS.push(Object.assign({ ch: so }, b)));
  CHAPS.push({ id: 'CH' + so, n: so, lop: c.lop, icon: '🏆', name: nn(`Vật lí ${c.lop} – Kiểm tra ${c.ten}`), ngan: 'Kiểm tra ' + c.ten.split('.')[0], desc: nn(`Đủ 18 – 4 – 6 câu, trộn từ Bài ${ds[0]} đến Bài ${ds[ds.length - 1]}.`) });
  CHAPS.sort((x, y) => x.n - y.n);
}
/* Đề tổng hợp theo kì: deTongHop(lop, số thứ tự, tên, từ bài, đến bài) – xem js/de-tong-hop.js */
const DE_TH = [];
function deTongHop(lop, k, ten, tu, den) { const s = `Vật lí ${lop} – ${ten}`; DE_TH.push({ id: `CH${lop}0${k}`, lop, tu, den, icon: '🎓', name: L(s, s, s), ngan: ten, desc: L(`Đủ 18 – 4 – 6 câu, từ Bài ${tu} đến Bài ${den}.`, `Lessons ${tu} – ${den}.`, `Leçons ${tu} – ${den}.`) }); }
